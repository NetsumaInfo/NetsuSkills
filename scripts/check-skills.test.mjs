// Run: node --test scripts/check-skills.test.mjs
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { check, descriptionOf, readLimits } from './check-skills.mjs';

const SCRIPT = fileURLToPath(new URL('./check-skills.mjs', import.meta.url));
const REPO = path.join(path.dirname(SCRIPT), '..');
const RULES = `| Piece | Aim for | Never exceed |
|---|---|---|
| \`description\` | 20 characters | 60 |
| Atomic \`SKILL.md\` | 10 lines | 40 |
| Umbrella parent | 10 lines | 20 |
| Child in \`references/\` | 10 lines | 30 |
| Sub-child in \`references/\` | 10 lines | 25 |
`;
const PARENT = `---
name: demo
description: Use when testing.
---
| The user wants to… | Load |
|---|---|
| Animate | \`references/motion.md\` |
`;
const MOTION = `# Motion
## Cases
| If… | Read |
|---|---|
| The screen has a drag | \`references/motion-drag.md\` |

## 1. Timing
1. Short.
End the report with \`Cases that applied: <rows>\`.
`;
const DRAG = `# Drag
Sub-child of \`references/motion.md\`, read when the screen has a drag.
Curves: \`motion.md\` §1.
`;

/** Builds a repo with one good skill, changed by `changes` (null removes a file), and returns its problems. */
function problems(t, changes = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'check-skills-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const files = {
    'docs/SKILL-RULES.md': RULES,
    'skills/demo/SKILL.md': PARENT,
    'skills/demo/references/motion.md': MOTION,
    'skills/demo/references/motion-drag.md': DRAG,
    ...changes,
  };
  for (const [name, text] of Object.entries(files)) {
    if (text === null) continue;
    fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
    fs.writeFileSync(path.join(root, name), text);
  }
  return check(root).map((p) => `${p.file.replace('skills/demo/', '')}:${p.at} ${p.text}`);
}

const has = (list, pattern) => assert.ok(list.some((p) => pattern.test(p)), `${pattern} not in ${JSON.stringify(list)}`);
const drag = 'skills/demo/references/motion-drag.md';
const motion = 'skills/demo/references/motion.md';

test('a well-formed skill has no problem', (t) => assert.deepEqual(problems(t), []));

test('a broken link is reported with its line', (t) => {
  has(problems(t, { [drag]: `${DRAG}Open \`references/gone.md\`.\n` }), /motion-drag\.md:4 broken link: references\/gone\.md/);
});

test('a link inside a code block, or to a cited outside source, is left alone', (t) => {
  const text = `${DRAG}\n\`\`\`\nreferences/gone.md\n\`\`\`\n\nFrom github.com/someone/thing, \`references/theirs.md\`.\n`;
  assert.deepEqual(problems(t, { [drag]: text }), []);
});

test('a cited section must exist, as a heading or as a list item', (t) => {
  assert.deepEqual(problems(t, { [drag]: `${DRAG}See \`motion.md\` §1.1.\n` }), []);
  has(problems(t, { [drag]: `${DRAG}See \`motion.md\` §7.\n` }), /motion\.md has no section 7/);
});

test('a child that nothing names is an orphan', (t) => {
  has(problems(t, { 'skills/demo/references/lost.md': '# Lost\n' }), /lost\.md:1 orphan: SKILL\.md/);
});

test('a sub-child its parent does not name is an orphan', (t) => {
  has(problems(t, { [motion]: MOTION.replace('motion-drag', 'motion') }), /motion-drag\.md:1 orphan/);
});

test('a script that nothing names is an orphan', (t) => {
  has(problems(t, { 'skills/demo/scripts/run.mjs': '' }), /run\.mjs:1 orphan/);
});

test('words-<lang>.md counts as named when its language is listed', (t) => {
  const skill = `${PARENT}\nResource: \`references/words-<lang>.md\` (\`fr\`).\n`;
  assert.deepEqual(problems(t, { 'skills/demo/SKILL.md': skill, 'skills/demo/references/words-fr.md': '# FR\n' }), []);
  has(problems(t, { 'skills/demo/SKILL.md': skill, 'skills/demo/references/words-de.md': '# DE\n' }), /words-de\.md:1 orphan/);
});

