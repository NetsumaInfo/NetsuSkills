#!/usr/bin/env node
// Checks one instruction file: length, that every path it names exists, and what it claims to run.
// Usage: node check.mjs <path to AGENTS.md or CLAUDE.md>
import { readFileSync, existsSync, statSync } from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const rootFlag = args.indexOf("--root");
let rootOverride = null;
if (rootFlag !== -1) {
  rootOverride = args[rootFlag + 1];
  args.splice(rootFlag, 2);
}
const target = args[0];
if (!target) {
  console.error("usage: node check.mjs <path to AGENTS.md or CLAUDE.md> [--root <dir the paths are relative to>]");
  process.exit(2);
}
if (!existsSync(target)) {
  console.error(`not found: ${target}`);
  process.exit(2);
}

const text = readFileSync(target, "utf8");
const lines = text.replace(/\r\n/g, "\n").split("\n");
while (lines.length && lines[lines.length - 1].trim() === "") lines.pop();
const count = lines.length;
const chars = text.length;
// Paths in the file are relative to the directory holding it.
const root = rootOverride ? path.resolve(rootOverride) : path.dirname(path.resolve(target));

const HOUSE = 60;
const HOUSE_MAX = 100;
const VENDOR_MAX = 200;
const NESTED_CHAR_CAP = 40000;

const spans = [...text.matchAll(/`([^`\n]+)`/g)].map((m) => m[1].trim());
const seen = new Set();
const paths = [];
const commands = [];
const placeholders = [];
for (const s of spans) {
  if (seen.has(s)) continue;
  seen.add(s);
  if (s.startsWith("@")) continue;
  // `Co-Authored-By: ...`, `model: "sonnet"` and the like are quoted values, not commands.
  if (/^[A-Za-z][\w-]*:\s/.test(s) || s.includes("](")) continue;
  if (/<[^>]*@[^>]*>/.test(s)) continue; // a git identity, not a command
  if (/\s/.test(s)) {
    commands.push(s);
    continue;
  }
  // A path is checkable only when it carries a separator. A bare filename (`SKILL.md`) is
  // generic, and a placeholder (`skills/<name>/`) names no real file.
  if (!/[/\\]/.test(s)) continue;
  if (/[<>]/.test(s)) { placeholders.push(s); continue; }
  if (/^https?:/.test(s)) continue;
  if (/^\/[a-z][a-z0-9-]*$/.test(s)) continue; // a slash command, not a path
  paths.push(s);
}

const missing = [];
for (const p of paths) {
  const abs = path.resolve(root, p.replace(/^\.\//, ""));
  let ok = existsSync(abs);
  if (ok) {
    try { statSync(abs); } catch { ok = false; }
  }
  if (!ok) missing.push(p);
}

let fail = false;
console.log(`file        ${target}`);
console.log(`lines       ${count}  (house target ${HOUSE}, house max ${HOUSE_MAX}, vendor ceiling ${VENDOR_MAX})`);
if (count > VENDOR_MAX) { console.log(`            OVER the vendor ceiling by ${count - VENDOR_MAX}`); fail = true; }
else if (count > HOUSE_MAX) { console.log(`            OVER the house max by ${count - HOUSE_MAX}`); fail = true; }
else if (count > HOUSE) console.log(`            past the target by ${count - HOUSE}; say why in the report`);
else console.log(`            within target`);

console.log(`characters  ${chars}  (nested-file cap ${NESTED_CHAR_CAP} at a 200K context window)`);
if (chars > NESTED_CHAR_CAP) { console.log(`            OVER the nested cap: only the start would reach the agent`); fail = true; }

console.log(`paths named ${paths.length}` + (placeholders.length ? `  (${placeholders.length} placeholder(s) skipped: ${placeholders.join(", ")})` : ""));
if (missing.length) {
  fail = true;
  console.log(`MISSING     ${missing.length}`);
  for (const m of missing) console.log(`            ${m}`);
} else {
  console.log(`            all exist, relative to ${root}`);
}

console.log(`commands    ${commands.length}  — run each one and paste its output`);
for (const c of commands) console.log(`            ${c}`);

console.log(fail ? "\nFAIL" : "\nPASS");
process.exit(fail ? 1 : 0);
