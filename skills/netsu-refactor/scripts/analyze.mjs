#!/usr/bin/env node
// Wraps Archify code analysis for netsu-refactor and prints a compact digest.
//
//   node analyze.mjs before <repo> [--language x] [--again]   analyse, save the "before"
//   node analyze.mjs after  <repo> [--target id] [--new-only] analyse again, diff with "before"
//   node analyze.mjs task   <repo> <finding-id>               task JSON for one finding
//
// Output goes to <git dir>/archify-analysis (never in the working tree), or to the OS temp
// directory when <repo> is not a git repository. "before" refuses to overwrite an existing
// before unless --again. Exit codes: 0 no finding reaches the gate (warning), 1 some do
// (or, with --new-only, a new one does), 2 analysis or usage error.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';

const [mode, repoArg, ...rest] = process.argv.slice(2);
const fail = (msg) => { console.error(`netsu-refactor: ${msg}`); process.exit(2); };
if (!['before', 'after', 'task'].includes(mode) || !repoArg) {
  fail('usage: analyze.mjs before|after|task <repo> [finding-id] [--language x] [--new-only]');
}
const repo = path.resolve(repoArg);
if (!fs.existsSync(repo)) fail(`repository not found: ${repo}`);
const flag = (name) => { const i = rest.indexOf(name); return i === -1 ? null : rest[i + 1]; };

// 1. Find Archify.
function findArchify() {
  const home = os.homedir();
  const candidates = [
    process.env.ARCHIFY_BIN,
    path.join(home, '.claude', 'skills', 'archify', 'bin', 'archify.mjs'),
    path.join(home, '.agents', 'skills', 'archify', 'bin', 'archify.mjs'),
    path.join(home, '.codex', 'skills', 'archify', 'bin', 'archify.mjs'),
  ].filter(Boolean);
  const found = candidates.find((p) => fs.existsSync(p));
  if (!found) fail(`Archify not found. Looked in:\n  ${candidates.join('\n  ')}\nInstall it (copy the archify/ folder of github.com/tt-a1i/archify into ~/.claude/skills/) or set ARCHIFY_BIN.`);
  return found;
}
const archify = findArchify();

// 2. Windows: Archify <= 3.3.5 compares lstat and fstat device ids, which differ on Windows
// (lstat gives 0), and rejects every file as "source-changed". Detect it before running.
if (process.platform === 'win32') {
  const files = path.join(path.dirname(archify), '..', 'modules', 'code-analysis', 'extract', 'shared', 'files.mjs');
  if (fs.existsSync(files) && /return a\.dev === b\.dev && a\.ino/.test(fs.readFileSync(files, 'utf8'))) {
    fail(`Archify has the Windows device-id bug. In ${files}, function sameState, replace
  a.dev === b.dev
with
  (a.dev === b.dev || a.dev === 0n || b.dev === 0n)
then run again. Ask the user before editing it.`);
  }
}

// 3. Output directory, outside the working tree.
function outDir() {
  const r = spawnSync('git', ['rev-parse', '--path-format=absolute', '--git-path', 'archify-analysis'], { cwd: repo, encoding: 'utf8' });
  if (r.status === 0 && r.stdout.trim()) return r.stdout.trim();
  const id = crypto.createHash('sha256').update(repo).digest('hex').slice(0, 12);
  return path.join(os.tmpdir(), 'archify-analysis', id);
}
const out = outDir();
fs.mkdirSync(out, { recursive: true });
const before = path.join(out, 'findings.before.json');

