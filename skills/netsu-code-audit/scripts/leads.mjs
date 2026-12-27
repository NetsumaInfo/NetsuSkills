#!/usr/bin/env node
// Leads for a code audit. Reads the repository, writes nothing, sends nothing.
//
//   node leads.mjs drift    <repo> [--max 12] [--only src,core]
//   node leads.mjs security <repo> [--max 12] [--only src,core]
//   node leads.mjs release  <repo>
//
// Every line is a candidate for a human or an agent to open, never a verdict.
// Secret values are never printed: only the kind, the place and the length.
// Exit code: 0 when the scan ran, 2 when it could not.

import { execFileSync } from 'node:child_process';
import { readFileSync, statSync, existsSync } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { join, resolve, extname, basename } from 'node:path';

const args = process.argv.slice(2);
const flag = (name) => {
  const at = args.indexOf(name);
  return at === -1 ? undefined : args.splice(at, 2)[1];
};
const max = Number(flag('--max') ?? 12);
const only = flag('--only')?.split(',').map((p) => p.trim().replace(/\\/g, '/').replace(/^\.\//, '').replace(/\/$/, ''));
const [mode, repoArg] = args;

const fail = (message) => {
  console.error(`leads: ${message}`);
  process.exit(2);
};
if (!['drift', 'security', 'release'].includes(mode) || !repoArg) {
  fail('usage: node leads.mjs drift|security|release <repo> [--max N] [--only dir,dir]');
}
if (!Number.isInteger(max) || max < 1) fail('--max takes a whole number above 0');
const root = resolve(repoArg);
if (!existsSync(root)) fail(`no such folder: ${root}`);

const git = (...argv) =>
  execFileSync('git', ['-C', root, '-c', 'core.quotepath=off', ...argv], {
    encoding: 'utf8',
    maxBuffer: 1 << 28,
    stdio: ['ignore', 'pipe', 'ignore'],
  });
const tryGit = (...argv) => {
  try {
    return git(...argv).trim();
  } catch {
    return '';
  }
};

let listed;
let tracked;
try {
  const lines = (text) => text.split('\n').filter(Boolean);
  tracked = new Set(lines(git('ls-files')));
  listed = [...new Set([...tracked, ...lines(git('ls-files', '--others', '--exclude-standard'))])];
} catch {
  fail(`not a git repository: ${root}`);
}

for (const dir of only ?? []) {
  if (!listed.some((f) => f === dir || f.startsWith(`${dir}/`))) fail(`--only: no file of the repository under "${dir}"`);
}

const NOT_OURS = /(^|\/)(node_modules|vendor|vendored|third_party|dist|build|out|target|coverage|gen|_generated|__generated__|\.next|\.venv|venv|site-packages)\//;
const TESTS = /(^|\/)(tests?|__tests__|spec|e2e|fixtures?|mocks?|examples?|bench|benches|spikes?)\/|\.(test|spec|stories|bench)\.|(^|\/)test_|_test\./i;
const CODE = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs', '.py', '.rs', '.kt', '.vue', '.svelte']);
const inScope = (f) => !only || only.some((dir) => f === dir || f.startsWith(`${dir}/`));

let tooBig = 0;
const read = (file) => {
  try {
    if (statSync(join(root, file)).size > 1_000_000) {
      tooBig += 1;
      return '';
    }
    return readFileSync(join(root, file), 'utf8');
  } catch {
    return '';
  }
};
const readSoon = async (file) => {
  try {
    if ((await stat(join(root, file))).size > 1_000_000) {
      tooBig += 1;
      return '';
    }
    return await readFile(join(root, file), 'utf8');
  } catch {
    return '';
  }
};
// Sixteen reads at a time: one by one, a large repository spends its minute waiting for the disk.
const load = async (keep) => {
  const files = listed.filter((f) => !NOT_OURS.test(f) && inScope(f) && keep(f));
  const sources = new Array(files.length);
  let next = 0;
  await Promise.all(Array.from({ length: 16 }, async () => {
    while (next < files.length) {
      const at = next;
      next += 1;
      sources[at] = { file: files[at], ext: extname(files[at]), text: await readSoon(files[at]) };
    }
  }));
  return sources.filter((s) => s.text && !/\.min\./.test(s.file) && !isMinified(s.text));
};
const isMinified = (text) => text.length > 5000 && text.length / text.split('\n', 200).length > 1000 && text.split('\n').length < 200;
const lineOf = (text, index) => text.slice(0, index).split('\n').length;

// Every printed row goes through here: a quoted line can hold a key the scan was not looking for.
const mask = (row) => SECRETS.reduce((text, [, pattern]) => text.replace(pattern, '[hidden]'), row)
  .replace(/^.*(?:key|token|secret|passw).*$/i, (line) => line.replace(/(["'])(?:(?!\1).){8,}\1/g, '[hidden]'));
const section = (title, rows, cap = max) => {
  console.log(`\n## ${title}: ${rows.length}`);
  rows.slice(0, cap).forEach((row) => console.log(`- ${mask(row)}`));
  if (rows.length > cap) console.log(`- … ${rows.length - cap} more, rerun with --max ${rows.length} or --only <dir>`);
};
const json = (file) => {
  try {
    return JSON.parse(read(file).replace(/^\uFEFF/, ''));
  } catch {
    return undefined;
  }
};
const ourFiles = (pattern) => listed.filter((f) => pattern.test(f) && !NOT_OURS.test(f));

// Blanks comments with spaces, so indexes and line numbers stay right. Strings are kept.
function blankComments(text, ext) {
  if (ext === '.py') return text.replace(/^[ \t]*#.*$/gm, (m) => ' '.repeat(m.length));
  // Strings are matched first, so a comment mark inside one (`"image/*"`) starts nothing.
  const parts = /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\[\s\S]|[^`\\])*`|\/\*[\s\S]*?\*\/|\/\/[^\n]*/g;
  return text.replace(parts, (m) => (m[0] === '/' ? m.replace(/[^\n]/g, ' ') : m));
}

// ---------------------------------------------------------------- drift

const COMMON = new Set('main init setup render run start stop open close load save get set update handler default App Root Icon Row Item Field Section Header Footer noop test cn sleep usage parse format build create fail log die'.split(' '));

function functionsOf({ file, ext, text }) {
  const found = [];
  const starts = ext === '.py'
    ? /^(?:async )?def (\w+)\s*\(/gm
    : ext === '.rs'
      ? /^(?:pub(?:\([^)]*\))? )?(?:async )?(?:unsafe )?fn (\w+)/gm
      : ext === '.kt'
        ? /^(?:(?:private|internal|public|suspend|inline) )*fun (?:[\w<>.?]+\.)?(\w+)\s*\(/gm
        : /^(?:export )?(?:default )?(?:async )?function\*? (\w+)|^(?:export )?const (\w+)(?:: [^=\n]+)? = (?:async )?(?:\([^)\n]*\)|\w+)(?:: [^=\n]+)? =>/gm;
  for (const m of text.matchAll(starts)) {
    const name = m[1] ?? m[2];
    const rest = text.slice(m.index);
    // Top-level code: the body ends at the first line that returns to column 0.
    const lines = rest.split('\n', 400);
    let end = 1;
    while (end < lines.length && !/^[^\s)\]}]/.test(lines[end])) {
      if (ext !== '.py' && /^[}\])]/.test(lines[end]) && !/[{(]\s*$/.test(lines[end])) {
        end += 1;
        break;
      }
      end += 1;
    }
    const body = lines.slice(0, end).join('\n').replace(/^[^\n]*?(?=\()/, '');
    const tokens = body.match(/[A-Za-z_]\w*|\d[\w.]*|"[^"\n]*"|'[^'\n]*'|[^\s\w]/g) ?? [];
    found.push({ name, file, line: lineOf(text, m.index), tokens });
  }
  return found;
}

function likeness(a, b) {
  const count = (list) => list.reduce((map, t) => map.set(t, (map.get(t) ?? 0) + 1), new Map());
  const left = count(a);
  let shared = 0;
  for (const [token, n] of count(b)) shared += Math.min(n, left.get(token) ?? 0);
  return (2 * shared) / (a.length + b.length);
}

const groupBy = (items, key) => items.reduce((map, item) => {
  const k = key(item);
  return map.set(k, [...(map.get(k) ?? []), item]);
}, new Map());
const places = (items) => items.slice(0, 4).map((i) => `${i.file}:${i.line}`).join(' · ') + (items.length > 4 ? ` · +${items.length - 4}` : '');

async function drift() {
  const sources = (await load((f) => CODE.has(extname(f)) && !TESTS.test(f) && !/(^|\/)\./.test(f)))
    .map((s) => ({ ...s, text: blankComments(s.text, s.ext) }));

  const differ = [];
  const copies = [];
  const family = (f) => (/\.(py|rs|kt)$/.exec(f)?.[1] ?? 'js');
  const functions = sources.flatMap(functionsOf).filter((f) => !COMMON.has(f.name) && f.name.length > 3 && f.tokens.length >= 25);
  for (const [, group] of groupBy(functions, (f) => `${family(f.file)}:${f.name}`)) {
    if (new Set(group.map((f) => f.file)).size < 2) continue;
    const versions = new Set(group.map((f) => f.tokens.join(' ')));
    const size = Math.max(...group.map((f) => f.tokens.length));
    if (versions.size === 1) copies.push({ size, text: `\`${group[0].name}\` ×${group.length} (${size} tokens) — ${places(group)}` });
    else {
      let alike = 0;
      for (let i = 0; i < group.length && i < 6; i += 1) {
        for (let j = i + 1; j < group.length && j < 6; j += 1) {
          if (group[i].file !== group[j].file) alike = Math.max(alike, likeness(group[i].tokens, group[j].tokens));
        }
      }
      if (alike >= 0.5) differ.push({ alike, text: `\`${group[0].name}\` ${Math.min(99, Math.round(alike * 100))}% alike — ${places(group)}` });
    }
  }

  const LITERAL = String.raw`(-?\d[\d_.]*(?:\s*[*+/-]\s*\d[\d_.]*)*|"[^"\n]{0,60}"|'[^'\n]{0,60}'|true|false|True|False|null|None)`;
  const constants = [];
  const defaults = [];
  for (const { file, text } of sources) {
    for (const m of text.matchAll(new RegExp(String.raw`^(?:export |pub(?:\([^)]*\))? )?(?:const |static |private const val |const val )?([A-Z][A-Z0-9]*_[A-Z0-9_]+)\s*(?::\s*[^=\n]+)?=\s*${LITERAL}(?:_?(?:u|i|f)(?:8|16|32|64|size))?\s*(?:as const)?\s*;?[ \t]*(?:#[^\n]*)?\r?$`, 'gm'))) {
      constants.push({ key: m[1], value: normal(m[2]), file, line: lineOf(text, m.index) });
    }
    for (const m of text.matchAll(new RegExp(String.raw`\.(\w{4,})\s*(?:\?\?|\|\|)\s*${LITERAL}(?=\s*[;,)}\]\n])`, 'g'))) {
      defaults.push({ key: m[1], value: normal(m[2]), file, line: lineOf(text, m.index) });
    }
    for (const m of text.matchAll(new RegExp(String.raw`\.get\(\s*["'](\w{4,})["']\s*,\s*${LITERAL}\s*\)`, 'g'))) {
      defaults.push({ key: m[1], value: normal(m[2]), file, line: lineOf(text, m.index) });
    }
  }
  const GENERIC_KEYS = new Set(['length', 'name', 'value', 'title', 'label', 'message', 'text', 'data', 'type', 'path', 'width', 'height', 'textContent', 'error', 'stdout', 'stderr', 'current']);
  const EMPTY = new Set(['""', 'null', '0', 'false']);
  const clashes = (rows, ignoreEmpty) => [...groupBy(rows, (r) => r.key)]
    .filter(([key]) => !GENERIC_KEYS.has(key))
    .map(([key, group]) => [key, ignoreEmpty ? group.filter((g) => !EMPTY.has(g.value)) : group])
    .filter(([, group]) => new Set(group.map((g) => g.value)).size > 1 && new Set(group.map((g) => g.file)).size > 1)
    .sort(([a], [b]) => b.split('_').length - a.split('_').length)
    .map(([key, group]) => `\`${key}\` — ${[...groupBy(group, (g) => g.value)].slice(0, 4).map(([value, at]) => `${value}: ${places(at.slice(0, 2))}`).join(' | ')}`);

  console.log(`# Drift leads — ${sources.length} source files, tests and generated code left out`);
  section('Same function name, different body', differ.sort((a, b) => b.alike - a.alike).map((d) => d.text));
  section('Same function copied as is', copies.sort((a, b) => b.size - a.size).map((c) => c.text));
  section('Same constant, different value', clashes(constants, false));
  section('Same field, different fallback', clashes(defaults, true));
  bridge(sources);
}
const normal = (value) => value.replace(/^'(.*)'$/, '"$1"').replace(/^True$/, 'true').replace(/^False$/, 'false').replace(/^None$/, 'null').replace(/(?<=\d)_(?=\d)/g, '');

// Tauri only: the two sides of the bridge are plain strings, so no compiler compares them.
function bridge(sources) {
  const rust = sources.filter((s) => s.ext === '.rs');
  const front = sources.filter((s) => !['.rs', '.py', '.kt'].includes(s.ext));
  const defined = new Map();
  for (const { file, text } of rust) {
    for (const m of text.matchAll(/#\[(?:tauri::)?command(?:\([^\]]*\))?\]\s*(?:#\[[^\]]*\]\s*)*(?:pub(?:\([^)]*\))? )?(?:async )?fn (\w+)/g)) {
      defined.set(m[1], `${file}:${lineOf(text, m.index)}`);
    }
  }
  if (!defined.size) return;
  const registered = new Set(rust.flatMap((s) => [...s.text.matchAll(/generate_handler!\s*\[([\s\S]*?)\]/g)]
    .flatMap((m) => m[1].split(',').map((p) => p.trim().split('::').pop()))));
  const calls = [];
  for (const { file, text } of front) {
    if (!text.includes('@tauri-apps/api')) continue;
    for (const m of text.matchAll(/\binvoke\w*\s*(?:<[^()]*>)?\(\s*["'`]([\w|:-]+)["'`]/g)) {
      if (!/[|:]/.test(m[1])) calls.push({ name: m[1], file, line: lineOf(text, m.index) });
    }
  }
  const everyFront = front.map((s) => s.text).join('\n');
  section('Tauri: command called, not defined', [...groupBy(calls.filter((c) => !defined.has(c.name)), (c) => c.name)].map(([name, at]) => `\`${name}\` — ${places(at)}`));
  section('Tauri: command defined, not registered', [...defined].filter(([name]) => !registered.has(name)).map(([name, at]) => `\`${name}\` — ${at}`));
  section('Tauri: command registered, its name appears nowhere in the front end', [...defined].filter(([name]) => registered.has(name) && !new RegExp(`\\b${name}\\b`).test(everyFront)).map(([name, at]) => `\`${name}\` — ${at}`));
}

// ------------------------------------------------------------- security

// The third column is a plain string the text must hold before the pattern runs: far cheaper.
const SECRETS = [
  ['Anthropic key', /(?<![\w-])sk-ant-[\w-]{20,}/g, 'sk-ant-'],
  ['OpenAI key', /(?<![\w-])sk-(?:proj-)?(?=[\w-]*\d)[\w-]{32,}/g, 'sk-'],
  ['GitHub token', /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_\w{40,})/g, '_'],
  ['AWS access key', /\bAKIA[0-9A-Z]{16}\b/g, 'AKIA'],
  ['Google API key', /\bAIza[\w-]{35}\b/g, 'AIza'],
  ['Slack token', /\bxox[abprs]-[\w-]{20,}/g, 'xox'],
  ['Stripe secret key', /\b[rs]k_live_[A-Za-z0-9]{20,}/g, 'k_live_'],
  ['Discord webhook', /discord(?:app)?\.com\/api\/webhooks\/\d+\/[\w-]{40,}/g, 'api/webhooks'],
  ['private key block', /-----BEGIN (?:[A-Z]+ )*PRIVATE KEY-----\s*[A-Za-z0-9+/=]{20,}/g, 'PRIVATE KEY'],
  ['password or token in clear', /(?:password|passwd|secret|api_?key|auth_?token|access_?token)["']?\s*[:=]\s*["'](?![^"']*(?:example|placeholder|changeme|your[-_ ]|xxx|\.\.\.|<|\$\{|\{\{))(?=[^"'\n]*\d)[^"'\s]{12,}["']/gi],
];
const KEY_FILE = /(^|\/)(\.env(\.(?!example|sample|template|dist)[\w.-]+)?|[^/]+\.(jks|keystore|p12|pfx|p8)|id_(rsa|ed25519)|[^/]*service-?account[^/]*\.json)$/i;

function grep(sources, hints, pattern, { skip } = {}) {
  const rows = [];
  for (const { file, text } of sources) {
    if (!hints.some((hint) => text.includes(hint))) continue;
    for (const m of text.matchAll(pattern)) {
      const line = lineOf(text, m.index);
      const shown = mask(text.split('\n')[line - 1].trim()).slice(0, 110);
      if (!skip?.test(shown)) rows.push(`${file}:${line} — \`${shown.replace(/`/g, "'")}\``);
    }
  }
  return rows;
}

async function security() {
  const everything = await load((f) => !/\.(lock|svg|map|snap)$|(^|\/)(package-lock\.json|pnpm-lock\.yaml|Cargo\.lock)$/.test(f) && !/\.(png|jpe?g|webp|gif|ico|icns|ttf|otf|woff2?|mp[34]|mov|wav|ogg|zip|exe|dll|wasm|pdf|onnx|glb|bin|cube)$/i.test(f));
  const code = everything
    .filter((s) => CODE.has(s.ext) && !TESTS.test(s.file))
    .map((s) => ({ ...s, text: blankComments(s.text, s.ext) }));
  const js = code.filter((s) => !['.py', '.rs', '.kt'].includes(s.ext));

  const secrets = [];
  for (const { file, text } of everything) {
    const seen = new Set();
    for (const [kind, pattern, hint] of SECRETS) {
      if (hint && !text.includes(hint)) continue;
      for (const m of text.matchAll(pattern)) {
        const line = lineOf(text, m.index);
        if (seen.has(line)) continue;
        seen.add(line);
        secrets.push(`${kind}, ${m[0].length} characters — ${file}:${line}${tracked.has(file) ? '' : ' (not in git yet)'}${TESTS.test(file) ? ' (test file)' : ''}`);
      }
    }
  }
  const history = tryGit('log', '--all', '--no-renames', '--diff-filter=A', '--name-only', '--format=').split('\n');

  console.log(`# Security leads — ${everything.length} files read. Values are never shown.`);
  section('Secret in a file', secrets);
  section('Key or .env file in git now', [...tracked].filter((f) => KEY_FILE.test(f)));
  section('Key or .env file once in git, still in the history', [...new Set(history)].filter((f) => KEY_FILE.test(f) && !tracked.has(f)));
  section('Secret-looking name in a variable shipped to the client', grep(code, ['VITE_', 'PUBLIC_', 'REACT_APP_'], /\b(?:VITE|NEXT_PUBLIC|PUBLIC|EXPO_PUBLIC|REACT_APP)_\w*(?:SECRET|PRIVATE|SERVICE_ROLE|PASSWORD|TOKEN|API_?KEY)\w*/g, { skip: /ANON|PUBLISHABLE/ }));
  section('Command line built from a variable', [
    ...grep(js, ['exec'], /(?<![\w.])(?:exec|execSync|execAsync)\(\s*(?:`[^`]*\$\{|["'][^"'\n]*["']\s*\+)/g),
    ...grep(code.filter((s) => s.ext === '.py'), ['shell', 'os.system'], /shell\s*=\s*True|os\.system\(/g),
    ...grep(code.filter((s) => s.ext === '.rs'), ['Command::new'], /Command::new\(\s*"(?:cmd|powershell|pwsh|sh|bash)(?:\.exe)?"/g),
  ]);
  section('Raw HTML put in the page', grep(js, ['innerHTML', 'InnerHTML', 'insertAdjacentHTML', 'v-html', '@html'], /dangerouslySetInnerHTML|\.innerHTML\s*=(?!=)|insertAdjacentHTML\(|v-html=|\{@html /g, { skip: /innerHTML\s*=\s*["'`]{2}/ }));
  section('Local server open wider than this machine', grep(code, ['0.0.0.0', 'Allow-Origin', 'allow_origins', 'CorsLayer'], /["'`]0\.0\.0\.0(?::\d+)?["'`]|Access-Control-Allow-Origin["'`]?\s*[,:]\s*["'`]\*|allow_origins\s*=\s*\[\s*["']\*|CorsLayer::(?:permissive|very_permissive)/g));
  section('System prompt built from a variable', grep(code, ['system'], /(?:role["']?\s*:\s*["']system["']\s*,\s*["']?content["']?\s*:|\bsystem\s*[:=])\s*(?:f["']|`[^`]*\$\{)/g));
  convex(js);
  tauriSettings();
}

function convex(js) {
  const files = js.filter((s) => /(^|\/)convex\//.test(s.file));
  if (!files.length) return;
  const CHECK = /ctx\.auth|[Aa]uth(?!or(?!i))\w*\(|require\w*\(|assert\w*\(|verify\w*\(|identity|authenticated/;
  const open = [];
  for (const { file, text } of files) {
    // A helper of the same file that checks the caller counts as a check.
    const helpers = [...text.matchAll(/^(?:async )?function (\w+)[\s\S]*?^\}/gm)].filter((m) => CHECK.test(m[0].replace(/^[^\n]*/, ''))).map((m) => m[1]);
    const starts = [...text.matchAll(/export (?:const (\w+)\s*=|(default))\s*(\w+)\(/g)];
    starts.forEach((m, i) => {
      if (!/^(query|mutation|action)$/.test(m[3])) return;
      const rest = text.slice(m.index, starts[i + 1]?.index);
      const oneLine = /^[^\n]*\}\);?[ \t\r]*(?=\n|$)/.exec(rest)?.[0];
      const body = oneLine ?? rest.slice(0, /^\}\)/m.exec(rest)?.index ?? rest.length);
      if (!CHECK.test(body) && !helpers.some((h) => body.includes(`${h}(`))) {
        open.push(`${file}:${lineOf(text, m.index)} — \`${m[1] ?? m[2]}\` (${m[3]})`);
      }
    });
  }
  section('Convex: public function with no visible caller check', open);
}

function tauriSettings() {
  for (const file of ourFiles(/tauri\.conf\.json$/)) {
    const config = json(file);
    if (!config) {
      section(`Tauri settings, ${file}`, ['could not be parsed: read it by hand']);
      continue;
    }
    const sec = config.app?.security ?? {};
    const rows = [];
    if (!sec.csp) rows.push('`csp` is null: no content security policy, an injected script can reach every command');
    else if (/unsafe-eval|script-src[^;]*'unsafe-inline'/.test(JSON.stringify(sec.csp))) rows.push('`csp` lets scripts run inline or through eval');
    const scope = [sec.assetProtocol?.scope?.allow ?? sec.assetProtocol?.scope ?? []].flat();
    if (sec.assetProtocol?.enable && scope.some((p) => /^(\*\*|\/\*\*|\*\*\/\*)$/.test(p))) rows.push('asset protocol scope is `**`: the window can read any file of the user');
    if (config.app?.withGlobalTauri) rows.push('`withGlobalTauri` is on: the API hangs on `window` for any script');
    const dir = file.replace(/tauri\.conf\.json$/, 'capabilities/');
    for (const cap of listed.filter((f) => f.startsWith(dir) && f.endsWith('.json'))) {
      const value = json(cap);
      if (!value) continue;
      if (value.windows?.includes('*')) rows.push(`${cap}: applies to every window`);
      if (value.remote?.urls?.length) rows.push(`${cap}: remote pages get these permissions: ${value.remote.urls.join(', ')}`);
      const permissions = value.permissions ?? [];
      if (permissions.includes('opener:allow-open-path') && !permissions.some((p) => p?.allow?.some((a) => a.path))) {
        rows.push(`${cap}: \`opener:allow-open-path\` has no path, so \`openPath\` refuses every file (openers in Rust are not concerned)`);
      }
      for (const p of permissions) {
        const id = typeof p === 'string' ? p : p.identifier;
        const wide = typeof p === 'object' && JSON.stringify(p.allow ?? []).includes('"**');
        if (/^shell:(default$|allow-(execute|spawn))|^fs:(allow-.*recursive|.*-all$|write-all|read-all)/.test(id) || wide) rows.push(`${cap}: wide permission \`${id}\``);
      }
    }
    section(`Tauri settings, ${file}`, rows);
  }
}

// -------------------------------------------------------------- release

function release() {
  const facts = [];
  const versions = [];
  const alarms = [];
  const note = (label, value) => facts.push(`${label}: ${value}`);

  const dirty = tryGit('status', '--porcelain').split('\n').filter(Boolean).length;
  note('branch', tryGit('rev-parse', '--abbrev-ref', 'HEAD') || 'none');
  note('files not committed', dirty);
  note('last tag', tryGit('describe', '--tags', '--abbrev=0') || 'none');
  const ahead = tryGit('rev-list', '--count', '@{u}..HEAD');
  note('commits not pushed', ahead || 'no upstream branch');

  const rootPackage = json('package.json');
  if (rootPackage?.version) versions.push(['package.json', rootPackage.version]);
  for (const file of ourFiles(/tauri\.conf\.json$/)) {
    const config = json(file) ?? {};
    const dir = file.replace(/tauri\.conf\.json$/, '');
    const cargo = /^\[package\][\s\S]*?^version\s*=\s*"([^"]+)"/m.exec(read(`${dir}Cargo.toml`))?.[1];
    // Tauri also accepts a path to a package.json here.
    const version = /\.json$/.test(config.version ?? '') ? json(join(dir, config.version).replace(/\\/g, '/'))?.version : config.version;
    if (version) versions.push([file, version]);
    if (cargo) versions.push([`${dir}Cargo.toml`, cargo]);
    const near = json(`${dir.replace(/[^/]+\/$/, '')}package.json`);
    if (near?.version && dir.split('/').length > 2) versions.push([`${dir.replace(/[^/]+\/$/, '')}package.json`, near.version]);
    const bundle = config.bundle ?? {};
    const updater = config.plugins?.updater;
    note(`${file} installers`, [bundle.targets ?? 'all'].flat().join(', '));
    note(`${file} Windows signature`, bundle.windows?.certificateThumbprint || bundle.windows?.signCommand ? 'configured' : 'none, SmartScreen will warn');
    if (!updater) note(`${file} updater`, 'none, users must download each version by hand');
    else {
      note(`${file} updater feed`, (updater.endpoints ?? []).join(', ') || 'none');
      if (!bundle.createUpdaterArtifacts) alarms.push(`${file}: updater configured but \`createUpdaterArtifacts\` is off, no update file will be built`);
      if (!updater.pubkey) alarms.push(`${file}: updater has no public key`);
      if (updater.dangerousInsecureTransportProtocol) alarms.push(`${file}: updates accepted over plain HTTP`);
      if (!(updater.endpoints ?? []).length) alarms.push(`${file}: updater has no address`);
    }
  }
  for (const file of ourFiles(/(^|\/)app\/build\.gradle(\.kts)?$/)) {
    const text = read(file);
    const pick = (pattern) => pattern.exec(text)?.[1] ?? 'not found in this file';
    note(`${file} versionCode`, pick(/versionCode\s*=?\s*\(?(\w+)/));
    note(`${file} versionName`, pick(/versionName\s*=?\s*\(?["']?([\w.-]+)/));
    note(`${file} targetSdk`, pick(/targetSdk(?:Version)?\s*=?\s*\(?([\w.]+)/));
    const block = /release\s*\{[\s\S]*?\n\s{8}\}/.exec(text)?.[0] ?? text;
    if (/signingConfig\s*=?\s*signingConfigs\.(?:debug|getByName\("debug"\))/.test(block)) alarms.push(`${file}: a build is signed with the debug key, check that it is not the release one`);
    if (/debuggable\s*=?\s*true/.test(block)) alarms.push(`${file}: \`debuggable\` is true, check that it is not the release build`);
  }
  if (new Set(versions.map(([, v]) => v)).size > 1) alarms.push('the version is not the same in every file');

  console.log('# Release facts');
  section('State', facts, facts.length);
  section('Version', versions.map(([f, v]) => `${v} — ${f}`), versions.length);
  section('To settle before publishing', alarms, alarms.length);
}

await { drift, security, release }[mode]();
if (tooBig) console.log(`\nSkipped, over 1 MB: ${tooBig} files.`);
