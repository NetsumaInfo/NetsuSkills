#!/usr/bin/env node
// Checks the shape of skills/ against docs/SKILL-RULES.md: broken links, orphan files, levels,
// triggers of sub-children, size limits, a description installers cannot read. Node 18 or later, no dependency.
// Usage: node scripts/check-skills.mjs [repoRoot]. Exit 1 when a problem is found.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HEAD = /^Sub-child of `references\/([\w-]+)\.md`/m;
const TRIGGER = /\b(if|when|whenever|once|before|for|every|any)\b/i;
const CONTROL = 'Cases that applied';

/** The "Never exceed" column of rule 2, so that the numbers keep one home. */
export function readLimits(rules) {
  const cell = (label) => {
    const row = rules.split('\n').find((l) => l.startsWith(`| ${label}`));
    const last = row?.split('|').at(-2)?.match(/\d+/);
    if (!last) throw new Error(`docs/SKILL-RULES.md: no limit found for "${label}"`);
    return Number(last[0]);
  };
  return {
    description: cell('`description`'),
    atomic: cell('Atomic'),
    parent: cell('Umbrella parent'),
    child: cell('Child in'),
    subChild: cell('Sub-child in'),
  };
}

/** Lines outside fenced code, with their 1-based number. */
function proseLines(text) {
  let code = false;
  return text.split('\n').flatMap((line, i) => {
    if (/^\s*```/.test(line)) {
      code = !code;
      return [];
    }
    return code ? [] : [{ line, at: i + 1 }];
  });
}

function listFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? listFiles(path.join(dir, e.name)).map((f) => `${e.name}/${f}`) : [e.name],
  );
}

/** The `description` value, on one line or as a YAML block. */
export function descriptionOf(text) {
  const lines = (text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '').split('\n');
  const i = lines.findIndex((l) => l.startsWith('description:'));
  if (i < 0) return '';
  const first = lines[i].slice('description:'.length).trim();
  if (!/^[>|][+-]?$/.test(first)) return first.replace(/^(["'])([\s\S]*)\1$/, '$2');
  const rest = lines.slice(i + 1);
  const end = rest.findIndex((l) => /^\S/.test(l));
  return (end < 0 ? rest : rest.slice(0, end)).map((l) => l.trim()).join(' ');
}

/** `: ` or ` #` in an unquoted value is invalid YAML: `npx skills add` then skips the skill silently. */
export function hasUnsafeDescription(text) {
  const value = text.match(/^description:[ \t]*(\S.*)$/m)?.[1] ?? '';
  return !/^["'>|]/.test(value) && /:(\s|$)|\s#/.test(value);
}

const lineCount = (text) => text.replace(/\n$/, '').split('\n').length;
const isUmbrella = (text) => /^\|[^\n]*\|\s*Load\s*\|\s*$/m.test(text);

function loadSkill(root, name) {
  const dir = path.join(root, 'skills', name);
  const files = listFiles(dir);
  const read = (f) => fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r\n/g, '\n');
  const docs = new Map(files.filter((f) => f.endsWith('.md')).map((f) => [f, read(f)]));
  const code = files.filter((f) => /\.(m?js|py|sh)$/.test(f));
  return { name, files: new Set(files), docs, code, codeText: code.map((f) => [f, read(f)]) };
}

/** The table row, or the lines of the paragraph, that `lines[i]` belongs to. */
function blockAround(lines, i) {
  if (lines[i].line.startsWith('|')) return lines[i].line;
  const inside = (l) => l && l.line.trim() && !l.line.startsWith('|');
  let from = i;
  let to = i;
  while (inside(lines[from - 1])) from--;
  while (inside(lines[to + 1])) to++;
  return lines.slice(from, to + 1).map((l) => l.line).join(' ');
}

/** A missing file is not ours when its paragraph cites a dated source or a repository, or names the skill that has it. */
function isForeign(pointer, block, everySkill) {
  if (/github\.com\/|\bread 20\d\d-/.test(block)) return true;
  if (/matching skill's/.test(block)) return [...everySkill.values()].some((s) => s.files.has(pointer));
  return [...block.matchAll(/netsu-[a-z][a-z-]*[a-z]/g)].some((m) => everySkill.get(m[0])?.files.has(pointer));
}

/** `§3` is a heading numbered 3; `§2.15` is one too, or item 15 of the list under heading 2. */
function hasSection(text, number) {
  const numbered = (n) => new RegExp(`^#+ ${n.replace('.', '\\.')}[. ]`, 'm');
  if (numbered(number).test(text)) return true;
  const [heading, item] = number.split('.');
  const start = text.search(numbered(heading));
  if (!item || start < 0) return false;
  const body = text.slice(start).split(/\n## /)[0];
  return new RegExp(`^\\s*${item}\\. `, 'm').test(body);
}

/** `references/x.md` and `scripts/x` that do not exist; a cited section (`x.md` §3) that has no heading. */
function brokenLinks(skill, everySkill) {
  const out = [];
  for (const [file, text] of skill.docs) {
    const lines = proseLines(text);
    lines.forEach(({ line, at }, i) => {
      for (const m of line.matchAll(/(?:\b(netsu-[\w-]+)\/)?(?<![\w-])((?:references|scripts)\/[\w./-]+\.(?:md|mjs|js|py|sh))\b/g)) {
        const owner = m[1] ? everySkill.get(m[1]) : skill;
        if (owner?.files.has(m[2]) || (!m[1] && isForeign(m[2], blockAround(lines, i), everySkill))) continue;
        out.push({ file, at, text: `broken link: ${m[0]}` });
      }
      for (const m of line.matchAll(/`(?:references\/)?([a-z][\w-]*)\.md` §(\d+[a-z]?(?:\.\d+)?)/g)) {
        const target = skill.docs.get(`references/${m[1]}.md`);
        if (target && !hasSection(target, m[2])) {
          out.push({ file, at, text: `broken link: ${m[1]}.md has no section ${m[2]}` });
        }
      }
    });
  }
  return out;
}

const names = (text, base) => new RegExp(`(?<![\\w-])${base}\\.md\\b`).test(text);

/** Every line of `text` that names `base`, with whether an observable trigger goes with it. */
function mentionsOf(text, base) {
  let header = '';
  const lines = proseLines(text);
  return lines.flatMap(({ line, at }, i) => {
    if (!line.startsWith('|')) header = '';
    else if (!header) header = line;
    if (!names(line, base)) return [];
    const inCases = line.startsWith('|') && /^\|\s*(if|when)\b/i.test(header);
    const before = lines[i - 1]?.line.trim() ? lines[i - 1].line : '';
    const said = line.startsWith('|') ? line : `${before} ${line}`;
    const reads = /\b(read|load)/i.test(said) && TRIGGER.test(said);
    return [{ at, triggered: inCases || reads, seeAlso: /\bsee also\b/i.test(line) }];
  });
}

function checkSubChild(skill, file, text, parent) {
  const out = [];
  const add = (where, at, message) => out.push({ file: where, at, text: message });
  const base = path.posix.basename(file, '.md');
  const parentFile = `references/${parent}.md`;
  const parentText = skill.docs.get(parentFile);
  if (parentText === undefined) {
    add(file, 1, `names a parent that does not exist: ${parentFile}`);
    return out;
  }
  if (HEAD.test(parentText)) add(file, 1, `fourth level: its parent ${parentFile} is a sub-child`);
  if (!base.startsWith(`${parent}-`)) add(file, 1, `name does not start with "${parent}-"`);
  const mentions = mentionsOf(parentText, base);
  if (!mentions.length) add(file, 1, `orphan: ${parentFile} never names it`);
  else if (!mentions.some((m) => m.triggered)) add(parentFile, mentions[0].at, `${base}.md is cited without a trigger`);
  for (const m of mentions.filter((x) => x.seeAlso)) add(parentFile, m.at, `${base}.md is cited as "see also"`);
  if (!parentText.includes(CONTROL)) add(parentFile, 1, `has sub-children and no "${CONTROL}" control`);
  for (const { line, at } of proseLines(text)) {
    if (!HEAD.test(line) && /\b(read|load) `(references\/)?[a-z][\w-]*\.md`/i.test(line)) {
      add(file, at, 'a sub-child loads another file');
    }
  }
  return out;
}

function checkLevels(skill) {
  const root = skill.docs.get('SKILL.md') ?? '';
  const out = [];
  for (const [file, text] of skill.docs) {
    if (!file.startsWith('references/')) continue;
    const parent = text.match(HEAD)?.[1];
    if (parent) out.push(...checkSubChild(skill, file, text, parent));
    else if (!names(root, path.posix.basename(file, '.md')) && !wordFile(root, file)) {
      out.push({ file, at: 1, text: 'orphan: SKILL.md never names it, and it names no parent' });
    }
  }
  const all = [...skill.docs, ...skill.codeText];
  for (const f of skill.code) {
    const base = path.posix.basename(f);
    if (!all.some(([g, t]) => g !== f && t.includes(base))) out.push({ file: f, at: 1, text: 'orphan: no file names it' });
  }
  return out;
}

/** `references/words-<lang>.md` (`fr`, `en`…) in SKILL.md names each `words-fr.md`. */
function wordFile(root, file) {
  const [, stem, slot] = path.posix.basename(file, '.md').match(/^(.+)-([a-z]+)$/) ?? [];
  return Boolean(stem) && root.includes(`references/${stem}-<`) && root.includes(`\`${slot}\``);
}

function checkSizes(skill, limits) {
  const out = [];
  const over = (file, what, value, max) => {
    if (value > max) out.push({ file, at: 1, text: `${what}: ${value}, limit ${max}` });
  };
  for (const [file, text] of skill.docs) {
    if (file === 'SKILL.md') {
      if (hasUnsafeDescription(text)) out.push({ file, at: 1, text: 'description holds ": " or " #": put it in quotes' });
      over(file, 'description, characters', [...descriptionOf(text)].length, limits.description);
      const [kind, max] = isUmbrella(text) ? ['umbrella parent', limits.parent] : ['atomic skill', limits.atomic];
      over(file, `${kind}, lines`, lineCount(text), max);
    } else if (file.startsWith('references/')) {
      const [kind, max] = HEAD.test(text) ? ['sub-child', limits.subChild] : ['child', limits.child];
      over(file, `${kind}, lines`, lineCount(text), max);
    }
  }
  return out;
}

/** Every problem found under `root`, as { file, at, text } with repo-relative paths. */
export function check(root) {
  const limits = readLimits(fs.readFileSync(path.join(root, 'docs/SKILL-RULES.md'), 'utf8').replace(/\r\n/g, '\n'));
  const dirs = fs.readdirSync(path.join(root, 'skills'), { withFileTypes: true }).filter((e) => e.isDirectory());
  const skills = new Map(dirs.map((e) => [e.name, loadSkill(root, e.name)]));
  return [...skills.values()].flatMap((skill) => {
    if (!skill.docs.has('SKILL.md')) return [{ file: `skills/${skill.name}`, at: 1, text: 'no SKILL.md' }];
    return [...brokenLinks(skill, skills), ...checkLevels(skill), ...checkSizes(skill, limits)].map((p) => ({
      ...p,
      file: `skills/${skill.name}/${p.file}`,
    }));
  });
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.resolve(process.argv[2] ?? path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
  const problems = check(root);
  for (const p of problems) console.log(`${p.file}:${p.at}  ${p.text}`);
  console.log(problems.length ? `FAIL: ${problems.length} problem(s)` : 'PASS: links, orphans, levels, triggers, sizes, descriptions');
  process.exitCode = problems.length ? 1 : 0;
}