// 4. Language: the flag, else the most common source extension.
function language() {
  const given = flag('--language');
  if (given) return given;
  const map = { ts: 'ts', tsx: 'ts', js: 'ts', jsx: 'ts', mjs: 'ts', cjs: 'ts', py: 'py', go: 'go', rs: 'rust', java: 'java', c: 'c', h: 'c', cc: 'cpp', cpp: 'cpp', hpp: 'cpp' };
  const r = spawnSync('git', ['ls-files'], { cwd: repo, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const counts = {};
  for (const f of (r.stdout || '').split('\n')) {
    const lang = map[path.extname(f).slice(1).toLowerCase()];
    if (lang) counts[lang] = (counts[lang] || 0) + 1;
  }
  const best = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  if (!best.length) fail('no supported source files found (ts/js, py, go, rust, java, c, cpp). Pass --language.');
  if (best.length > 1) console.error(`netsu-refactor: languages found ${JSON.stringify(counts)}; analysing ${best[0][0]} only.`);
  return best[0][0];
}

const run = (args) => spawnSync(process.execPath, [archify, 'code-analysis', ...args], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });

if (mode === 'task') {
  const id = rest.find((a) => !a.startsWith('--'));
  if (!id) fail('task needs a finding id, e.g. COMP-272e871188a0');
  const r = run(['task', out, '--root', repo, '--format', 'json', '--finding', id]);
  if (r.status !== 0) fail(`task failed:\n${r.stdout}${r.stderr}`);
  process.stdout.write(r.stdout);
  process.exit(0);
}

const beforeMeta = path.join(out, 'before.meta.json');
// "after" and "task" reuse the language of the baseline, so they compare like with like.
const savedLang = mode !== 'before' && !flag('--language') && fs.existsSync(beforeMeta)
  ? JSON.parse(fs.readFileSync(beforeMeta, 'utf8')).language : null;
const lang = savedLang || language();
const args = ['check', repo, '--language', lang, '--out', out, '--json'];
if (mode === 'before' && fs.existsSync(before) && !rest.includes('--again')) {
  const meta = fs.existsSync(beforeMeta) ? JSON.parse(fs.readFileSync(beforeMeta, 'utf8')) : {};
  fail(`a "before" already exists (taken ${meta.takenAt || 'at an unknown time'}, HEAD ${meta.head || '?'}). It is the baseline of a refactor in progress. Run "after" to compare with it, or pass --again to replace it (only on an untouched tree).`);
}
if (mode === 'after') {
  if (!fs.existsSync(before)) fail(`no saved "before" analysis in ${out}. Run "before" first, before any edit.`);
  args.push('--compare', before);
  if (rest.includes('--new-only')) args.push('--new-only');
}
const r = run(args);
let receipt;
try { receipt = JSON.parse(r.stdout); } catch { fail(`Archify did not return JSON (exit ${r.status}):\n${r.stdout.slice(0, 2000)}${r.stderr.slice(0, 2000)}`); }
if (receipt.status === 'error') fail(`analysis error:\n${JSON.stringify(receipt.diagnostics, null, 2)}`);
const git = (...a) => spawnSync('git', a, { cwd: repo, encoding: 'utf8' }).stdout?.trim() || null;
if (mode === 'before') {
  fs.copyFileSync(path.join(out, 'findings.json'), before);
  fs.writeFileSync(beforeMeta, JSON.stringify({ takenAt: new Date().toISOString(), head: git('rev-parse', '--short', 'HEAD'), dirtyFiles: (git('status', '--porcelain') || '').split('\n').filter(Boolean).length, language: lang }));
}

// 5. Diff by finding identity (code + file + function/module), not by id: an id can change
// when lines move while the problem stays.
const diags = (file) => JSON.parse(fs.readFileSync(file, 'utf8')).diagnostics || [];
// A cycle has no single file: its subject is the list of its files, which is its identity.
const filesOf = (d) => (Array.isArray(d.subject?.files) ? [...d.subject.files].sort().join(',') : '');
const keyOf = (d) => `${d.code}|${d.subject?.file || d.subject?.module || filesOf(d)}|${d.subject?.function || d.subject?.symbol || ''}`;
const whereOf = (d) => {
  if (d.subject?.file) return `${d.subject.file}:${d.subject.line ?? ''}`;
  if (filesOf(d)) return `cycle ${d.subject.files.join(' -> ')}`;
  return `module ${d.subject?.module ?? '?'}`;
};
const metricOf = (d) => (d.evidence?.complexity !== undefined ? { complexity: d.evidence.complexity, nesting: d.evidence.nesting, length: d.evidence.length } : undefined);
const current = diags(path.join(out, 'findings.json'));
const byId = new Map(current.map((d) => [d.id, d]));
let diff = null;
let target = null;
if (mode === 'after') {
  const old = diags(before);
  const oldKeys = new Map(old.map((d) => [keyOf(d), d]));
  const newKeys = new Map(current.map((d) => [keyOf(d), d]));
  const brief = (d) => ({ id: d.id, code: d.code, severity: d.severity, where: whereOf(d), metric: metricOf(d) });
  diff = {
    newFindings: current.filter((d) => !oldKeys.has(keyOf(d))).map(brief),
    goneFindings: old.filter((d) => !newKeys.has(keyOf(d))).map(brief),
    severityChanged: current.filter((d) => oldKeys.has(keyOf(d)) && oldKeys.get(keyOf(d)).severity !== d.severity)
      .map((d) => ({ ...brief(d), was: oldKeys.get(keyOf(d)).severity })),
  };
  const targetId = flag('--target');
  if (targetId) {
    const t = old.find((d) => d.id === targetId);
    if (!t) fail(`--target ${targetId} is not in the "before" findings.`);
    const now = newKeys.get(keyOf(t));
    target = { id: targetId, where: whereOf(t), before: { severity: t.severity, metric: metricOf(t) }, after: now ? { id: now.id, severity: now.severity, metric: metricOf(now) } : 'gone' };
  }
}

// 6. Digest: what an agent needs, without the megabytes of raw facts.
const short = (s) => (s && s.length > 220 ? `${s.slice(0, 217)}...` : s);
const digest = {
  mode,
  out,
  before: fs.existsSync(beforeMeta) ? JSON.parse(fs.readFileSync(beforeMeta, 'utf8')) : null,
  target,
  diff,
  language: receipt.language,
  verdict: receipt.verdict,
  counts: receipt.counts,
  ruleCounts: receipt.ruleCounts,
  coverage: {
    analyzedFiles: receipt.coverage?.analyzedFiles,
    excludedRoleCounts: receipt.coverage?.excludedRoleCounts,
    parseErrors: (receipt.coverage?.parseErrors || []).length,
  },
  comparison: receipt.review?.comparison ?? null,
  comparisonReasons: receipt.comparisonReasons,
  failing: (receipt.gate?.failing || []).map((f) => ({ id: f.id, code: f.code, severity: f.severity, where: f.where, message: short(f.message) })),
  leads: (receipt.investigation?.leads || []).map((l) => {
    const id = l.task?.match(/--finding (\S+)/)?.[1];
    const d = byId.get(id);
    return { id, code: d?.code, severity: d?.severity, where: l.where, symbol: l.symbol, message: short(l.message) };
  }),
  structuralSignals: (receipt.investigation?.architecture?.structuralSignals || []).map((s) => ({ id: s.id, code: s.code, severity: s.severity, where: s.where, message: short(s.message) })),
  hotspots: (receipt.investigation?.architecture?.hotspots || []).slice(0, 5).map((h) => ({ module: h.id, files: h.files, loc: h.loc, fanIn: h.fanIn, fanOut: h.fanOut })),
};
console.log(JSON.stringify(digest, null, 1));
process.exit(r.status === 1 ? 1 : 0);