test('a fourth level is refused', (t) => {
  const deep = '# Deep\nSub-child of `references/motion-drag.md`, read when it is deep.\n';
  has(problems(t, { 'skills/demo/references/motion-drag-deep.md': deep }), /fourth level/);
});

test('a sub-child cited without a trigger, or as "see also", is refused', (t) => {
  const plain = MOTION.replace(/\| If[\s\S]*?drag\.md` \|\n/, 'Details in `references/motion-drag.md`.\n');
  has(problems(t, { [motion]: plain }), /cited without a trigger/);
  has(problems(t, { [motion]: `${MOTION}See also \`motion-drag.md\`.\n` }), /cited as "see also"/);
});

test('a trigger may be a sentence instead of a table row', (t) => {
  const said = MOTION.replace(/\| If[\s\S]*?drag\.md` \|\n/, 'If the screen has a drag, read `references/motion-drag.md`.\n');
  assert.deepEqual(problems(t, { [motion]: said }), []);
});

test('a sub-child loads no other file and carries its parent name', (t) => {
  has(problems(t, { [drag]: `${DRAG}Then read \`motion.md\`.\n` }), /loads another file/);
  const renamed = MOTION.replace('motion-drag', 'drag');
  has(problems(t, { [motion]: renamed, [drag]: null, 'skills/demo/references/drag.md': DRAG }), /does not start with "motion-"/);
});

test('a parent of sub-children ends with its control', (t) => {
  has(problems(t, { [motion]: MOTION.replace('Cases that applied', 'Done') }), /no "Cases that applied" control/);
});

test('each size limit of rule 2 is applied', (t) => {
  const long = '\n'.repeat(60);
  has(problems(t, { 'skills/demo/SKILL.md': PARENT + long }), /umbrella parent, lines: \d+, limit 20/);
  has(problems(t, { 'skills/demo/SKILL.md': PARENT.replace('| Load |', '| File |') + long }), /atomic skill, lines: \d+, limit 40/);
  has(problems(t, { [motion]: MOTION + long }), /motion\.md:1 child, lines: \d+, limit 30/);
  has(problems(t, { [drag]: DRAG + long }), /sub-child, lines: \d+, limit 25/);
  const wide = PARENT.replace('Use when testing.', 'x'.repeat(61));
  has(problems(t, { 'skills/demo/SKILL.md': wide }), /description, characters: 61, limit 60/);
});

test('a missing limit stops the check instead of passing it', () => {
  assert.throws(() => readLimits(RULES.replace('| Sub-child', '| Other')), /no limit found/);
});

test('the description is read on one line, quoted, or as a block', () => {
  assert.equal(descriptionOf('---\ndescription: "a: b"\n---\n'), 'a: b');
  assert.equal(descriptionOf('---\ndescription: >-\n  one\n  two\nname: x\n---\n'), 'one two');
});

test('an unquoted description that YAML cannot read is refused', (t) => {
  const colon = PARENT.replace('Use when testing.', 'Use for text: labels.');
  has(problems(t, { 'skills/demo/SKILL.md': colon }), /put it in quotes/);
  const quoted = PARENT.replace('Use when testing.', '"Use for text: labels."');
  assert.deepEqual(problems(t, { 'skills/demo/SKILL.md': quoted }), []);
});

test('the command exits 0 on this repository and 1 on a broken one', (t) => {
  assert.equal(spawnSync(process.execPath, [SCRIPT, REPO]).status, 0);
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'check-skills-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, 'docs'));
  fs.mkdirSync(path.join(root, 'skills/empty'), { recursive: true });
  fs.writeFileSync(path.join(root, 'docs/SKILL-RULES.md'), RULES);
  const run = spawnSync(process.execPath, [SCRIPT, root], { encoding: 'utf8' });
  assert.equal(run.status, 1);
  assert.match(run.stdout, /no SKILL\.md/);
});
