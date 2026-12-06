#!/usr/bin/env node
// netsu-peccable scan: heuristic checks for interface text (`copy`) and the generic AI look (`ui`).
// Regex extraction, not a parser. It misses strings built at run time and can flag code, so every
// finding is a prompt to read the line in context, never an instruction to rewrite it.

import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative, extname, basename, dirname, resolve } from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const SKILL_DIR = join(dirname(fileURLToPath(import.meta.url)), "..");

const HELP = `Usage:
  node scan.mjs copy [paths...] [--lang <code>|auto] [--source <code>] [--address tu|vous] [--changed <git-ref>] [--list] [--json] [--strict]
  node scan.mjs ui   [paths...] [--changed <git-ref>] [--json] [--strict]
  node scan.mjs contrast <text colour> <background> [<text colour> <background> ...]

copy  extracts the strings a user reads (code, locale catalogs in JSON or TS, extension manifests,
      Kotlin string classes such as \`open class SettingsStrings\` / \`object SettingsStringsEn\`,
      \`Lang.Fr ->\` branches and text given to composables, Android \`values-xx/strings.xml\`,
      Markdown given by name) and checks words, buttons, typography and the form of "you".
      Catalogs of several languages are compared: broken placeholders, missing keys, text left
      in code, keys the code never names. Pass the code folder with the locale folder, and
      --source with the language the others are translated from.
      Lexicons: references/words-<code>.md for each language found (fr en es de ja zh ship).
contrast  prints the WCAG 2 ratio of each pair: hex, rgb(), hsl() or oklch(), a translucent text
      colour composited over its opaque background. Quote colours that contain spaces.
ui    flags the generic AI look, focus, keyboard and transition mistakes, raw palette colors and
      font settings in markup, styles and icon SVGs, and component-library primitives imported
      outside the project's own component folder.

Default path: src if it exists, else the current directory.
Levels: block = wrong in any UI; check = often wrong, read it in context.
Exit code 0, or 1 with --strict when a block finding exists.`;

const SKIP_DIRS = new Set([
  "node_modules", "dist", "build", "out", ".git", "coverage", "target", ".next", ".nuxt",
  ".svelte-kit", ".turbo", ".cache", "vendor", "__tests__", "__mocks__", "storybook-static",
  ".venv", "venv", ".output", "tmp",
]);
const SKIP_FILE = /\.(test|spec|stories|story)\.[cm]?[jt]sx?$|\.d\.ts$|\.min\.[cm]?js$/;
const CODE_EXT = new Set([".tsx", ".jsx", ".ts", ".js", ".mjs", ".cjs", ".vue", ".svelte", ".html", ".htm"]);
// Compose (Kotlin). Only rules carrying `ext: COMPOSE_EXT` run on these, and those rules run
// nowhere else: the web rules look for Tailwind and CSS and would find nothing here anyway, but a
// silent zero is worse than not being asked.
const COMPOSE_EXT = new Set([".kt", ".kts"]);
const STYLE_EXT = new Set([".css", ".scss", ".sass", ".less"]);
const TEXT_EXT = new Set([".md", ".txt"]);
const LOCALE_DIR = /^_?(locales?|i18n|l10n|langs?|languages|translations?|messages)$/i;
const LANG_NAME = /^([a-z]{2})(?:[-_][A-Za-z]{2,4})?$/;

// ---------------------------------------------------------------- arguments

function fail(message) {
  console.error(`scan: ${message}\n\n${HELP}`);
  process.exit(2);
}

function parseArgs(argv) {
  const opts = { mode: argv[0], paths: [], lang: "auto", source: null, address: null, changed: null, list: false, json: false, strict: false };
  if (!opts.mode || opts.mode === "-h" || opts.mode === "--help") {
    console.log(HELP);
    process.exit(0);
  }
  if (!["copy", "ui", "contrast"].includes(opts.mode)) fail(`unknown mode "${opts.mode}"`);
  if (opts.mode === "contrast") return { ...opts, paths: argv.slice(1) };
  const rest = argv.slice(1);
  const value = (i, name) => {
    if (i >= rest.length || rest[i].startsWith("--")) fail(`${name} needs a value`);
    return rest[i];
  };
  for (let i = 0; i < rest.length; i++) {
    const a = rest[i];
    if (a === "--lang") opts.lang = value(++i, a);
    else if (a === "--source") opts.source = value(++i, a);
    else if (a === "--address") opts.address = value(++i, a);
    else if (a === "--changed") opts.changed = value(++i, a);
    else if (a === "--list") opts.list = true;
    else if (a === "--json") opts.json = true;
    else if (a === "--strict") opts.strict = true;
    else if (a === "-h" || a === "--help") { console.log(HELP); process.exit(0); }
    else if (a.startsWith("--")) fail(`unknown option ${a}`);
    else opts.paths.push(a);
  }
  if (!/^([a-z]{2}|auto)$/.test(opts.lang)) fail("--lang must be a two-letter language code or auto");
  if (opts.source && !/^[a-z]{2}$/.test(opts.source)) fail("--source must be a two-letter language code");
  if (opts.address && !["tu", "vous"].includes(opts.address)) fail("--address must be tu or vous");
  if (opts.mode === "ui" && (opts.list || opts.address || opts.source || opts.lang !== "auto")) fail("--list, --lang, --source and --address apply to copy only");
  if (opts.paths.length === 0) opts.paths.push(existsSync("src") ? "src" : ".");
  return opts;
}

// ---------------------------------------------------------------- files

function walk(target, explicit, out) {
  if (!existsSync(target)) fail(`path not found: ${target}`);
  const st = statSync(target);
  if (st.isFile()) {
    out.push({ path: target, explicit });
    return;
  }
  for (const entry of readdirSync(target, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name) && !entry.name.startsWith(".")) walk(join(target, entry.name), false, out);
    } else if (entry.isFile()) {
      out.push({ path: join(target, entry.name), explicit: false });
    }
  }
}

function changedFiles(ref) {
  const git = (args) => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  let root;
  try {
    root = git(["rev-parse", "--show-toplevel"]).trim();
  } catch {
    fail("--changed needs a git repository");
  }
  // What this branch changed: from the merge base, so files changed only on <ref> stay out.
  let names;
  try {
    const base = git(["merge-base", ref, "HEAD"]).trim();
    names = git(["diff", "--name-only", base, "--"]) + git(["ls-files", "--others", "--exclude-standard"]);
  } catch {
    fail(`git found no common history with "${ref}"`);
  }
  return new Set(names.split("\n").filter(Boolean).map((n) => resolve(root, n)));
}

// The folder decides first: `locales/fr/ae.json` is French, whatever the namespace is called.
// A bare two-letter file name counts only inside a locale folder or with a region (`fr-FR`).
// `group` is the path with the language replaced by `*`: files in one group translate each other.
// `ui.ts` in an i18n folder is not a language: the code must name a real one.
let languageNames = null;
try {
  languageNames = new Intl.DisplayNames(["en"], { type: "language", fallback: "none" });
} catch {}
const isLangCode = (code) => (languageNames ? Boolean(languageNames.of(code)) : true);

function localeInfo(file) {
  const parts = file.split(/[\\/]/);
  for (let i = parts.length - 2; i > 0; i--) {
    const d = LANG_NAME.exec(parts[i]);
    if (d && isLangCode(d[1]) && LOCALE_DIR.test(parts[i - 1])) return { lang: d[1], group: [...parts.slice(0, i), "*", ...parts.slice(i + 1)].join("/") };
  }
  const name = basename(file).replace(/\.[^.]+$/, "");
  const m = LANG_NAME.exec(name);
  if (m && isLangCode(m[1]) && (LOCALE_DIR.test(parts[parts.length - 2] ?? "") || /[-_]/.test(name))) {
    return { lang: m[1], group: [...parts.slice(0, -1), `*${extname(file)}`].join("/") };
  }
  return null;
}
const localeLang = (file) => localeInfo(file)?.lang ?? null;

// A JSON file in a locale folder is a catalog; a `.ts` or `.js` one only when it is named for a
// language (`locales/fr.ts`), so `i18n/index.ts` stays code.
function isLocaleFile(file) {
  const ext = extname(file).toLowerCase();
  if (ext === ".json") return Boolean(localeLang(file)) || file.split(/[\\/]/).slice(0, -1).some((p) => LOCALE_DIR.test(p));
  return [".ts", ".js", ".mjs", ".cjs"].includes(ext) && Boolean(localeLang(file));
}

// A file passed by name is always read when its type is known, and reported when it is not.
function selectFiles(opts, notes) {
  const walked = [];
  for (const p of opts.paths) walk(p, true, walked);
  // `src src/locales` names the catalogs twice: keep one entry per file.
  const byPath = new Map();
  for (const w of walked) {
    const k = resolve(w.path);
    if (!byPath.has(k)) byPath.set(k, w);
    else if (w.explicit) byPath.get(k).explicit = true;
  }
  const found = [...byPath.values()];
  const changed = opts.changed ? changedFiles(opts.changed) : null;
  const keep = ({ path, explicit }) => {
    if (changed && !changed.has(resolve(path))) return false;
    if (SKIP_FILE.test(path)) return false;
    const ext = extname(path).toLowerCase();
    // Icon SVGs are read for their colors; logos and illustrations keep theirs.
    if (opts.mode === "ui") return CODE_EXT.has(ext) || COMPOSE_EXT.has(ext) || STYLE_EXT.has(ext) || (ext === ".svg" && /icon/i.test(path));
    if (CODE_EXT.has(ext)) return true;
    // Kotlin: tests and build scripts hold no interface text.
    if (ext === ".kt") return explicit || !path.split(/[\\/]/).some((p) => /^(?:\w*Test|test|androidTest|testFixtures)$/.test(p));
    if (ext === ".xml") return isAndroidStrings(path);
    if (ext === ".json") return explicit || isLocaleFile(path) || basename(path) === "manifest.json";
    return TEXT_EXT.has(ext) && explicit;
  };
  return found.filter((f) => {
    const ok = keep(f);
    if (!ok && f.explicit && !changed) notes.push(`skipped ${f.path}: the ${opts.mode} scan does not read this file type`);
    return ok;
  });
}

// ---------------------------------------------------------------- text helpers

function lineIndex(text) {
  const starts = [0];
  for (let i = 0; i < text.length; i++) if (text[i] === "\n") starts.push(i + 1);
  return (offset) => {
    let lo = 0, hi = starts.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (starts[mid] <= offset) lo = mid; else hi = mid - 1;
    }
    return lo + 1;
  };
}

// Blank out comments, keeping offsets and newlines so line numbers stay right.
function maskComments(src) {
  const blank = (m) => m.replace(/[^\n]/g, " ");
  return src
    .replace(/<!--[\s\S]*?-->/g, blank)
    .replace(/\/\*[\s\S]*?\*\//g, blank)
    .replace(/(^|[\s;{}()])\/\/[^\n]*/g, (m, lead) => lead + blank(m.slice(lead.length)));
}

const ENTITIES = {
  nbsp: "\u00A0", amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", laquo: "«", raquo: "»",
  hellip: "…", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", mdash: "—", ndash: "–",
  thinsp: "\u2009", nnbsp: "\u202F",
};

function decodeEntities(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === "#") {
      const code = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isInteger(code) && code <= 0x10ffff ? String.fromCodePoint(code) : m;
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}

function decodeJs(s) {
  return s.replace(/\\(u\{[0-9a-f]+\}|u[0-9a-f]{4}|x[0-9a-f]{2}|.)/gi, (m, e) => {
    // "C:\Users" is a legal string: an escape that is not a code point stays as written.
    if (e[0] === "u" || e[0] === "U") {
      const code = parseInt(e.replace(/[u{}]/gi, ""), 16);
      return Number.isInteger(code) && code <= 0x10ffff ? String.fromCodePoint(code) : e;
    }
    if (e[0] === "x") return String.fromCharCode(parseInt(e.slice(1), 16));
    return { n: "\n", t: "\t", r: "" }[e] ?? e;
  });
}

const KEY_LIKE = /^(?:[\w-]+(?:[.:][\w-]+)+|__MSG_\w+__)$/;
const CLASS_TOKEN = /^!?-?[a-z0-9]+(?:[:-][a-z0-9/.[\]%#()_,]+)+$/;
// Code that a string-literal regex picked up: template tails, concatenated HTML, TS signatures,
// CSS values and XML attributes. Each alternative needs code syntax, so prose ("Please let us
// know", "the document.") survives.
const CODE_HINT = new RegExp([
  /\$\{/, /=>/, /\}\s*\)\s*[;,}]/, /\)\s*\{/, /\w\(\s*\)/,
  /\(\s*[a-z]\w*\??:\s*(?:[A-Z]\w*|string|number|boolean|any|unknown)(?:<|\[\]|$)/,
  /@keyframes/, /\b(?:const|let|var)\s+[\w$]+\s*[=:]/, /\bfunction\s*[\w$]*\s*\(/, /\breturn\s*[;({[]/,
  /\bdocument\.\w+[.(]/, /getElementById/, /innerHTML/, /["'`]\s*\+/, /\+\s*["'`]/,
  /^\s*[,)\]}]/, /[{([]\s*$/, /\S;\s*$/, /[({[,]\s*\.\.\.[A-Za-z_$]/,
  /\b(?:var\(--|rgba?\(|hsla?\(|calc\(|url\()/, /\{\s*[\w-]+\s*:[^}]*;/, /\b[\w-]+="[^"]*"/,
  /,\s*(?:sans-serif|serif|monospace|system-ui|cursive)\b/,
  /^\s*(?:inset\s+)?-?\d+(?:\.\d+)?(?:px|rem|em|%|ms|s|deg)?\s+(?:-?\d|solid|dashed|dotted|none\b)/,
].map((re) => re.source).join("|"));

// A Tailwind class list: kebab-case tokens, half of them or more with a `-`, `:`, `/` or `[`.
function looksLikeClasses(t) {
  const tokens = t.trim().split(/\s+/).filter((x) => x !== "{…}");
  if (!tokens.length) return false;
  return tokens.every((x) => /^!?-?[a-z0-9][a-z0-9:/[\]().%#_,&>*=+-]*$/.test(x)) && tokens.filter((x) => /[-:/[]/.test(x)).length * 2 >= tokens.length;
}

function looksLikeText(s) {
  const t = s.trim();
  if (!/\p{L}/u.test(t)) return false;
  if (KEY_LIKE.test(t)) return false;
  if (/^(https?:|mailto:|\/|\.\/|#[\w-]+$|data:)/.test(t)) return false;
  if (/^[\p{L}\p{N}_.-]+\/[\p{L}\p{N}_ ./-]+\.[a-z0-9]{2,8}$/iu.test(t)) return false;
  const tokens = t.split(/\s+/);
  if (tokens.length > 1 && tokens.every((tok) => CLASS_TOKEN.test(tok))) return false;
  return true;
}

// `${a ? t("x", { n }) : ""}` becomes one placeholder, nested braces included.
function stripTemplates(s) {
  let out = "";
  for (let i = 0; i < s.length; i++) {
    if (s[i] !== "$" || s[i + 1] !== "{") { out += s[i]; continue; }
    let depth = 0, j = i + 1;
    for (; j < s.length; j++) {
      if (s[j] === "{") depth++;
      else if (s[j] === "}" && --depth === 0) break;
    }
    out += "{…}";
    i = j;
  }
  return out;
}

function clean(s) {
  return stripTemplates(s).replace(/[ \t\r\n\f\v]+/g, " ").replace(/^ | $/g, "");
}

// ---------------------------------------------------------------- copy: extraction

const ATTRS = "placeholder|title|alt|aria-label|aria-description|aria-placeholder|aria-valuetext|label|description|helperText|helpText|hint|tooltip|tooltipText|tooltipContent|data-tooltip|data-tip|data-title|message|confirmText|cancelText|confirmLabel|cancelLabel|okText|emptyText|emptyMessage|errorMessage|errorText|successMessage|subtitle|heading|caption|summary|legend";
const PROPS = "label|title|description|message|placeholder|tooltip|tooltipText|tooltipContent|heading|subtitle|caption|hint|helperText|confirmLabel|cancelLabel|confirmText|cancelText|emptyText|emptyMessage|errorMessage|successMessage|defaultValue|body|text";

const RE_ATTR = new RegExp(`\\b(${ATTRS})\\s*=\\s*(?:"([^"]*)"|'([^']*)'|\\{\\s*(["'\`])((?:\\\\.|(?!\\4)[^\\\\])*?)\\4\\s*\\})`, "g");
const RE_PROP = new RegExp(`\\b(${PROPS})\\s*:\\s*(["'\`])((?:\\\\.|(?!\\2)[^\\\\\\n])*)\\2`, "g");
// Any other key holding a sentence: message tables such as `{ sendFailed: "Envoi impossible…" }`,
// and catalogs keyed by dotted strings (`'nav.product': 'Produit'`).
const RE_ANY_PROP = /(?:^|[{,\s])(?:"([^"\n]{1,120})"|'([^'\n]{1,120})'|([A-Za-z_$][\w$-]*))\s*:\s*(["'`])((?:\\.|(?!\4)[^\\\n])*)\4/gm;
const NOT_TEXT_KEY = /^(className|class|style|href|src|type|id|key|variant|size|color|icon|path|url|method|mode|format|role|as|to|from|lang|locale|kind|status|code|testId|data-testid|font|fontFamily|family|typeface|fontWeight|fontSize|background|backgroundColor|backgroundImage|border|borderColor|boxShadow|margin|padding|width|height|transform|transition|animation|cursor|display|position|inset|gridTemplateColumns|filter|mask|clipPath)$/;
const RE_CALL = /\b(toast(?:\.\w+)?|alert|confirm|prompt|notify\w*|show(?:Toast|Notification|Error|Message|Success|Warning|Info|Alert|Status)\w*|set(?:Error|Status|Message|Notice|Warning|Info|Toast)(?:Message|Text)?|message\.(?:success|error|info|warning)|new\s+(?:Notification|Option))\s*\(\s*(["'`])((?:\\.|(?!\2)[^\\])*?)\2/g;
const RE_ASSIGN = /\.(?:textContent|innerText|title|placeholder|alt|ariaLabel)\s*=\s*(["'`])((?:\\.|(?!\1)[^\\\n])*)\1/g;
const RE_SETATTR = /setAttribute\(\s*["'](?:aria-label|aria-description|title|placeholder|alt)["']\s*,\s*(["'`])((?:\\.|(?!\1)[^\\\n])*)\1/g;
const RE_TERNARY = /\?\s*(["'`])((?:\\.|(?!\1)[^\\\n])*)\1\s*:\s*(["'`])((?:\\.|(?!\3)[^\\\n])*)\3/g;
const RE_T_DEFAULT = /\bt\(\s*(["'`])[^"'`\n]+\1\s*,\s*(["'`])((?:\\.|(?!\2)[^\\])*?)\2/g;
const RE_JSX_EXPR = /\{\s*(["'`])((?:\\.|(?!\1)[^\\])*?)\1\s*\}/g;
const RE_JSX_TEXT = />([^<>]+)</g;
const RE_TOOLTIP = /<[\w.]*(?:Tooltip|Tip|Hint)\b[^<>]*?\b(?:content|text)\s*=\s*(?:"([^"]*)"|'([^']*)'|\{\s*(["'`])((?:\\.|(?!\3)[^\\])*?)\3\s*\})/g;
const RE_PINNED_LOCALE = /(?:Intl\.(?:DateTimeFormat|NumberFormat|RelativeTimeFormat|PluralRules|ListFormat)|\.toLocale(?:Date|Time)?String)\(\s*["'`]([a-z]{2}(?:-[A-Za-z]{2,4})?)["'`]/g;

// `saveButton`, `dialog.confirm`, `__MSG_button_ok__`: a button label. `notebook`, `verdictOk`: not.
function isButtonKey(key) {
  if (!key) return false;
  const bare = key.replace(/^__MSG_|__$/g, "");
  const tokens = bare.split(/[._\-\s:]+|(?<=[a-z0-9])(?=[A-Z])/).filter(Boolean).map((t) => t.toLowerCase());
  if (tokens.some((t) => ["button", "buttons", "btn", "cta"].includes(t))) return true;
  const last = tokens[tokens.length - 1];
  const before = tokens[tokens.length - 2];
  const dialogish = (t) => ["confirm", "dialog", "modal", "alert", "prompt", "actions", "form"].includes(t);
  if (["ok", "okay"].includes(last) && tokens.some(dialogish)) return true;
  // `dialog.confirm` is a button label; `deleteConfirm` is the confirmation sentence.
  if (["confirm", "cancel"].includes(last)) return tokens.length === 1 || dialogish(before);
  return ["submit", "action"].includes(last) || /^(ok|okay)(text|label)?$/i.test(bare);
}
const sentenceLike = (t) => /\s/.test(t.trim()) || /^\p{Lu}/u.test(t.trim());

// The `>` must close a real tag: `<` not glued to an identifier (that is a generic type),
// a tag name or a fragment, and attributes that may hold `=>`.
function tagBefore(src, gt) {
  const lt = src.lastIndexOf("<", gt);
  if (lt < 0) return null;
  const seg = src.slice(lt, gt + 1);
  if (/[\w$.)\]]/.test(src[lt - 1] ?? "")) return null;
  const m = /^<(\/?)([A-Za-z][\w.:-]*)?(?:\s[^<]*)?\/?>$/s.exec(seg);
  if (!m) return null;
  return { closing: m[1] === "/", name: m[2] ?? "" };
}

// A catalog written as code (`locales/fr.ts`): every string value is text, keyed like JSON by its
// full path (`nav.title`), with a brace stack for nested objects.
const RE_CATALOG = /(?:"((?:\\.|[^"\\\n])*)"|'((?:\\.|[^'\\\n])*)'|([A-Za-z_$][\w$-]*))\s*:\s*(?:(\{)|(["'`])((?:\\.|(?!\5)[^\\])*?)\5)|(\{)|(\})|(["'`])(?:\\.|(?!\9)[^\\])*?\9/g;

function extractLocaleCode(src, file) {
  const out = [];
  const masked = maskComments(src);
  const line = lineIndex(src);
  const info = localeInfo(file);
  const stack = [];
  for (const m of masked.matchAll(RE_CATALOG)) {
    if (m[7]) { stack.push(null); continue; }
    if (m[8]) { stack.pop(); continue; }
    if (m[9]) continue;
    const key = m[1] ?? m[2] ?? m[3];
    if (/\?\s*$/.test(masked.slice(Math.max(0, m.index - 20), m.index))) continue;
    if (m[4]) { stack.push(key); continue; }
    const path = [...stack.filter((k) => k !== null), key].join(".");
    addCatalogKey(path, file);
    const value = decodeJs(m[6]);
    const text = clean(value);
    if (!looksLikeText(text)) continue;
    out.push({ file, line: line(m.index), text, key: path, group: info.group, edge: /^[ \t](?![ \t*•\-\d])|[^ \t][ \t]$/.test(value), context: isButtonKey(path) ? "button" : null, kind: "locale" });
  }
  return out;
}

function extractCode(src, file) {
  const out = [];
  const masked = maskComments(src);
  const line = lineIndex(src);
  const regions = classRegions(masked);
  const inClasses = (offset) => regions.some(([a, b]) => offset >= a && offset <= b);
  const push = (offset, raw, kind, context = null, key = undefined) => {
    const text = clean(raw);
    if (!looksLikeText(text) || CODE_HINT.test(text) || looksLikeClasses(text)) return;
    out.push({ file, line: line(offset), text, context, kind, key });
  };

  for (const m of masked.matchAll(RE_JSX_TEXT)) {
    const gt = m.index;
    const after = masked[gt + m[0].length] ?? "";
    if (!/[A-Za-z/>]/.test(after)) continue;
    const tag = tagBefore(masked, gt);
    if (!tag || tag.name.match(/^(style|script)$/i)) continue;
    let body = m[1];
    let outside = body.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, " ");
    while (/\{[^{}]*\}/.test(outside)) outside = outside.replace(/\{[^{}]*\}/g, "");
    if (/[=;{}]|=>|&&|\|\||\breturn\b|^\s*[)\]:]|[([]\s*$|\?\s*\(|\)\s*[:?]/.test(outside)) continue;
    while (/\{[^{}]*\}/.test(body)) body = body.replace(/\{[^{}]*\}/g, "\u0001");
    body = body.replace(/\u0001/g, "{…}");
    if (!/\p{L}/u.test(body.replace(/\{…\}/g, ""))) continue;
    const context = !tag.closing && /button$/i.test(tag.name) ? "button" : null;
    push(gt + 1 + (m[1].length - m[1].trimStart().length), decodeEntities(body), "jsx", context);
  }
  for (const m of masked.matchAll(RE_ATTR)) {
    const raw = m[2] ?? m[3];
    const text = raw !== undefined ? decodeEntities(raw) : decodeJs(m[5]);
    const context = /^(confirm|cancel|ok)/i.test(m[1]) ? "button" : /^(title|tooltip\w*|data-(tooltip|tip|title))$/i.test(m[1]) ? "tooltip" : null;
    push(m.index, text, "attr", context);
  }
  // Tooltip components take their text as `content` or `text`: <Tooltip content="Copier le lien">.
  for (const m of masked.matchAll(RE_TOOLTIP)) {
    push(m.index, m[1] ?? m[2] ?? decodeJs(m[4]), "attr", "tooltip");
  }
  for (const m of masked.matchAll(RE_JSX_EXPR)) {
    const before = masked.slice(Math.max(0, m.index - 2), m.index);
    if (/=\s*$/.test(before)) continue;
    const text = decodeJs(m[2]);
    if (/\s/.test(text.trim()) || /^\p{Lu}/u.test(text.trim())) push(m.index, text, "jsx");
  }
  if (extname(file) !== ".html" && extname(file) !== ".htm") {
    for (const m of masked.matchAll(RE_PROP)) {
      const text = decodeJs(m[3]);
      if (/\s/.test(text.trim()) || /^\p{Lu}/u.test(text.trim())) push(m.index, text, "prop");
    }
    for (const m of masked.matchAll(RE_ANY_PROP)) {
      const key = m[1] ?? m[2] ?? m[3];
      if (NOT_TEXT_KEY.test(key)) continue;
      const start = m.index + (m[0].length - m[0].trimStart().length);
      // `cond ? "a" : "b"` is a ternary, not a key; RE_TERNARY takes both branches.
      if (/\?\s*$/.test(masked.slice(Math.max(0, start - 20), start))) continue;
      const text = decodeJs(m[5]);
      if (!/^\p{Lu}/u.test(text) || !/\p{L}[\s\p{P}\p{S}]*\s[\s\p{P}\p{S}]*\p{L}/u.test(text)) continue;
      push(start, text, "prop", isButtonKey(key) ? "button" : null, key);
    }
    for (const m of masked.matchAll(RE_TERNARY)) {
      if (inClasses(m.index)) continue;
      for (const raw of [m[2], m[4]]) if (sentenceLike(raw)) push(m.index, decodeJs(raw), "prop");
    }
    for (const m of masked.matchAll(RE_CALL)) if (sentenceLike(m[3])) push(m.index, decodeJs(m[3]), "call");
    for (const m of masked.matchAll(RE_ASSIGN)) if (sentenceLike(m[2])) push(m.index, decodeJs(m[2]), "call");
    for (const m of masked.matchAll(RE_SETATTR)) if (sentenceLike(m[2])) push(m.index, decodeJs(m[2]), "attr");
    // `t("key", "Default")` is the fallback of a translated string, not text left in code.
    for (const m of masked.matchAll(RE_T_DEFAULT)) push(m.index, decodeJs(m[3]), "default");
  }
  const seen = new Set();
  return out.filter((s) => {
    const key = `${s.line}\u0000${s.text}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// Every key of every catalog, whatever its value, to check the keys the code asks for.
const CATALOG_KEYS = new Set();
const RE_KEY_CALL = /(?<![\w$])(?:i18n\.|i18next\.|\$)?t\(\s*(["'])([^"'\n]{1,160})\1|\bi18nKey=(["'])([^"'\n]{1,160})\3|\bgetMessage\(\s*(["'])([^"'\n]{1,160})\5/g;

const RE_KEY_TERNARY = /(?<![\w$])(?:i18n\.|i18next\.|\$)?t\(\s*[^()"'`\n]{1,80}\?\s*(["'])([^"'\n$]{1,160})\1\s*:\s*(["'])([^"'\n$]{1,160})\3/g;
// The same keys behind the name of their file (`app.json` holds `files`: `app.files`), right only
// where the app merges each file under its name.
const FILE_KEYS = new Set();
const addCatalogKey = (key, file) => {
  CATALOG_KEYS.add(key);
  FILE_KEYS.add(`${basename(file, extname(file))}.${key}`);
};
const keyPrefixes = new Map();
function hasKey(keys, key) {
  if (!keyPrefixes.has(keys)) {
    const prefixes = new Set();
    for (const k of keys) {
      const parts = k.split(".");
      for (let i = 1; i < parts.length; i++) prefixes.add(parts.slice(0, i).join("."));
    }
    keyPrefixes.set(keys, prefixes);
  }
  const prefixes = keyPrefixes.get(keys);
  const bare = key.replace(/^[\w-]+:(?=[^\s])/, "");
  for (const k of [key, bare]) {
    if (keys.has(k) || prefixes.has(k)) return true;
    for (const suffix of ["_one", "_other", "_zero", "_plural", "_many"]) if (keys.has(k + suffix)) return true;
  }
  return false;
}

// The fields of a browser extension manifest that a user reads when they are not `__MSG_` keys.
const MANIFEST_TEXT = /^(name|short_name|description|(action|browser_action|page_action)\.default_title|commands\.[^.]+\.description)$/;

function extractJson(src, file) {
  const out = [];
  const chromeMessages = basename(file) === "messages.json";
  const manifest = basename(file) === "manifest.json";
  const group = localeInfo(file)?.group ?? null;
  const stack = [];
  let line = 1;
  const unquote = (raw) => {
    try {
      return JSON.parse(`"${raw}"`);
    } catch {
      return null;
    }
  };
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (c === "\n") { line++; continue; }
    if (c === "{" || c === "[") { stack.push({ key: null, index: 0, array: c === "[" }); continue; }
    if (c === "}" || c === "]") { stack.pop(); continue; }
    if (c === ",") { if (stack.at(-1)?.array) stack.at(-1).index++; continue; }
    if (c !== '"') continue;
    const startLine = line;
    let j = i + 1;
    while (j < src.length && src[j] !== '"') {
      if (src[j] === "\\") j++;
      else if (src[j] === "\n") line++;
      j++;
    }
    const raw = src.slice(i + 1, j);
    i = j;
    let k = j + 1;
    while (k < src.length && /\s/.test(src[k])) k++;
    if (src[k] === ":") {
      if (stack.length) stack.at(-1).key = unquote(raw) ?? raw;
      continue;
    }
    const path = stack.map((f) => (f.array ? String(f.index) : f.key)).filter((p) => p !== null);
    // Chrome's `_locales/*/messages.json`: the text is `<key>.message`; "description" is a note
    // for translators and "placeholders" holds `$1` references.
    if (chromeMessages && (path.at(-1) !== "message" || path.length !== 2)) continue;
    const key = chromeMessages ? path[0] : path.join(".");
    if (manifest && !MANIFEST_TEXT.test(key)) continue;
    let text = unquote(raw);
    if (text === null) continue;
    if (group) addCatalogKey(key, file);
    const edge = Boolean(group) && /^[ \t](?![ \t*•\-\d])|[^ \t][ \t]$/.test(text);
    text = clean(text);
    if (looksLikeText(text)) {
      out.push({ file, line: startLine, text, key, group, edge, context: isButtonKey(key) ? "button" : null, kind: "json" });
    }
  }
  return out;
}

// Markdown: code fences are skipped, except the ones tagged as text, where store listings and
// release notes often sit. Inline code keeps its words, quoted, because it names a control.
function extractText(src, file) {
  const out = [];
  let fence = false;
  let prose = false;
  src.split("\n").forEach((raw, i) => {
    const open = /^\s*```\s*([\w-]*)/.exec(raw);
    if (open) {
      if (fence) fence = false;
      else { fence = true; prose = /^(text|txt|plain|plaintext|markdown|md)$/i.test(open[1]); }
      return;
    }
    if (fence && !prose) return;
    const text = clean(
      raw.replace(/^\s{0,3}(#{1,6}\s+|[-*+]\s+|\d+\.\s+|>\s?)/, "")
        .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
        .replace(/`([^`]*)`/g, "“$1”")
        .replace(/(?<![\w*])(\*\*|__|\*|_)(\S[^*_]*?)\1(?![\w*])/g, "$2"),
    );
    if (looksLikeText(text)) out.push({ file, line: i + 1, text, context: null, kind: "text" });
  });
  return out;
}

// ---------------------------------------------------------------- copy: Kotlin and Android

// Kotlin string literals, with `${…}` templates (which may hold strings) and `"""raw"""` strings.
// `'"'` is a char, not the start of a string.
function ktLiteralEnd(src, i) {
  if (src.startsWith('"""', i)) {
    const end = src.indexOf('"""', i + 3);
    let e = end < 0 ? src.length : end + 3;
    while (src[e] === '"') e++;
    return { end: e, raw: src.slice(i + 3, e - 3), triple: true };
  }
  let j = i + 1;
  while (j < src.length && src[j] !== '"' && src[j] !== "\n") {
    if (src[j] === "\\") { j += 2; continue; }
    if (src[j] === "$" && src[j + 1] === "{") {
      let depth = 0;
      for (; j < src.length; j++) {
        if (src[j] === '"') { j = ktLiteralEnd(src, j).end - 1; continue; }
        if (src[j] === "{") depth++;
        else if (src[j] === "}" && --depth === 0) break;
      }
      j++;
      continue;
    }
    j++;
  }
  return { end: j + 1, raw: src.slice(i + 1, j), triple: false };
}

// What the user reads: escapes decoded, `$n` and `${n}` as `{n}` so placeholders compare across
// languages, any other expression as `{…}`.
function ktText(raw, triple) {
  let out = "";
  for (let i = 0; i < raw.length; i++) {
    const c = raw[i];
    if (c === "\\" && !triple) {
      const n = raw[i + 1];
      if (n === "u" && /^[0-9a-fA-F]{4}$/.test(raw.slice(i + 2, i + 6))) { out += String.fromCharCode(parseInt(raw.slice(i + 2, i + 6), 16)); i += 5; }
      else { out += { n: "\n", t: "\t", r: "", b: "" }[n] ?? n ?? ""; i++; }
      continue;
    }
    if (c === "$" && raw[i + 1] === "{") {
      let depth = 0, j = i + 1;
      for (; j < raw.length; j++) {
        if (raw[j] === "{") depth++;
        else if (raw[j] === "}" && --depth === 0) break;
      }
      const expr = raw.slice(i + 2, j).trim();
      out += `{${/^[\w.]+$/.test(expr) ? expr : "…"}}`;
      i = j;
      continue;
    }
    if (c === "$" && /[A-Za-z_]/.test(raw[i + 1] ?? "")) {
      const name = /^[A-Za-z_]\w*/.exec(raw.slice(i + 1))[0];
      out += `{${name}}`;
      i += name.length;
      continue;
    }
    out += c;
  }
  return out;
}

// Literals, braces and `Lang.Xx ->` branches of a Kotlin file, in order, with the brace depth.
function ktTokens(masked) {
  const out = [];
  let depth = 0;
  for (let i = 0; i < masked.length; i++) {
    const c = masked[i];
    if (c === "'" && /^'(?:\\u[0-9a-fA-F]{4}|\\.|[^'\\\n])'/.test(masked.slice(i, i + 8))) {
      i = masked.indexOf("'", i + 1 + (masked[i + 1] === "\\" ? 1 : 0));
      continue;
    }
    if (c === '"') {
      const lit = ktLiteralEnd(masked, i);
      out.push({ t: "str", start: i, end: lit.end, raw: lit.raw, triple: lit.triple, depth });
      i = lit.end - 1;
      continue;
    }
    if (c === "{") { out.push({ t: "open", start: i, depth }); depth++; continue; }
    if (c === "}") { depth--; out.push({ t: "close", start: i, depth }); continue; }
    if (c === "L" && masked.startsWith("Lang.", i) && !/[\w.]/.test(masked[i - 1] ?? "")) {
      const m = /^Lang\.([A-Z][a-z])\s*->/.exec(masked.slice(i, i + 20));
      if (m) out.push({ t: "lang", start: i, lang: m[1].toLowerCase(), depth });
    }
  }
  return out;
}

const KT_MEMBER = /^[ \t]*(?:(?:override|open|internal|private|public|protected|final|abstract|inline|const|lateinit)\s+)*(?:val|var|fun)\s+(?:<[^>\n]*>\s*)?(?:[\w.]+\.)?([A-Za-z_]\w*)/gm;
const KT_BRANCH = /(?:^|[\s({,;])((?:"[^"\n]*"|[A-Za-z_][\w.]*)(?:\s*,\s*(?:"[^"\n]*"|[A-Za-z_][\w.]*))*)\s*->\s*$/;
// Composable calls and arguments that show their text, and calls whose strings are never text.
const KT_TEXT_ARG = /\b(?:text|title|subtitle|label|contentDescription|description|placeholder|hint|message|caption|value|action|actionLabel|onClickLabel|header|heading|note|summary|body)\s*=\s*$/;
const KT_NOT_TEXT_CALL = new Set(["Regex", "Exception", "IllegalStateException", "IllegalArgumentException", "Error", "Throwable", "RuntimeException", "File", "Uri", "Color", "Locale", "Intent", "ComponentName", "Log", "Pair", "Triple", "TODO", "Font", "FontFamily"]);

// A parameter named for a language holds text in that language: `fr`, `en`, `he`, `frName`,
// `enGist`. Not `lang`, `french` or `frame`: two letters, then the end or a capital.
const KT_LANG_PARAM = /^([a-z]{2})(?=[A-Z_]|$)/;

// Data written as calls to a helper whose parameters are named for languages:
// `fun show(key: String, fr: String, en: String)`, `fun tr(lang: Lang, fr: String, en: String,
// he: String)`, `fun e(prefix, frName, frGist, enName, enGist, he)`. Each call is one entry,
// keyed by the helper, its call site and the parameter without its language (`e:12.Name`), so the
// languages of one call compare with each other. Maps named for a language (`val frenchSections =
// mapOf("Amidah" to "Amida")`) give that language's text, keyed by the left side.
const LANG_WORDS = { french: "fr", english: "en", hebrew: "he", spanish: "es", german: "de", arabic: "ar", russian: "ru", italian: "it" };
function extractKotlinCalls(masked, file, line, tokens) {
  const out = [];
  const helpers = new Map();
  for (const m of masked.matchAll(/\b(?:fun|class)\s+(?:<[^>\n]*>\s*)?([A-Za-z_]\w*)\s*\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g)) {
    const params = m[2].split(",").map((p) => p.trim().split(/\s*:\s*/)[0].replace(/^(?:(?:private|internal|public|override|vararg|val|var)\s+)+/, "")).filter(Boolean);
    const langs = params.map((p) => {
      const l = KT_LANG_PARAM.exec(p)?.[1];
      return l && isLangCode(l) && p !== "lang" ? { lang: l, suffix: p.slice(2).replace(/^_/, "") } : null;
    });
    if (new Set(langs.filter(Boolean).map((x) => x.lang)).size >= 2) helpers.set(m[1], { params, langs, at: m.index });
  }
  const strAt = new Map(tokens.filter((t) => t.t === "str").map((t) => [t.start, t]));
  // The arguments of a call: top-level commas, strings and nested calls skipped as a whole.
  const args = (from) => {
    const list = [];
    let depth = 0, start = from + 1;
    for (let i = from; i < masked.length; i++) {
      const c = masked[i];
      if (c === '"') { i = (strAt.get(i)?.end ?? i + 1) - 1; continue; }
      if (c === "(" || c === "[" || c === "{") depth++;
      else if (c === ")" || c === "]" || c === "}") {
        if (--depth === 0) { list.push([start, i]); return list; }
      } else if (c === "," && depth === 1) { list.push([start, i]); start = i + 1; }
    }
    return list;
  };
  for (const [name, h] of helpers) {
    for (const m of masked.matchAll(new RegExp(`(?<![\\w.])${name}\\s*\\(`, "g"))) {
      if (m.index === masked.indexOf(name, h.at)) continue;
      const callLine = line(m.index);
      args(m.index + m[0].length - 1).forEach(([a, b], i) => {
        let slot = i;
        const piece = masked.slice(a, b);
        const named = /^\s*([A-Za-z_]\w*)\s*=\s*/.exec(piece);
        if (named) slot = h.params.indexOf(named[1]);
        const lang = h.langs[slot];
        if (!lang) return;
        const lit = tokens.find((t) => t.t === "str" && t.start >= a && t.end <= b);
        if (!lit || masked.slice(a, b).trim() !== masked.slice(lit.start, lit.end).trim() && !named) return;
        lit.used = true;
        const value = ktText(lit.raw, lit.triple);
        const text = clean(value);
        if (!looksLikeText(text)) return;
        const key = `${name}:${callLine}${lang.suffix ? `.${lang.suffix}` : ""}`;
        out.push({ file, line: line(lit.start), text, key, group: `${file}::${name}`, catalogId: `${file}::${name}:${lang.lang}`, catalogLabel: `${name}() ${lang.lang}`, presetLang: lang.lang, part: lang.suffix, member: name, written: true, edge: /^[ \t](?![ \t*•\-\d])|[^ \t][ \t]$/.test(value), context: null, kind: "kt" });
      });
    }
  }
  for (const m of masked.matchAll(/\bval\s+(([a-z]+)\w*)\s*(?::[^=\n]*)?=\s*(?:mutable)?mapOf\s*\(/g)) {
    const lang = LANG_WORDS[m[2]];
    if (!lang) continue;
    for (const [a, b] of args(m.index + m[0].length - 1)) {
      const pair = /^\s*"((?:\\.|[^"\\])*)"\s+to\s+"/.exec(masked.slice(a, b));
      if (!pair) continue;
      const lit = tokens.filter((t) => t.t === "str" && t.start >= a && t.end <= b).at(-1);
      if (!lit) continue;
      lit.used = true;
      for (const t of tokens) if (t.t === "str" && t.start >= a && t.end <= b) t.used = true;
      const value = ktText(lit.raw, lit.triple);
      const text = clean(value);
      if (!looksLikeText(text)) continue;
      out.push({ file, line: line(lit.start), text, key: `${m[1]}.${pair[1]}`, member: m[1], written: true, presetLang: lang, context: null, kind: "kt" });
    }
  }
  return out;
}

// String classes (`open class SettingsStrings`, `object SettingsStringsEn : SettingsStrings()`):
// each one is a catalog in its own language, keyed `SettingsStrings.reset`. A `when` branch or a
// map key names the entry inside a member (`riteName.Sefard`); otherwise the order does (`#2`).
function extractKotlin(src, file, source, kotlinPairs) {
  const all = extractKotlinStrings(src, file, source, kotlinPairs);
  if (/\bscan:\s*content\b/.test(src)) for (const s of all) s.content = true;
  return all;
}

function extractKotlinStrings(src, file, source, kotlinPairs) {
  const out = [];
  const masked = maskComments(src);
  const line = lineIndex(src);
  const tokens = ktTokens(masked);
  const classes = [];
  for (const m of masked.matchAll(/\b(?:class|object)\s+([A-Z]\w*Strings\w*)\b/g)) {
    const open = tokens.find((t) => t.t === "open" && t.start > m.index);
    if (!open || /[;}]|\b(?:class|object|fun)\b/.test(masked.slice(m.index + m[0].length, open.start).replace(/\([^)]*\)/g, ""))) continue;
    const close = tokens.find((t) => t.t === "close" && t.start > open.start && t.depth === open.depth);
    const suffix = /^(.*Strings)_?([A-Z][a-z])$/.exec(m[1]);
    const lang = suffix && isLangCode(suffix[2].toLowerCase()) ? suffix[2].toLowerCase() : null;
    classes.push({ name: m[1], base: suffix && lang ? suffix[1] : m[1], lang, from: open.start, to: close ? close.start : masked.length, depth: open.depth + 1 });
  }
  const inClass = (pos) => classes.find((c) => pos > c.from && pos < c.to);

  for (const c of classes) {
    const members = [];
    for (const m of masked.slice(c.from, c.to).matchAll(KT_MEMBER)) {
      const at = c.from + m.index;
      const tok = tokens.filter((t) => t.start < at).at(-1);
      const depth = tok ? (tok.t === "open" ? tok.depth + 1 : tok.depth) : 0;
      if (depth === c.depth) members.push({ name: m[1], at });
    }
    const lits = tokens.filter((t) => t.t === "str" && t.start > c.from && t.start < c.to);
    const items = [];
    let member = null, branch = null, prevEnd = c.from;
    for (const lit of lits) {
      const owner = members.filter((x) => x.at < lit.start).at(-1);
      if (owner !== member) { member = owner; branch = null; prevEnd = owner ? owner.at : c.from; }
      if (!member) continue;
      const gap = masked.slice(prevEnd, lit.start);
      const b = KT_BRANCH.exec(gap);
      if (b) branch = b[1].split(",")[0].trim().replace(/^"|"$/g, "").split(".").at(-1);
      prevEnd = lit.end;
      // `leaf.contains("Modeh Ani")`, `Regex("…")`: a value the code tests, not text.
      if (/(?:\.\w+|\bRegex)\(\s*$/.test(masked.slice(Math.max(0, lit.start - 40), lit.start))) continue;
      const pairLeft = /^\s+to\s+"/.test(masked.slice(lit.end, lit.end + 8));
      items.push({ lit, member: member.name, branch, pairLeft, text: ktText(lit.raw, lit.triple) });
    }
    const lang = c.lang ?? null;
    for (const it of items) if (it.pairLeft) {
      const k = `${file}::${c.base}.${it.member}`;
      if (!kotlinPairs.has(k)) kotlinPairs.set(k, new Map());
      const byText = kotlinPairs.get(k);
      if (!byText.has(it.text)) byText.set(it.text, new Set());
      byText.get(it.text).add(c.name);
    }
    c.items = items;
    c.lang = lang;
  }

  // Map keys first, then one slot per member or `when` branch. The strings of a slot (`if (n == 1)
  // "1 livre" else "$n livres"`) are compared as a whole: languages split plurals differently.
  for (const c of classes) {
    const languages = classes.filter((x) => x.base === c.base).length;
    let mapKey = null;
    for (const it of c.items) {
      const seen = kotlinPairs.get(`${file}::${c.base}.${it.member}`)?.get(it.text);
      // A map key is the same word in every language (`"Rashi" to "Rachi"`); a heading is not.
      if (it.pairLeft && seen && (languages > 1 ? seen.size === languages : /^[A-Za-z][\w-]*$/.test(it.text))) { mapKey = it.text; it.isKey = true; continue; }
      if (mapKey !== null) { it.slot = `${it.member}.${mapKey}`; mapKey = null; continue; }
      it.slot = `${it.member}${it.branch ? `.${it.branch}` : ""}`;
    }
  }
  for (const c of classes) {
    const strings = [];
    for (const it of c.items) {
      if (it.isKey) continue;
      const key = `${c.base}.${it.slot}`;
      const text = clean(it.text);
      if (!looksLikeText(text)) continue;
      strings.push({ file, line: line(it.lit.start), text, key, member: it.member, group: `${file}::${c.base}`, catalogId: `${file}::${c.name}`, catalogLabel: c.name, presetLang: c.lang, edge: /^[ \t](?![ \t*•\-\d])|[^ \t][ \t]$/.test(it.text), context: isButtonKey(it.member) ? "button" : null, kind: "kt" });
    }
    // The class without a language suffix is the source: --source, else what its text looks like.
    if (!c.lang) {
      const guess = source ?? guessLang(strings.map((s) => s.text).join(" "));
      for (const s of strings) s.presetLang = guess;
    }
    for (const s of strings) addCatalogKey(s.key, file);
    out.push(...strings);
  }

  out.push(...extractKotlinCalls(masked, file, line, tokens));

  // Outside the string classes: text in a `Lang.Fr ->` branch, and text given to a composable.
  const stack = [];
  let pending = null;
  for (const t of tokens) {
    if (t.t === "lang") { pending = t.lang; continue; }
    if (t.t === "open") { stack.push(pending ?? stack.at(-1) ?? null); pending = null; continue; }
    if (t.t === "close") { stack.pop(); continue; }
    if (t.used || inClass(t.start)) { pending = null; continue; }
    const lang = pending ?? stack.at(-1) ?? null;
    pending = null;
    const raw = ktText(t.raw, t.triple);
    const text = clean(raw);
    if (!looksLikeText(text) || CODE_HINT.test(text) || !/\p{L}{2,}/u.test(text.replace(/\{[^{}]*\}/g, ""))) continue;
    const before = masked.slice(Math.max(0, t.start - 60), t.start);
    const call = /\b([A-Z]\w*)\(\s*$/.exec(before);
    // `label = "…"` of an animation names it for the inspector: nobody reads it.
    if (/\blabel\s*=\s*$/.test(before) && /\b(?:animate\w*|AnimatedContent|AnimatedVisibility|Crossfade|\w*[Tt]ransition)\s*\((?:[^()]|\([^()]*\))*$/.test(masked.slice(Math.max(0, t.start - 600), t.start))) continue;
    if (lang) {
      out.push({ file, line: line(t.start), text, presetLang: lang, context: null, kind: "kt" });
    } else if ((KT_TEXT_ARG.test(before) || (call && !KT_NOT_TEXT_CALL.has(call[1]) && !/(?:Exception|Error)$/.test(call[1]))) && sentenceLike(text) && !/^[\w.]+$/.test(text)) {
      out.push({ file, line: line(t.start), text, context: /Button$/.test(call?.[1] ?? "") ? "button" : null, kind: "kt-ui" });
    }
  }
  return out;
}

// Android and Compose Multiplatform resources: `values/strings.xml`, `values-fr/strings.xml`.
// `values` is the source language (--source, else its text decides).
function androidLang(file) {
  const dir = basename(dirname(file));
  const m = /^values(?:-b\+([a-z]{2})|-([a-z]{2}))?(?:[-+].*)?$/.exec(dir);
  if (!m) return undefined;
  const lang = m[1] ?? m[2] ?? null;
  return lang && !isLangCode(lang) ? undefined : lang;
}
const isAndroidStrings = (file) => extname(file).toLowerCase() === ".xml" && androidLang(file) !== undefined && /string|plural|array/i.test(basename(file));

function extractAndroidXml(src, file, source) {
  const out = [];
  const line = lineIndex(src);
  const lang = androidLang(file);
  const group = join(dirname(dirname(file)), "values*", basename(file)).split("\\").join("/");
  const decode = (s) => decodeEntities(s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/<[^>]+>/g, ""))
    .replace(/\\u([0-9a-fA-F]{4})/g, (m, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/\\(.)/g, (m, e) => ({ n: "\n", t: "\t" }[e] ?? e))
    .replace(/^"([\s\S]*)"$/, "$1");
  const push = (offset, key, raw) => {
    if (/translatable\s*=\s*"false"/.test(src.slice(src.lastIndexOf("<", offset), offset))) return;
    addCatalogKey(key, file);
    const value = decode(raw);
    const text = clean(value);
    if (!looksLikeText(text)) return;
    out.push({ file, line: line(offset), text, key, group, presetLang: lang, edge: /^[ \t](?![ \t*•\-\d])|[^ \t][ \t]$/.test(value), context: isButtonKey(key) ? "button" : null, kind: "xml" });
  };
  const masked = src.replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, " "));
  for (const m of masked.matchAll(/<string\b[^>]*\bname\s*=\s*"([^"]+)"[^>]*>([\s\S]*?)<\/string>/g)) push(m.index, m[1], m[2]);
  for (const m of masked.matchAll(/<(plurals|string-array)\b[^>]*\bname\s*=\s*"([^"]+)"[^>]*>([\s\S]*?)<\/\1>/g)) {
    let i = 0;
    for (const item of m[3].matchAll(/<item\b([^>]*)>([\s\S]*?)<\/item>/g)) {
      const q = /quantity\s*=\s*"(\w+)"/.exec(item[1]);
      push(m.index + m[0].indexOf(item[0]), `${m[2]}.${q ? q[1] : i}`, item[2]);
      i++;
    }
  }
  if (lang === null) {
    const guess = source ?? guessLang(out.map((s) => s.text).join(" "));
    for (const s of out) s.presetLang = guess;
  }
  return out;
}

// ---------------------------------------------------------------- copy: language

const FR_WORDS = new Set(("le la les de des une un du au aux et est pour avec sur dans par vous votre vos tu ton ta tes pas plus ce cette ces qui que ne en il elle nous sont être avoir aucun aucune ici nom " +
  "fichier fichiers dossier dossiers impossible ajouter ajoute ajoutez supprimer enregistrer annuler exporter importer ouvrir fermer réglages paramètres " +
  "chargement erreur nouveau nouvelle modifier afficher masquer rechercher filtrer trier connexion compte réessayer terminé suivant retour créer " +
  "télécharger partager copier coller aide propos bienvenue glisse glissez sélection projet projets cours état états " +
  "rushs vidéo vidéos lecture durée scène prise statut aperçu réglage enregistrement").split(" "));
const EN_WORDS = new Set(("the a an and is are for with on in at by you your to of this that it be not no all any can will from here has have now new more yet " +
  "file files folder folders unable add delete save cancel export import open close settings selected select clip clips loading error edit view show hide " +
  "search filter sort sign log account feature workflow try again retry done next back create update upload download share copy paste undo redo help " +
  "about welcome start drop").split(" "));

const ES_WORDS = new Set(("el los las una unos para con por del está están que archivo archivos carpeta guardar eliminar borrar cancelar abrir " +
  "cerrar buscar ajustes configuración cargando inténtalo inténtelo nuevo nueva ningún ninguna aquí después vuelve " +
  "quieres puedes hacer también más este esta estos cuando sin hay todo todos hasta desde pero muy ahora").split(" "));
const DE_WORDS = new Set(("der die das und ist nicht mit für sie du ein eine einen dem den des auf wird werden kein keine datei dateien ordner " +
  "speichern löschen abbrechen öffnen schließen suchen einstellungen laden fehler neu hier bitte").split(" "));

// Script first, then word lists for the Latin-script languages this skill has lexicons for.
function guessLang(text) {
  if (/[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(text)) return "ja";
  if (/\p{Script=Hangul}/u.test(text)) return "ko";
  if (/\p{Script=Han}/u.test(text)) return "zh";
  if (/\p{Script=Cyrillic}/u.test(text)) return /[іїєґ]/i.test(text) ? "uk" : "ru";
  if (/\p{Script=Arabic}/u.test(text)) return "ar";
  if (/\p{Script=Hebrew}/u.test(text)) return "he";
  if (/\p{Script=Thai}/u.test(text)) return "th";
  const words = text.replace(/`[^`]*`|“[^”]*”/g, " ").toLowerCase().split(/[^\p{L}']+/u).filter(Boolean);
  const score = {
    fr: (text.match(/[àâçéèêëîïôûùÿœæ]/gi) || []).length,
    en: 0,
    // ¿ ¡ ñ are Spanish only and weigh more.
    es: (text.match(/[áíóú]/gi) || []).length + 3 * (text.match(/[ñ¿¡]/gi) || []).length,
    de: (text.match(/[äöüß]/gi) || []).length,
  };
  for (const w of words) {
    if (FR_WORDS.has(w) || /^(l|d|n|j|qu|s)['’]/.test(w)) score.fr++;
    else if (w.length > 3 && /(ez|ée|ées|eux|euse|ière)$/.test(w)) score.fr++;
    if (EN_WORDS.has(w) || /['’](s|t|re|ll|ve)$/.test(w)) score.en++;
    else if (w.length > 4 && /(ly|ed|ing)$/.test(w)) score.en++;
    if (ES_WORDS.has(w)) score.es++;
    if (DE_WORDS.has(w)) score.de++;
  }
  const [first, second] = Object.entries(score).sort((a, b) => b[1] - a[1]);
  if (first[1] > 0 && first[1] > second[1]) return first[0];
  // "du" is French and German: a tie between the two goes to French unless German letters show.
  const tied = Object.entries(score).filter(([, v]) => v === first[1] && v > 0).map(([k]) => k);
  if (tied.length === 2 && tied.includes("fr") && tied.includes("de") && !/[äöüß]/i.test(text)) return "fr";
  return null;
}

// One or two Latin words with no accent ("Upload", "Onglet Export") are too short to trust.
const weakGuess = (text) =>
  text.split(/\s+/).filter(Boolean).length <= 2 && !/[^\p{Script=Latin}\P{L}]/u.test(text) && !/[À-ÿœæñ¿¡]/iu.test(text);

// The locale folder wins, then --lang, then the text itself. A string with no clue, or too short
// to tell, takes its file's main language, then the project's, then its own guess.
function assignLanguages(strings, forced) {
  const perFile = new Map();
  const total = {};
  const bump = (m, k) => { m[k] = (m[k] || 0) + 1; };
  const top = (m) => {
    const [first, second] = Object.entries(m).sort((a, b) => b[1] - a[1]);
    return first && (!second || first[1] > second[1]) ? first[0] : null;
  };
  for (const s of strings) {
    const guess = guessLang(s.text);
    s.lang = s.presetLang ?? localeLang(s.file) ?? (forced !== "auto" ? forced : weakGuess(s.text) ? null : guess);
    delete s.presetLang;
    s.guess = guess;
    if (!perFile.has(s.file)) perFile.set(s.file, {});
    if (s.lang) { bump(perFile.get(s.file), s.lang); bump(total, s.lang); }
  }
  const global = top(total);
  for (const s of strings) {
    if (!s.lang) s.lang = top(perFile.get(s.file)) ?? global ?? s.guess;
    delete s.guess;
  }
}

// ---------------------------------------------------------------- copy: rules

// Languages written without spaces between words: a pattern matches anywhere in the string.
const NO_WORD_BOUNDARY = new Set(["ja", "zh", "ko", "th"]);

function loadLexicon(lang) {
  const file = join(SKILL_DIR, "references", `words-${lang}.md`);
  if (!existsSync(file)) return null;
  const rules = [];
  let inLexicon = false;
  for (const row of readFileSync(file, "utf8").split(/\r?\n/)) {
    if (/^## /.test(row)) inLexicon = /^## Lexicon/i.test(row);
    if (!inLexicon || !row.startsWith("|")) continue;
    const cells = row.split("|").slice(1, -1).map((c) => c.trim());
    if (cells.length !== 3 || !/^(block|check)$/.test(cells[2])) continue;
    for (const [, pattern] of cells[0].matchAll(/`([^`]+)`/g)) {
      const body = pattern
        .replace(/\*$/, "\u0000")
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
        .replace(/['’]/g, "['’]")
        .replace(/\s+/g, "[\\s\\u00A0\\u202F]+")
        .replace("\u0000", "[\\p{L}\\p{M}]*");
      const re = NO_WORD_BOUNDARY.has(lang) ? new RegExp(body, "iu") : new RegExp(`(?<![\\p{L}\\p{N}_])${body}(?![\\p{L}\\p{N}_])`, "iu");
      rules.push({ pattern, hint: cells[1], level: cells[2], re });
    }
  }
  return rules;
}

// Wrong on any control; the rest are only vague when they sit on a button.
const VAGUE_ANY = new Set(["submit", "soumettre", "click here", "cliquez ici", "clique ici"]);
const VAGUE_BUTTON = new Set(["ok", "okay", "yes", "no", "oui", "non", "continue", "continuer", "confirm", "confirmer", "valider", "learn more", "en savoir plus", "go"]);
const PERSONA = /(?<![\p{L}])(john doe|jane doe|john smith|jean dupont|marie dupont|acme(?: corp| inc)?|lorem ipsum|dolor sit amet|your company|votre entreprise|user@example\.com)(?![\p{L}])/iu;
const PEOPLE = "users|customers|teams|companies|developers|creators|downloads|clients|utilisateurs|utilisatrices|équipes|entreprises|créateurs|créatrices|téléchargements|développeurs";
const INVENTED = [
  new RegExp(`\\d{1,3}(?:[,.\\s\\u00A0\\u202F]\\d{3})+\\s*\\+?\\s*(?:${PEOPLE})`, "iu"),
  new RegExp(`\\d+(?:[.,]\\d+)?\\s?[kKM]\\s*\\+\\s*(?:${PEOPLE})`, "u"),
  /99[.,]9+\s?%/u,
  /(?<![\d.,])(?:4[.,][5-9]|5[.,]0)\s*\/\s*5(?![\d])/u,
  /(?<![\p{L}])(trusted by|thousands of|des milliers d['’]|approuvé par)(?![\p{L}])/iu,
];
const EMOJI = /\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F/u;
const FR_CAPS = /(?<![\p{L}])(Etat|Etats|Ecran|Ecrans|Echec|Echecs|Element|Elements|Etape|Etapes|Evenement|Evenements|Edition|Editer|Etiquette|Etiquettes|Etes|Etre|Ete|Egalement|Economiser|Ecrire|Epingler|Eteindre|Evaluer|Eviter|Ecouter|Echanger|Equipe|Equipes|Energie|Evolution|Electronique)(?![\p{L}])|(?<![\p{L}])A (?=propos|partir|venir|jour|bientôt|la |l['’]|votre|vos|ton |ta |tes )/u;
// "ton" is also the noun (le ton, par ton): it counts only before a word, and not after an article.
const TU = /(?<![\p{L}-])(tu|toi|(?<!(?<![\p{L}])(?:le|un|du|au|même|bon|ce)[\s\u00A0])ton(?![\s\u00A0]*(?:$|[.,;:!?»)]))|ta|tes|te|t['’](?=\p{L}))(?![\p{L}])/giu;

const VOUS = /(?<![\p{L}-])(vous|votre|vos)(?![\p{L}])/giu;
// Imperatives carry the address without a pronoun: "Réessayez", "Enregistrez-les", "Connecte-toi".
const TU_VERB = /(?:^|[.!?…:;]\s+|[—–]\s*)(ajoute|choisis|clique|connecte|crée|essaie|réessaie|glisse|importe|exporte|ouvre|renomme|saisis|sélectionne|supprime|vérifie|configure|donne|utilise|appuie|lance|relance|patiente|attends|reviens|recommence|enregistre|redémarre|installe|mets|fais)(?![\p{L}])|\p{L}-toi(?![\p{L}])/giu;
const VOUS_VERB = /(?:^|[.!?…:;]\s+|[—–]\s*)(?!assez|rendez)(\p{L}{3,}ez|faites|dites)(?=$|[^\p{L}-]|-(?:les?|la|lui|leur|moi|nous|en|y)(?![\p{L}]))|(?<!rendez)-vous(?![\p{L}])/giu;
const count = (re, t) => (t.match(re) || []).length;
const usesTu = (t) => count(TU, t) + count(TU_VERB, t);
// "Vous êtes liés", "vous éditez à plusieurs": a plural vous is right in a tu product.
const PLURAL_VOUS = /(?<!\p{L})vous\s+(?:êtes|étiez|serez|avez été)\s+(?:tous|toutes|\p{L}+(?:és|ées|s))(?!\p{L})|(?<!\p{L})(?:à plusieurs|ensemble)(?!\p{L})|(?<!\p{L})vous\s+(?:tous|toutes|deux|trois)(?!\p{L})/iu;

const usesVous = (t) => (PLURAL_VOUS.test(t) ? 0 : count(VOUS, t)) + count(VOUS_VERB, t);

// Formal and informal "you" in other languages, counted from pronouns only: a tally, and a
// `check` on the strings that use the rarer form.
const pron = (words, flags = "giu") => new RegExp(`(?<![\\p{L}])(?:${words})(?![\\p{L}])`, flags);
const ADDRESS = {
  de: { informal: ["du", pron("du|dich|dir|dein|deine|deinen|deinem|deiner|deines")], formal: ["Sie", /(?<=[\p{L}\p{N},)]\s)(?:Sie|Ihnen|Ihr|Ihre|Ihren|Ihrem|Ihrer|Ihres)(?![\p{L}])/gu] },
  es: { informal: ["tú", pron("tú|tu|tus|contigo")], formal: ["usted", pron("usted|ustedes")] },
  ru: { informal: ["ты", pron("ты|тебя|тебе|тобой|твой|твоя|твоё|твои|твоих|твоим|твоей")], formal: ["вы", pron("вы|вас|вам|вами|ваш|ваша|ваше|ваши|ваших|вашим|вашей")] },
  uk: { informal: ["ти", pron("ти|тебе|тобі|тобою|твій|твоя|твоє|твої|твоїх")], formal: ["ви", pron("ви|вас|вам|вами|ваш|ваша|ваше|ваші|ваших")] },
  zh: { informal: ["你", /你/g], formal: ["您", /您/g] },
};

function addressTally(strings) {
  const tally = {};
  for (const s of strings) {
    if (s.lang === "fr") {
      tally.fr ??= { forms: ["tu", "vous"], counts: [0, 0] };
      tally.fr.counts[0] += usesTu(s.text);
      tally.fr.counts[1] += usesVous(s.text);
    } else if (ADDRESS[s.lang]) {
      const a = ADDRESS[s.lang];
      tally[s.lang] ??= { forms: [a.informal[0], a.formal[0]], counts: [0, 0] };
      tally[s.lang].counts[0] += count(a.informal[1], s.text);
      tally[s.lang].counts[1] += count(a.formal[1], s.text);
    }
  }
  return tally;
}

// Title Case: every significant word capitalised. Words the project capitalises inside ordinary
// sentences ("Connect your Discord account") are names and do not count.
const SMALL = new Set(("a an the of to in on at by for and or but nor with from into as vs via per " +
  "de du des la le les et à au aux en pour sur par avec un une " +
  "el los las y del con para por al lo " +
  "il gli e di da dei delle " +
  "o os as do da dos das um uma com").split(" "));
const clip = (w) => w.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "");
const isCap = (w) => /^\p{Lu}\p{Ll}/u.test(w);
const significant = (words) => words.map(clip).filter((w) => /^\p{L}{3,}$/u.test(w) && !SMALL.has(w.toLowerCase()) && !/.\p{Lu}/u.test(w));
const CASED = /[\p{Script=Latin}\p{Script=Cyrillic}\p{Script=Greek}]/u;
const titleCaseLang = (lang) => lang && lang !== "de" && !NO_WORD_BOUNDARY.has(lang) && !["ar", "he"].includes(lang);

// Per language: `names`, words capitalised inside ordinary sentences, and `lower`, words the
// project writes in lower case somewhere. A capital on a `lower` word is a Title Case capital.
function learnWords(strings) {
  const names = new Map();
  const lower = new Map();
  const bag = (m, lang) => {
    if (!m.has(lang)) m.set(lang, new Set());
    return m.get(lang);
  };
  for (const s of strings) {
    if (!titleCaseLang(s.lang)) continue;
    const words = s.text.split(/\s+/);
    for (const w of significant(words)) if (!isCap(w)) bag(lower, s.lang).add(w.toLowerCase());
    if (!significant(words).some((w) => !isCap(w))) continue;
    words.forEach((w, i) => {
      const bare = clip(w);
      if (i === 0 || /[.!?:]$/.test(words[i - 1]) || !isCap(bare) || /.\p{Lu}/u.test(bare)) return;
      bag(names, s.lang).add(bare);
    });
  }
  return { names, lower };
}

const COMMON = { fr: FR_WORDS, en: EN_WORDS, es: ES_WORDS, de: DE_WORDS };

// "Expand All", "Paramètres Du Compte": every word after the first is capitalised, and each of
// those words is an ordinary word, not a name. Labels joined by " · " are checked one by one.
function isTitleCase(segment, lang, vocab) {
  const tokens = segment.trim().split(/\s+/);
  if (tokens.length < 2 || tokens.length > 7) return false;
  const rest = significant(tokens.slice(1));
  if (!rest.length || !rest.every(isCap)) return false;
  const ordinary = (w) => vocab.lower.get(lang)?.has(w.toLowerCase()) || COMMON[lang]?.has(w.toLowerCase());
  const name = (w) => vocab.names.get(lang)?.has(w);
  return rest.some((w) => ordinary(w) && !name(w)) && rest.every((w) => ordinary(w) || name(w));
}

// Placeholders become a letter, so "Erreur {code} : …" keeps its space before the colon; entities
// become the characters they stand for.
const FR_ENTITIES = { "&nbsp;": "\u00A0", "&#160;": "\u00A0", "&#xa0;": "\u00A0", "&nnbsp;": "\u202F", "&#8239;": "\u202F", "&#x202f;": "\u202F", "&thinsp;": "\u2009" };

function frSpacing(text) {
  const findings = [];
  const t = text
    .replace(/\{[^{}]*\}/g, "x")
    .replace(/https?:\/\/\S+/g, "x")
    .replace(/&#?\w+;/g, (e) => FR_ENTITIES[e.toLowerCase()] ?? "x");
  for (const m of t.matchAll(/[^\s\u00A0\u202F]([;!?])(?=\s|$|["»)])/gu)) {
    findings.push({ rule: "fr-nbsp", level: "check", hint: `no space before "${m[1]}": France uses a narrow non-breaking space (\\u202F); Québec usage sets none, so match the product` });
  }
  if (/[^\s\u00A0\u202F\d]:(?=\s|$)/u.test(t)) {
    findings.push({ rule: "fr-nbsp", level: "check", hint: `no space before ":": use a non-breaking space (\\u00A0)` });
  }
  for (const m of t.matchAll(/ ([;:!?])/g)) {
    findings.push({ rule: "fr-nbsp", level: "block", hint: `regular space before "${m[1]}": the line can break before it; use \\u00A0 before ":" and \\u202F before ";!?"` });
  }
  if (/« |« *$| »/.test(t)) findings.push({ rule: "fr-nbsp", level: "block", hint: "regular space inside « »: use non-breaking spaces" });
  if (/\d (?:ms|s|min|h|Go|Mo|Ko|To|Gio|Mio|o|px|€|%|°C?)(?![\p{L}\p{N}])/u.test(t)) {
    findings.push({ rule: "fr-nbsp", level: "check", hint: "regular space between a number and its unit or %: use \\u00A0 («\u00A014\u00A0min\u00A0», «\u00A050\u00A0%\u00A0»)" });
  }
  if (/\d\.\d+[\s\u00A0\u202F]?(?:Go|Mo|Ko|To|%|€|s|min|h)(?![\p{L}])/u.test(t)) {
    findings.push({ rule: "fr-decimal", level: "check", hint: "French writes the decimal with a comma («\u00A08,9\u00A0Go\u00A0»); build numbers with Intl.NumberFormat" });
  }
  return findings;
}

function checkString(s, env) {
  const { lexiconFor, address, vocab, minority } = env;
  const f = [];
  const add = (rule, level, hint) => f.push({ rule, level, hint });
  const t = s.text;
  // Punctuation rules read the prose only: no inline code, tags or placeholders.
  const prose = t.replace(/`[^`]*`|“[^”]*”(?=[\s\p{P}]|$)|<[^<>]*>|\{[^{}]*\}/gu, " ");
  const bare = t.replace(/[.!…:]+$/u, "").trim().toLowerCase();

  // Content (liturgy, a book, proper names) marked `scan: content`: its words are the text's own.
  const lexicon = s.lang && !s.content ? lexiconFor(s.lang) : null;
  if (lexicon) {
    // Overlapping rows ("cliquez ici" and "cliquez") report once, on the longer match.
    const hits = [];
    for (const r of lexicon) {
      const m = r.re.exec(t);
      if (m) hits.push({ r, at: m.index, end: m.index + m[0].length });
    }
    for (const h of hits) {
      const inside = hits.some((o) => o !== h && o.at <= h.at && o.end >= h.end && o.end - o.at > h.end - h.at);
      if (!inside) add("lexicon", h.r.level, `"${h.r.pattern}": ${h.r.hint}`);
    }
  }
  const vague = VAGUE_ANY.has(bare) ? "block" : s.context === "button" && VAGUE_BUTTON.has(bare) ? "check" : null;
  if (vague && s.lang !== null && ["fr", "en"].includes(s.lang) && !f.some((x) => x.rule === "lexicon" && x.level === "block")) {
    add("vague-action", vague, "say what happens: verb + object (\"Delete project\", \"Exporter la timeline\")");
  }
  const words = t.split(/\s+/).filter(Boolean);
  if (s.context === "button" && (words.length > 5 || t.length > 32)) {
    add("long-button", "check", `${words.length} words, ${t.length} characters: a button is a verb and 1 to 4 words`);
  }
  if (!s.content && titleCaseLang(s.lang) && CASED.test(t) && !/[▸›»>→←↔|/+=#*`()]/.test(t) && !/,.*,/.test(t) && !/name|author|owner|channel|user/i.test(s.key ?? "")) {
    // CamelCase, acronyms and the project's own names (NetsuRush, JSON, Discord) do not count.
    if (t.split(/\s+[·•–—-]\s+/).some((part) => isTitleCase(part, s.lang, vocab))) {
      add("title-case", "check", "use sentence case unless these are proper nouns");
    }
  }
  // Upper case counts when the words are words (DELETE, WARNING:), not acronyms (NVIDIA NVENC).
  const letters = t.replace(/[^\p{Lu}\p{Ll}\p{Lt}]/gu, "");
  if (!/\p{Lo}/u.test(t) && /\p{Lu}{4,}/u.test(t) && letters === letters.toUpperCase() && guessLang(t.toLowerCase())) {
    add("all-caps", "check", "write it in sentence case; uppercase belongs in CSS, and screen readers may spell it");
  } else if (/^\p{Lu}{5,}\s*:\s*\S/u.test(t) && /\p{Ll}/u.test(t)) {
    add("all-caps", "check", "an upper-case prefix (WARNING:, ERROR:) shouts; say what happened in a sentence");
  }
  if (/!(?!=)/.test(prose)) add("exclamation", "check", "keep exclamation marks for rare, real moments");
  if (s.edge) add("edge-space", "check", "starts or ends with a space: code glues it to a number or another string; use one string with a placeholder");
  if (EMOJI.test(t)) add("emoji", "check", "no emoji in interface text unless DESIGN.md allows it");
  if (PERSONA.test(t)) add("placeholder-persona", "block", "placeholder name or filler text: use real or clearly synthetic content");
  if (INVENTED.some((re) => re.test(t))) add("invented-number", "check", "keep only if the project states this figure with a source");
  if (/\.\.\./.test(prose)) add("ellipsis", "check", "use the ellipsis character …, unless DESIGN.md chose ... (some Japanese products do)");
  // A tooltip is a short hint. CJK text carries about twice the meaning per character.
  if (s.context === "tooltip" && [...t].length > (/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(t) ? 40 : 80)) {
    add("long-tooltip", "check", "a tooltip is one short hint; longer help belongs on the screen, where touch and keyboard users can read it");
  }
  if (["fr", "en", "es", "de", "it", "pt"].includes(s.lang) && /\p{L}\((?:s|es|x|en|n|er)\)(?!\p{L})/u.test(t)) {
    add("paren-plural", "check", "write the real plural with Intl.PluralRules or an ICU plural, never « fichier(s) »");
  }
  if (minority.get(s.lang)?.test(t)) add(s.lang === "fr" ? "fr-apostrophe" : "address-mixed", "check", minority.get(`${s.lang}:hint`));

  if (s.lang === "fr") {
    f.push(...frSpacing(t));
    if (/"[^"]+"/.test(prose)) add("fr-quotes", "check", "use « » with non-breaking spaces inside");
    if (FR_CAPS.test(t)) add("fr-caps", "block", "accent the capital: État, Écran, Échec, À propos");
    // A verse quoted in content speaks to whom it speaks ("Louez Hachem"): not the product's address.
    if (!s.content && address.minority && (address.minority === "tu" ? usesTu(t) : usesVous(t)) > 0) add("fr-address", "block", address.hint);
  }
  if (s.lang === "es") {
    if (prose.includes("?") && !prose.includes("¿")) add("es-marks", "check", "Spanish opens a question with ¿");
    if (/!(?!=)/.test(prose) && !prose.includes("¡")) add("es-marks", "check", "Spanish opens an exclamation with ¡");
  }
  if (s.lang === "de" && /"[^"]+"/.test(prose)) add("de-quotes", "check", "use „…“, or »…« if the product already does");
  // A numbered list ("1. サブ") and a decimal are not sentence punctuation; ？！ follow DESIGN.md.
  const cjk = prose.replace(/^\s*\d+[.)]\s?/, " ").replace(/\d[.,:]\d/g, " ").replace(/\.{2,}/g, "…").replace(/\.[A-Za-z0-9]{2,4}(?![A-Za-z0-9])/g, "");
  if ((s.lang === "ja" || s.lang === "zh") && /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}][,.;]|[,.;] ?[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(cjk)) {
    add("cjk-punct", "check", "next to CJK text use 、。 and ；; for ： ？ ！ follow Script conventions in DESIGN.md");
  }
  return f;
}

// Mixed forms across the project: the strings in the rarer form get a `check`.
function minorityForms(strings, tally) {
  const out = new Map();
  let straight = 0, curly = 0;
  for (const s of strings) {
    if (s.lang !== "fr") continue;
    straight += count(/\p{L}'\p{L}/gu, s.text);
    curly += count(/\p{L}’\p{L}/gu, s.text);
  }
  if (straight && curly && straight !== curly) {
    out.set("fr", straight < curly ? /\p{L}'\p{L}/u : /\p{L}’\p{L}/u);
    out.set("fr:hint", `apostrophes are mixed (' ${straight}, ’ ${curly}): this string uses the rarer one; pick one for the product`);
  }
  for (const [lang, { forms, counts }] of Object.entries(tally)) {
    // A tie has no rarer form: the main loop reports it as a note.
    if (lang === "fr" || !counts[0] || !counts[1] || counts[0] === counts[1]) continue;
    const rare = counts[0] < counts[1] ? 0 : 1;
    const a = ADDRESS[lang];
    out.set(lang, new RegExp((rare ? a.formal : a.informal)[1].source, (rare ? a.formal : a.informal)[1].flags.replace("g", "")));
    out.set(`${lang}:hint`, `${forms[0]} and ${forms[1]} are mixed (${counts[0]} / ${counts[1]}): this string uses ${forms[rare]}; pick one in DESIGN.md`);
  }
  return out;
}

function addressRule(strings, wanted) {
  let tu = 0, vous = 0;
  for (const s of strings) {
    if (s.lang !== "fr") continue;
    tu += usesTu(s.text);
    vous += usesVous(s.text);
  }
  if (wanted) {
    const other = wanted === "tu" ? "vous" : "tu";
    return { minority: other, hint: `uses ${other}; --address says ${wanted}${other === "vous" ? " (a plural vous is fine)" : ""}` };
  }
  if (tu > 0 && tu === vous) return { minority: null, tie: tu };
  if (tu === 0 || vous === 0) return { minority: null };
  const minority = tu < vous ? "tu" : "vous";
  return { minority, hint: `tu and vous are mixed (tu ${tu}, vous ${vous}, pronouns and imperatives); this string uses ${minority}` };
}

// ---------------------------------------------------------------- ui: rules

const ICON_LIBS = ["lucide-react", "lucide-vue-next", "lucide-svelte", "react-icons", "@heroicons/react", "@tabler/icons-react", "@phosphor-icons/react", "phosphor-react", "@radix-ui/react-icons", "react-feather", "@mui/icons-material", "@fortawesome/react-fontawesome", "iconoir-react", "@iconify/react", "remixicon", "@remixicon/react"];
// Component libraries. A primitive from one of these belongs inside the project's own component,
// never imported straight into a screen: see references/components.md §2.
const VENDOR_UI = [
  /^@mui\/(?:material|joy|base|lab)/, /^antd(?:$|\/)/, /^react-bootstrap/, /^@chakra-ui\//,
  /^@mantine\//, /^@radix-ui\/(?:react|themes)(?!-icons)/, /^@base-ui-components\//, /^@headlessui\//,
  /^@heroui\//, /^@nextui-org\//, /^primereact/, /^@fluentui\//, /^vuetify/, /^element-plus/,
  /^@ionic\//, /^react-native-paper/, /^@rneui\//, /^native-base/, /^@ui-kitten\//, /^@gluestack-ui\//,
  /^@tamagui\//, /^react-native-elements/,
];
// Where a wrapper is allowed to live. Everything else is a screen.
const OWN_COMPONENT_DIR = /\/(?:components?|ui|primitives|design[-_]?system|ds|widgets|atoms|molecules)\//i;
const FONT_NAMES = "Inter|Roboto|Arial|Open Sans|Space Grotesk|Geist|Instrument Serif|Poppins|Montserrat";

const UI_RULES = [
  // Compose (Kotlin) only. Verified against the Compose docs and the Material 3 token source,
  // 2026-11-01; see references/compose.md for each rule's reasoning.
  { id: "compose-eager-offset", ext: COMPOSE_EXT, level: "check", all: [/\.offset\s*\(\s*(?:[xy]\s*=)?[^){]*\.dp/, /\b(?:animate\w*AsState|Animatable|requireOffset|\.value\b|\.get\(\))/], hint: "an animated value read in composition recomposes every frame: Modifier.offset { } or graphicsLayer { }" },
  { id: "compose-spatial-on-effect", ext: COMPOSE_EXT, level: "check", any: [/(?:default|fast|slow)SpatialSpec/], allNear: [/\b(?:\.alpha\(|animateColorAsState|\w*[Cc]olor\s*=|tint\s*=)/], hint: "a spatial spring overshoots and colour and alpha clamp: use the matching EffectsSpec" },
  { id: "compose-hardcoded-tween", ext: COMPOSE_EXT, level: "check", any: [/\btween\s*\(\s*(?:durationMillis\s*=\s*)?\d+/], hint: "a hand-set duration: read MaterialTheme.motionScheme, and keep tween for a progress fill or a marquee" },
  { id: "compose-hardcoded-color", ext: COMPOSE_EXT, level: "check", any: [/\bColor\(\s*0x[0-9a-fA-F]{6,8}/], hint: "a colour fixed in a composable: use the theme's role token so dark mode and states follow" },
  { id: "compose-material-import", ext: COMPOSE_EXT, level: "check", any: [/^\s*import\s+androidx\.compose\.material3?\./], hint: "a Material component imported here: wrap it in the project's own component, or drop Material if DESIGN.md defines the look" },
  { id: "compose-lazy-no-key", ext: COMPOSE_EXT, level: "check", all: [/\bitems(?:Indexed)?\s*\(/], none: [/\bkey\s*=/], hint: "a lazy item with no key: state follows the position, not the item, so a reorder moves the wrong selection" },
  { id: "compose-small-target", ext: COMPOSE_EXT, level: "check", any: [/\.size\(\s*(?:[1-9]|[1-3]\d)\.dp/], allNear: [/\b(?:clickable|combinedClickable|toggleable|selectable)\b/], none: [/minimumInteractiveComponentSize/], hint: "an interactive target under 48 dp: minimumInteractiveComponentSize() before size, or sizeIn" },
  { id: "compose-wear-reduce-motion", ext: COMPOSE_EXT, level: "block", any: [/\bLocalReduceMotion\b/], hint: "LocalReduceMotion is Wear OS only: read Settings.Global.ANIMATOR_DURATION_SCALE on a phone" },

  { id: "gradient-text", level: "check", all: [/\bbg-clip-text\b/, /\btext-transparent\b/], hint: "gradient text: a stock AI choice unless DESIGN.md picked it" },
  { id: "gradient-text", level: "check", any: [/background-clip:\s*text/], hint: "gradient text: a stock AI choice unless DESIGN.md picked it" },
  { id: "purple-gradient", level: "check", any: [/\b(?:from|via|to)-(?:purple|violet|indigo|fuchsia)-\d{2,3}\b/, /gradient\([^)]*(?:purple|violet|indigo|#(?:8b5cf6|7c3aed|6366f1|a855f7|9333ea|4f46e5|6d28d9))/i], hint: "purple or indigo gradient: the most common AI default" },
  { id: "glass", level: "check", any: [/\bbackdrop-blur(?:-[\w[\].]+)?\b/, /backdrop-filter:\s*blur/], hint: "blur behind a surface: keep it for a dismissible overlay backdrop" },
  { id: "glow", level: "check", any: [/\b(?:drop-)?shadow-\[0_0_(?!0[_\]])/, /box-shadow:\s*0(?:px)?\s+0(?:px)?\s+\d{2,}px/, /\bshadow-(?:purple|violet|indigo|cyan|fuchsia|pink|blue|emerald|sky)-\d{3}\b/], hint: "coloured glow: decoration, not hierarchy" },
  { id: "radial-glow", level: "check", any: [/radial-gradient\(/], hint: "radial glow or halo behind content: decoration unless DESIGN.md chose it (a vignette over media is fine)" },
  { id: "side-accent-border", level: "check", all: [/\bborder-[lt]-(?:[2-8]|\[\d+px\])(?!\S)/, /\brounded/], near: [/aria-current|aria-\[current|data-\[(?:active|selected|current)|\bisActive\b/], hint: "thick coloured side border on a rounded card: a strong AI tell; fine as the active marker of a nav or list item" },
  { id: "side-accent-border", level: "check", any: [/border-left:\s*(?:[3-9]|\d{2})px/], hint: "thick side border: a strong AI tell on cards and alerts" },
  { id: "eyebrow-label", level: "check", all: [/\buppercase\b/, /\btracking-(?:wide|wider|widest|\[[\d.]+(?:em|px|rem)\])/, /\btext-(?:xs|\[(?:9|10|11|12)px\])/], hint: "tiny uppercase tracked label: the eyebrow pattern above a heading; a quiet section label in a dense tool is fine if DESIGN.md says so" },
  { id: "heavy-shadow", level: "check", any: [/\bshadow-(?:xl|2xl)\b/, /box-shadow:[^;]*\b(?:[3-9]\d|\d{3})px/], hint: "wide soft shadow: one elevation level, overlays only" },
  { id: "transition-all", level: "block", any: [/\btransition-all\b/, /transition(?:-property)?:\s*all\b/], hint: "list the properties that change (transform, opacity, colors)" },
  { id: "bounce-pulse", level: "check", any: [/\banimate-(?:bounce|pulse|ping)\b/, /cubic-bezier\(\s*0?\.68\s*,\s*-0?\.55/], hint: "idle or bouncy motion: fine on a skeleton or a loader tied to real work, nowhere else" },
  // Popups, positioners and `tabIndex={-1}` targets take focus programmatically: no ring needed.
  { id: "outline-none", level: "check", all: [/(?:^|[\s"'`:])(?:focus:)?outline-none\b/], none: [/\bfocus-visible:/, /\bfocus-within:/, /\bdata-\[(?:focus|highlighted)/, /\bdata-highlighted:/, /\bfocus:(?:ring|outline-(?!none)|border|shadow)/, /@apply[^;]*\bring-/], near: [/Positioner|Popup|Popover(?:Primitive)?\.Content|Viewport|Portal|tabIndex=\{-1\}|tabindex="-1"|role="(?:dialog|menu|listbox|tooltip)"/], hint: "focus outline removed: check that a visible focus style exists here or on a focus-within wrapper. Tailwind v4: outline-hidden keeps the outline Windows high contrast needs" },
  { id: "hover-only", level: "block", all: [/\bopacity-0\b/, /\bgroup-hover(?:\/[\w-]+)?:opacity-100\b/, /hover:none|hoverless|pointer-coarse|any-hover/], none: [/\bpointer-events-none\b/, /aria-hidden/, /\b(?:group-)?focus(?:-within|-visible)?(?:\/[\w-]+)?:opacity-100\b/], hint: "action shown on hover (and touch) only: keyboard users tab to a button they cannot see; add group-focus-within:opacity-100" },
  { id: "hover-only", level: "block", all: [/\bopacity-0\b/, /\bgroup-hover(?:\/[\w-]+)?:opacity-100\b/], none: [/\bpointer-events-none\b/, /aria-hidden/, /\b(?:group-)?focus(?:-within|-visible)?(?:\/[\w-]+)?:opacity-100\b/], hint: "action shown on hover only: keyboard and touch users never see it" },
  { id: "hover-only", level: "check", all: [/\bopacity-0\b/, /\bgroup-hover(?:\/[\w-]+)?:opacity-100\b/], none: [/\bpointer-events-none\b/, /aria-hidden/, /hover:none|hoverless|pointer-coarse|any-hover/], hint: "shown on hover and focus only: still invisible on touch screens; add a (hover: none) variant" },
  { id: "default-font", level: "check", any: [new RegExp(`font-family:[^;]*\\b(?:${FONT_NAMES})\\b`), new RegExp(`\\bfont-\\[['"]?(?:${FONT_NAMES.replace(/ /g, "_")})`), /@fontsource(?:-variable)?\/(?:inter|roboto|space-grotesk|geist|instrument-serif|poppins|montserrat|open-sans)\b/, new RegExp(`family=(?:${FONT_NAMES.replace(/ /g, "\\+")})\\b`)], hint: "a default AI font: fine only if DESIGN.md chose it" },
  { id: "centered-hero", level: "check", all: [/\b(?:min-)?h-(?:screen|dvh|svh|\[100vh\])/, /\bjustify-center\b/, /\bitems-center\b/, /\btext-center\b/], hint: "full-screen centred block: the template hero (fine for a loading or error screen)" },
  // Accessibility the markup already shows; the same checks as eslint-plugin-jsx-a11y
  // (no-static-element-interactions, tabindex-no-positive, no-aria-hidden-on-focusable, alt-text).
  { id: "static-click", level: "check", any: [/<(?:div|span|li|p|td|tr|img|section|article)\b(?=[^>]*\bonClick=)(?![^>]*(?:\brole=|\bonKey(?:Down|Up|Press)=|\{\s*\.\.\.))[^>]*>/], hint: "a click on an element that is not interactive: use <button type=\"button\"> or <a href>" },
  { id: "positive-tabindex", level: "block", any: [/\btab[iI]ndex\s*=\s*(?:\{\s*)?["']?\+?[1-9]/], hint: "a positive tabindex reorders the whole page: fix the order in the DOM" },
  { id: "hidden-focusable", level: "block", any: [/<(?:button|a\s[^>]*\bhref|input|select|textarea)\b(?![^>]*tab[iI]ndex\s*=\s*\{?\s*["']?-1)[^>]*\baria-hidden(?:\s*=\s*(?:"true"|'true'|\{true\}))?(?=[\s/>])/], hint: "hidden from screen readers but still reachable with Tab" },
  { id: "img-alt", level: "block", any: [/<(?:img|Image)\b(?=[^>]*\bsrc=)(?![^>]*(?:\balt=|\{\s*\.\.\.))[^>]*>/], hint: "an image with no alt: describe it, or alt=\"\" when it is decorative" },
  // Tokens: components use roles, icons follow the text color.
  { id: "palette-color", level: "check", any: [/(?<![\w-])(?:[a-z-]+:)*(?:bg|text|border(?:-[trblxyse])?|ring|outline|fill|stroke|divide|decoration|accent|caret|placeholder|from|via|to|shadow)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|[1-9]00|950)(?:\/\d+)?(?![\w-])/], hint: "a palette color in a component: use the role token (bg-accent, text-ink-muted)" },
  { id: "svg-fixed-color", level: "check", any: [/<(?:svg|path|circle|rect|g|line|polyline|polygon|ellipse)\b[^>]*\b(?:fill|stroke)=["']#[0-9a-fA-F]{3,8}["']/], hint: "icon color fixed inside the SVG: use currentColor so hover, disabled and dark states follow" },
  // A status region rendered together with its message is often not announced (MDN, ARIA live regions).
  { id: "late-live-region", level: "check", any: [/&&\s*\(?\s*<\w+\b[^>]*\b(?:role=["'](?:status|log)["']|aria-live=)/], hint: "a live region rendered with its message is often not announced: render it empty first, then change its text" },
  { id: "root-no-select", level: "check", any: [/(?:^|[}\s,])(?:html|body|:root|\*|#root|#app)\s*\{[^}]*user-select\s*:\s*none/, /<(?:html|body)\b[^>]*\bselect-none\b/], hint: "no text can be selected: keep user-select: none for toolbars, tabs and drag regions" },
  { id: "font-tag", level: "check", any: [/font-variation-settings\s*:[^;]*["'](?:wght|wdth|opsz|slnt|ital)["']|font-feature-settings\s*:[^;]*["'](?:tnum|pnum|lnum|onum|zero|smcp|c2sc|sups|subs|frac)["']|\[font-(?:variation|feature)-settings:/], hint: "use font-weight, font-stretch or font-variant-* rather than the raw tag (MDN, font-feature-settings)" },
  { id: "justify", level: "check", any: [/(?<![.\w-])text-justify\b|text-align\s*:\s*justify\b/], hint: "justified text opens uneven gaps between words: align to the start" },
];

// A class list often spans several lines inside cn()/clsx()/cva() or a template literal, so
// co-occurrence rules look at the whole region and report the line that carries the first token.
function classRegions(src) {
  const regions = [];
  for (const m of src.matchAll(/\b(?:cn|clsx|classNames|cva|twMerge|tv)\s*\(/g)) {
    let depth = 0, i = m.index + m[0].length - 1;
    for (; i < src.length; i++) {
      if (src[i] === "(") depth++;
      else if (src[i] === ")" && --depth === 0) break;
    }
    regions.push([m.index, i]);
  }
  for (const m of src.matchAll(/\bclass(?:Name)?\s*=\s*\{?\s*(`[^`]*`|"[^"]*"|'[^']*')/g)) {
    regions.push([m.index, m.index + m[0].length]);
  }
  for (const m of src.matchAll(/\bclass(?:Name)?\s*=\s*\{/g)) {
    let depth = 0, i = m.index + m[0].length - 1;
    for (; i < src.length && i < m.index + 2000; i++) {
      if (src[i] === "{") depth++;
      else if (src[i] === "}" && --depth === 0) break;
    }
    regions.push([m.index, i]);
  }
  return regions;
}

const DEFAULT_FONT = new RegExp(`^\\s*["']?(?:${FONT_NAMES})\\b`);
const EMOJI_IN_TEXT = new RegExp(`>[^<]*(?:${EMOJI.source})`, "u");

function cssBlock(src, offset) {
  const open = src.lastIndexOf("{", offset);
  const close = src.indexOf("}", offset);
  return open < 0 || close < 0 ? "" : src.slice(open, close);
}

function scanUi(files) {
  const findings = [];
  const libs = new Map();
  for (const { path } of files) {
    const src = maskComments(readFileSync(path, "utf8"));
    const ext = extname(path).toLowerCase();
    const regions = classRegions(src);
    const seen = new Set();
    const add = (line, rule, level, hint, text) => {
      const key = `${line}:${rule}`;
      if (seen.has(key)) return;
      seen.add(key);
      findings.push({ file: path, line, text: text.trim().slice(0, 120), rule, level, hint });
    };
    let offset = 0, radiusLine = null, radiusText = "", radiusCount = 0;
    const lines = src.split("\n");
    lines.forEach((text, i) => {
      const line = i + 1;
      // Every class list that touches this line is judged on its own.
      const touching = regions.filter(([a, b]) => offset <= b && offset + text.length >= a);
      const ctxs = touching.length ? touching.map(([a, b]) => src.slice(a, b + 1)) : [text];
      // The element this line belongs to (from its last `<`), and the next three lines, where a
      // class array often carries the focus style.
      const above = lines.slice(Math.max(0, i - 8), i + 1).join("\n");
      const opening = [...above.matchAll(/<(?!\/)/g)].pop();
      const near = opening ? above.slice(opening.index) : above;
      const after = lines.slice(i + 1, i + 8).filter((l) => !/^\s*(\/\/|\/?\*)/.test(l)).slice(0, 6).join("\n").split(/<|\/>|(?<!=)>/)[0];
      // In a stylesheet, a rule scoped to :focus or :focus-visible already is the focus style.
      const selector = STYLE_EXT.has(ext) ? src.slice(src.lastIndexOf("}", offset) + 1, src.lastIndexOf("{", offset + text.length) + 1) : "";
      offset += text.length + 1;
      for (const r of UI_RULES) {
        if (r.ext ? !r.ext.has(ext) : COMPOSE_EXT.has(ext)) continue;
        if (r.any && !r.any.some((re) => re.test(text))) continue;
        if (r.all && !r.all[0].test(text)) continue;
        const hit = ctxs.some((ctx) => (!r.all || r.all.every((re) => re.test(ctx))) && !(r.none && r.none.some((re) => re.test(ctx) || (r.id === "outline-none" && re.test(after)))));
        if (!hit) continue;
        if (r.near && r.near.some((re) => re.test(near))) continue;
        // A Kotlin Modifier chain spans lines, so some rules need both halves within the window.
        if (r.allNear && !r.allNear.every((re) => re.test(`${above}\n${after}`))) continue;
        if (r.id === "outline-none" && /:focus/.test(selector)) continue;
        add(line, r.id, r.level, r.hint, text);
      }
      // A font stack often starts on the line after `font-family:`.
      if (STYLE_EXT.has(ext) && /font-family:\s*$/.test(text) && DEFAULT_FONT.test(lines[i + 1] ?? "")) {
        add(line, "default-font", "check", "a default AI font: fine only if DESIGN.md chose it", `${text.trim()} ${lines[i + 1].trim()}`);
      }
      const radii = (text.match(/\brounded-(?:2xl|3xl|\[(?:1[6-9]|[2-9]\d)px\])/g) || []).length;
      if (radii) {
        radiusCount += radii;
        if (radiusLine === null) { radiusLine = line; radiusText = text; }
      }
      if ([".tsx", ".jsx", ".html", ".htm", ".vue", ".svelte"].includes(ext) && EMOJI_IN_TEXT.test(text)) {
        add(line, "emoji-icon", "check", "emoji used as an icon or decoration: use the project's icon library", text);
      }
      for (const m of text.matchAll(/from\s+["']([^"']+)["']/g)) {
        const lib = ICON_LIBS.find((l) => m[1] === l || m[1].startsWith(`${l}/`));
        if (lib && !libs.has(lib)) libs.set(lib, { file: path, line, text });
        const vendor = VENDOR_UI.find((re) => re.test(m[1]));
        if (vendor && !OWN_COMPONENT_DIR.test(path.split("\\").join("/"))) {
          add(line, "vendor-component", "check", `a component from ${m[1]} imported outside the project's own component folder: wrap it once there, styled from DESIGN.md, and import that wrapper`, text);
        }
      }
      if (STYLE_EXT.has(ext) && /user-select\s*:\s*none/.test(text) && /(?:^|[\s,])(?:html|body|:root|\*|#root|#app)\s*(?:,[^{]*)?\{$/.test(selector.trim())) {
        add(line, "root-no-select", "check", "no text can be selected: keep user-select: none for toolbars, tabs and drag regions", text);
      }
      // A button whose only child is an icon, with no name.
      if ([".tsx", ".jsx", ".vue", ".svelte", ".html", ".htm"].includes(ext) && /<(?:button|Button|IconButton)\b/.test(text)) {
        const from = offset - text.length - 1 + text.search(/<(?:button|Button|IconButton)\b/);
        const tag = /^<(button|Button|IconButton)\b/.exec(src.slice(from))[1];
        const end = src.slice(from, from + 1200).search(/(?<!=)>/);
        const open = end > 0 ? src.slice(from, from + end + 1) : "";
        let inner = "";
        if (open && !open.endsWith("/>")) {
          const close = src.indexOf(`</${tag}>`, from + open.length);
          inner = close > 0 && close - from < 1200 ? src.slice(from + open.length, close).trim() : "\u0001";
        }
        const iconOnly = /^<[A-Z][\w.]*\b[^<>]*\/>$/.test(inner) || (tag === "IconButton" && !inner) || /\bsize=["']icon(?:-\w+)?["']/.test(open);
        if (open && iconOnly && !/\{\s*\.\.\./.test(open) && !/aria-label|aria-labelledby|\btitle=|sr-only/.test(open + inner)) {
          add(line, "icon-button-name", "block", "an icon-only button with no name: add aria-label with the action's verb (WCAG 2.2 SC 4.1.2)", text);
        }
      }
      if (STYLE_EXT.has(ext) && /outline:\s*(?:none|0)\b/.test(text) && !/:focus-visible/.test(src) && !/(border|box-shadow|background|text-decoration)[\w-]*\s*:/.test(cssBlock(src, offset - text.length - 1 + text.search(/outline:/)))) {
        add(line, "outline-none", "check", "focus outline removed and no :focus-visible style in this file", text);
      }
    });
    if (radiusCount >= 3) add(radiusLine, "big-radius", "check", `${radiusCount} large radii (16px and up) in this file: one radius scale, from DESIGN.md`, radiusText);
    const mine = findings.filter((x) => x.file === path);
    const palette = mine.filter((x) => x.rule === "palette-color");
    if (palette.length > 1) {
      palette[0].hint = `${palette.length} palette colors in this file (lines ${palette.slice(0, 5).map((x) => x.line).join(", ")}${palette.length > 5 ? ", …" : ""}): use the role tokens (bg-accent, text-ink-muted)`;
      for (const x of palette.slice(1)) findings.splice(findings.indexOf(x), 1);
    }
    const colours = new Set([...src.matchAll(/\b(?:fill|stroke)=["'](#[0-9a-fA-F]{3,8})["']/g)].map((m) => m[1].toLowerCase()));
    const artwork = colours.size > 1 || ![".svg", ".tsx", ".jsx", ".vue", ".svelte", ".html", ".htm"].includes(ext);
    if (artwork) for (const x of mine.filter((y) => y.rule === "svg-fixed-color")) findings.splice(findings.indexOf(x), 1);
  }
  if (libs.size > 1) {
    const names = [...libs.keys()];
    for (const [lib, at] of libs) {
      findings.push({ file: at.file, line: at.line, text: at.text.trim().slice(0, 120), rule: "icon-libs", level: "check", hint: `${names.length} icon libraries (${names.join(", ")}): keep one; this is ${lib}` });
    }
  }
  return findings;
}

// ---------------------------------------------------------------- copy: catalogs

// `{count}`, `{{count}}`, ICU `{count, plural, one {# file} other {# files}}`, Chrome `$count$`,
// Rails `%{count}`, printf `%s`. ICU branch bodies (`{# file}`, `{He}`) are text, not arguments:
// the walk descends into them and only collects the arguments inside.
function placeholders(text) {
  const out = [];
  const closing = (s, open) => {
    let depth = 0;
    for (let i = open; i < s.length; i++) {
      if (s[i] === "{") depth++;
      else if (s[i] === "}" && --depth === 0) return i;
    }
    return s.length;
  };
  const walk = (s) => {
    for (let i = 0; i < s.length; i++) {
      if (s[i] !== "{") continue;
      if (s[i + 1] === "{") {
        const end = s.indexOf("}}", i);
        if (end < 0) return;
        out.push(`{{${s.slice(i + 2, end).trim()}}}`);
        i = end + 1;
        continue;
      }
      const end = closing(s, i);
      if (end >= s.length) return;
      const head = /^([^{},\s]+)\s*(?:,\s*(\w+)\s*(?:,([\s\S]*))?)?$/.exec(s.slice(i + 1, end));
      if (head) {
        out.push(`{${head[1]}}`);
        if (/^(plural|select|selectordinal)$/.test(head[2] ?? "") && head[3]) {
          const branches = head[3];
          for (let k = branches.indexOf("{"); k >= 0; k = branches.indexOf("{", closing(branches, k) + 1)) {
            walk(branches.slice(k + 1, closing(branches, k)));
          }
        }
      }
      i = end;
    }
  };
  walk(text);
  for (const m of text.matchAll(/\$([A-Za-z_]\w*)\$|%(?:\d+\$)?[sd@]/g)) out.push(m[1] ? `$${m[1]}$` : m[0]);
  // `{…}` is code written into the string (Kotlin `${…}`, a JS template): not a placeholder.
  return [...new Set(out)].filter((p) => p !== "{…}").sort().join(" ");
}


// Files of one group translate each other. A key whose placeholders differ from the other
// languages is a broken string; a key the fullest file has and another lacks falls back.
function catalogChecks(strings, source) {
  const out = [];
  const groups = new Map();
  // A catalog is a file, or a string class in a Kotlin file (several languages share the file).
  const info = new Map();
  for (const s of strings) {
    if (!s.group || s.key == null) continue;
    if (!groups.has(s.group)) groups.set(s.group, new Map());
    const byFile = groups.get(s.group);
    const id = s.catalogId ?? s.file;
    if (!info.has(id)) info.set(id, { file: s.file, line: s.line, lang: s.lang, label: s.catalogLabel ?? rel(s.file) });
    if (!byFile.has(id)) byFile.set(id, new Map());
    const keys = byFile.get(id);
    // A Kotlin slot split into several strings: its placeholders are those of all of them.
    const prev = keys.get(s.key);
    if (keys.has(s.key)) keys.set(s.key, prev && prev.kind === "kt" && s.kind === "kt" ? { ...prev, text: `${prev.text} ${s.text}` } : null);
    else keys.set(s.key, s);
  }
  for (const byFile of groups.values()) {
    if (byFile.size < 2) continue;
    const ranked = [...byFile].sort((a, b) => b[1].size - a[1].size);
    const [refFile, refKeys] = ranked[0];
    // The source language decides what the placeholders should be: --source, else the file whose
    // keys are its own text (sentences used as keys), else the majority of the languages.
    const own = (keys) => [...keys.values()].filter((x) => x && x.key === x.text).length;
    const sourceFile = ranked.find(([id]) => source && info.get(id).lang === source)
      ?? [...ranked].sort((a, b) => own(b[1]) - own(a[1])).find(([, keys]) => own(keys) >= 3);
    const allKeys = new Set(ranked.flatMap(([, keys]) => [...keys.keys()]));
    for (const key of allKeys) {
      const entries = ranked.map(([, keys]) => keys.get(key)).filter(Boolean);
      if (entries.length < 2) continue;
      const sets = entries.map((s) => placeholders(s.text));
      const freq = new Map();
      for (const p of sets) freq.set(p, (freq.get(p) || 0) + 1);
      const best = Math.max(...freq.values());
      const ref = refKeys.get(key) ? placeholders(refKeys.get(key).text) : null;
      const fromSource = sourceFile?.[1].get(key);
      const expected = fromSource ? placeholders(fromSource.text) : freq.get(ref) === best ? ref : [...freq].find(([, n]) => n === best)[0];
      entries.forEach((s, i) => {
        if (sets[i] === expected) return;
        out.push({ file: s.file, line: s.line, text: s.text, lang: s.lang, key, rule: "placeholder-mismatch", level: s.kind === "kt" ? "check" : "block", hint: `placeholders ${sets[i] || "none"}, ${fromSource ? "the source language has" : "the other languages have"} ${expected || "none"}: a translated or missing placeholder shows broken text` });
      });
    }
    for (const [file, keys] of ranked.slice(1)) {
      // A Kotlin class inherits what it does not override: only text in the reference's own language
      // (not a Hebrew name, not a number) falls back wrongly.
      const refLang = info.get(refFile).lang;
      // A helper can give a language only some parts (a Hebrew name, no Hebrew summary).
      const parts = new Set([...keys.values()].filter(Boolean).map((x) => x.part));
      const missing = [...refKeys.keys()].filter((k) => {
        const r = refKeys.get(k);
        if (keys.has(k) || (r && r.part !== undefined && !parts.has(r.part))) return false;
        return r?.kind !== "kt" || guessLang(r.text) === refLang;
      });
      if (!missing.length) continue;
      const sample = missing.slice(0, 3).join(", ") + (missing.length > 3 ? ", …" : "");
      const at = info.get(file);
      out.push({ file: at.file, line: at.catalogLine ?? (at.label === rel(at.file) ? 1 : at.line), text: at.label === rel(at.file) ? basename(at.file) : at.label, lang: at.lang, rule: "locale-missing", level: "check", hint: `${missing.length} of ${refKeys.size} keys missing compared with ${info.get(refFile).label} (${sample}): those strings fall back to another language or show the key` });
    }
  }
  return out;
}

// Every string literal in the scanned code, to tell which catalog keys the code never names.
function codeLiterals(files) {
  const names = new Set();
  const prefixes = [];
  let scanned = 0;
  for (const { path } of files) {
    const kotlin = extname(path).toLowerCase() === ".kt";
    if ((!CODE_EXT.has(extname(path).toLowerCase()) && !kotlin) || isLocaleFile(path)) continue;
    scanned++;
    const src = readFileSync(path, "utf8");
    // A Kotlin string class entry is used through its member: `t.reset`, `strings.removeTitle(…)`.
    if (kotlin) for (const m of src.matchAll(/\.([A-Za-z_]\w*)/g)) names.add(`kt:${m[1]}`);
    for (const m of src.matchAll(/(["'`])((?:\\.|(?!\1)[^\\\n]){1,300})\1/g)) {
      names.add(m[2]);
      names.add(m[2].slice(m[2].lastIndexOf(":") + 1));
      const dynamic = /^(?:[\w-]+:)?([\w.-]+)\$\{/.exec(m[2]);
      if (dynamic) prefixes.push(dynamic[1]);
    }
    for (const m of src.matchAll(/__MSG_(\w+?)__/g)) { names.add(m[0]); names.add(m[1]); }
  }
  return scanned ? { names, prefixes } : null;
}

function keyUsed(key, code) {
  const bare = key.replace(/_(?:zero|one|two|few|many|other|plural)$/, "");
  const parts = bare.split(".");
  for (let i = 0; i < Math.max(1, parts.length - 1); i++) if (code.names.has(parts.slice(i).join("."))) return true;
  return code.prefixes.some((p) => p && bare.startsWith(p));
}

// ---------------------------------------------------------------- contrast

// Colours as gamma-encoded sRGB in [0, 1] plus alpha. oklch() is converted through OKLab
// (Björn Ottosson's matrices) and clipped to sRGB, as browsers do for display.
function parseColour(input) {
  const t = input.trim().toLowerCase();
  const num = (v, scale = 1) => (v.endsWith("%") ? parseFloat(v) / 100 : parseFloat(v) / scale);
  const alpha = (v) => (v === undefined ? 1 : v.endsWith("%") ? parseFloat(v) / 100 : parseFloat(v));
  if (t === "white") return [1, 1, 1, 1];
  if (t === "black") return [0, 0, 0, 1];
  let m = /^#([0-9a-f]{3,8})$/.exec(t);
  if (m) {
    let h = m[1];
    if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join("");
    if (h.length !== 6 && h.length !== 8) return null;
    const v = h.match(/../g).map((x) => parseInt(x, 16) / 255);
    return [v[0], v[1], v[2], v[3] ?? 1];
  }
  m = /^rgba?\(\s*([\d.]+%?)[\s,]+([\d.]+%?)[\s,]+([\d.]+%?)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/.exec(t);
  if (m) return [num(m[1], 255), num(m[2], 255), num(m[3], 255), alpha(m[4])];
  m = /^hsla?\(\s*([\d.]+)(?:deg)?[\s,]+([\d.]+)%[\s,]+([\d.]+)%(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/.exec(t);
  if (m) {
    const [h, sat, l] = [parseFloat(m[1]) / 360, parseFloat(m[2]) / 100, parseFloat(m[3]) / 100];
    const f = (n) => {
      const k = (n + h * 12) % 12;
      return l - sat * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    };
    return [f(0), f(8), f(4), alpha(m[4])];
  }
  m = /^oklch\(\s*([\d.]+%?)\s+([\d.]+%?|none)\s+([\d.]+|none)(?:deg)?(?:\s*\/\s*([\d.]+%?))?\s*\)$/.exec(t);
  if (m) {
    const L = num(m[1]);
    const C = m[2] === "none" ? 0 : m[2].endsWith("%") ? (parseFloat(m[2]) / 100) * 0.4 : parseFloat(m[2]);
    const H = m[3] === "none" ? 0 : (parseFloat(m[3]) * Math.PI) / 180;
    const a = C * Math.cos(H), b = C * Math.sin(H);
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const mm = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const s2 = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
    const lin = [
      4.0767416621 * l - 3.3077115913 * mm + 0.2309699292 * s2,
      -1.2684380046 * l + 2.6097574011 * mm - 0.3413193965 * s2,
      -0.0041960863 * l - 0.7034186147 * mm + 1.707614701 * s2,
    ].map((x) => Math.min(1, Math.max(0, x)));
    const enc = (x) => (x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055);
    return [...lin.map(enc), alpha(m[4])];
  }
  return null;
}

function luminance([r, g, b]) {
  const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function contrastMode(args) {
  if (!args.length || args.length % 2) fail("contrast takes pairs: <text colour> <background>");
  console.log("| text | background | ratio |\n|---|---|---|");
  for (let i = 0; i < args.length; i += 2) {
    const fg = parseColour(args[i]);
    const bg = parseColour(args[i + 1]);
    if (!fg || !bg) fail(`cannot read "${!fg ? args[i] : args[i + 1]}"`);
    if (bg[3] < 1) fail(`the background "${args[i + 1]}" is translucent: give the colour it renders as`);
    const mixed = fg.slice(0, 3).map((c, k) => c * fg[3] + bg[k] * (1 - fg[3]));
    const [x, y] = [luminance(mixed), luminance(bg)];
    const ratio = (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
    console.log(`| ${args[i]} | ${args[i + 1]} | ${ratio.toFixed(2)} |`);
  }
}

// ---------------------------------------------------------------- output

const rel = (p) => relative(process.cwd(), p).split("\\").join("/") || p;
const cell = (s) => String(s ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");
const cut = (s, n) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);
const show = (s) => s.replace(/\u00A0/g, "⍽").replace(/\u202F/g, "·");

function report(opts, files, strings, findings, notes) {
  findings.sort((a, b) => (a.file === b.file ? a.line - b.line : a.file < b.file ? -1 : 1));
  const counts = {};
  for (const f of findings) {
    const k = `${f.rule} (${f.level})`;
    counts[k] = (counts[k] || 0) + 1;
  }
  if (opts.json) {
    console.log(JSON.stringify({
      mode: opts.mode, files: files.length, fileList: files.map((f) => rel(f.path)), strings: strings?.length,
      inventory: opts.list ? strings.map((s) => ({ file: rel(s.file), line: s.line, lang: s.lang, key: s.key, text: s.text })) : undefined,
      findings: findings.map((f) => ({ ...f, file: rel(f.file) })), counts, notes,
    }, null, 2));
    return;
  }
  if (opts.list) {
    console.log("| where | lang | text |\n|---|---|---|");
    for (const s of strings) console.log(`| ${cell(`${rel(s.file)}:${s.line}`)} | ${s.lang ?? "?"} | ${cell(cut(show(s.text), 100))} |`);
    console.log(`\n${strings.length} strings in ${files.length} files.`);
    return;
  }
  if (findings.length) {
    console.log("| where | text | rule | level | hint |\n|---|---|---|---|---|");
    for (const f of findings) {
      console.log(`| ${cell(`${rel(f.file)}:${f.line}`)} | ${cell(cut(show(f.text), 80))} | ${f.rule} | ${f.level} | ${cell(f.hint)} |`);
    }
    console.log("");
  }
  const scanned = opts.mode === "copy" ? `${strings.length} strings in ${files.length} files` : `${files.length} files`;
  const blocks = findings.filter((f) => f.level === "block").length;
  console.log(`Scanned ${scanned}. ${findings.length} findings: ${blocks} block, ${findings.length - blocks} check.`);
  for (const [k, v] of Object.entries(counts).sort((a, b) => b[1] - a[1])) console.log(`  ${k}: ${v}`);
  for (const n of notes) console.log(`Note: ${n}`);
  if (opts.mode === "copy") console.log("Shown as ⍽ = U+00A0, · = U+202F.");
  console.log("Heuristic: read each finding in context before changing anything.");
}

// ---------------------------------------------------------------- main

const opts = parseArgs(process.argv.slice(2));
if (opts.mode === "contrast") {
  contrastMode(opts.paths);
  process.exit(0);
}
const notes = [];
const files = selectFiles(opts, notes);
let strings = null;
let findings;

if (opts.mode === "ui") {
  findings = scanUi(files);
} else {
  strings = [];
  const pinned = [];
  const keyCalls = [];
  const kotlinPairs = new Map();
  for (const { path } of files) {
    const src = readFileSync(path, "utf8");
    const ext = extname(path).toLowerCase();
    if (ext === ".kt") strings.push(...extractKotlin(src, path, opts.source, kotlinPairs));
    else if (ext === ".xml") strings.push(...extractAndroidXml(src, path, opts.source));
    else if (ext === ".json") strings.push(...extractJson(src, path));
    else if (TEXT_EXT.has(ext)) strings.push(...extractText(src, path));
    else if (isLocaleFile(path)) strings.push(...extractLocaleCode(src, path));
    else {
      strings.push(...extractCode(src, path));
      const line = lineIndex(src);
      const masked = maskComments(src);
      for (const m of masked.matchAll(RE_KEY_CALL)) {
        const key = m[2] ?? m[4] ?? m[6];
        // `t("key", "Text")` or `t("key", { defaultValue })` shows that text when the key is missing.
        const fallback = m[2] != null && /^\s*,\s*(?:["'`]|\{\s*defaultValue\b)/.test(masked.slice(m.index + m[0].length, m.index + m[0].length + 40));
        if (!/\$\{/.test(key)) keyCalls.push({ file: path, line: line(m.index), key, fallback });
      }
      // `t(own ? "a.delete" : "a.leave")` asks for two keys.
      for (const m of masked.matchAll(RE_KEY_TERNARY)) {
        for (const key of [m[2], m[4]]) keyCalls.push({ file: path, line: line(m.index), key });
      }
      for (const m of masked.matchAll(RE_PINNED_LOCALE)) pinned.push({ file: path, line: line(m.index), text: m[0], lang: null });
    }
  }
  strings.sort((a, b) => (a.file === b.file ? a.line - b.line : a.file < b.file ? -1 : 1));
  assignLanguages(strings, opts.lang);
  findings = [];
  if (!opts.list) {
    const cache = new Map();
    const lexiconFor = (lang) => {
      if (!cache.has(lang)) cache.set(lang, loadLexicon(lang));
      return cache.get(lang);
    };
    const address = addressRule(strings, opts.address);
    if (address.tie) notes.push(`tu and vous appear equally often (${address.tie} each): decide in DESIGN.md, then rerun with --address`);
    const tally = addressTally(strings);
    const env = { lexiconFor, address, vocab: learnWords(strings), minority: minorityForms(strings, tally) };
    for (const s of strings) {
      for (const f of checkString(s, env)) findings.push({ file: s.file, line: s.line, text: s.text, lang: s.lang, key: s.key, ...f });
    }

    // Catalogs: broken placeholders, missing keys, text left in code, locales fixed in code.
    const catalogLangs = new Set(strings.filter((s) => s.group).map((s) => s.lang));
    findings.push(...catalogChecks(strings, opts.source));
    if (catalogLangs.size > 1) {
      // A string that is itself a catalog key ("Image suivante" passed to t() later) is translated.
      const catalogKeys = new Set(strings.filter((s) => s.group && s.key != null).map((s) => s.key));
      for (const s of strings) {
        if (s.group || !["jsx", "attr", "prop", "call", "kt-ui"].includes(s.kind) || catalogKeys.has(s.text)) continue;
        if (s.file.split(/[\\/]/).slice(0, -1).some((p) => LOCALE_DIR.test(p))) continue;
        const words = s.text.replace(/\{[^{}]*\}/g, " ").split(/\s+/).filter((w) => /\p{L}{2,}/u.test(w));
        if (words.length < 2) continue;
        findings.push({ file: s.file, line: s.line, text: s.text, lang: s.lang, rule: "not-translated", level: "check", hint: "text written in code while the app has locale files: every language shows it as is" });
      }
    }
    if (catalogLangs.size > 1) {
      for (const p of pinned) findings.push({ ...p, rule: "pinned-locale", level: "check", hint: "dates and numbers follow the UI language: pass the current i18n language, not a fixed locale" });
    }
    if (catalogLangs.size) {
      for (const c of keyCalls) {
        if (hasKey(CATALOG_KEYS, c.key)) continue;
        const hint = hasKey(FILE_KEYS, c.key)
          ? "the key starts with its catalog's file name: right if the app merges each file under its name (next-intl, vue-i18n); with i18next namespaces the screen shows the key"
          : c.fallback
            ? "no catalog has this key: every language shows the default text written in the call"
            : "no catalog has this key: the screen shows the key itself (a namespace written into the key?)";
        findings.push({ file: c.file, line: c.line, text: c.key, lang: null, rule: "missing-key", level: "check", hint });
      }
    }
    const code = catalogLangs.size ? codeLiterals(files) : null;
    if (code) {
      const keyed = strings.filter((s) => s.group && s.key != null);
      const id = (file, key) => JSON.stringify([file, key]);
      // An entry written as a call or a map is read where it is written.
      const used = (s) => (s.written || (s.member ? code.names.has(`kt:${s.member}`) : keyUsed(s.key, code)));
      const unused = new Set(keyed.filter((s) => !used(s)).map((s) => id(s.file, s.key)));
      if (unused.size > keyed.length * 0.6) {
        // Most keys unnamed means the scan saw part of the app (one screen), not dead strings.
        notes.push(`${unused.size} of ${keyed.length} catalog entries are not named in the scanned code: the scan covers part of the app, so no key is marked unused. Scan the whole app to find dead strings`);
      } else {
        let hits = 0;
        for (const f of findings) {
          if (f.key == null || !unused.has(id(f.file, f.key))) continue;
          f.unused = true;
          f.hint += " · key not found in the scanned code";
          hits++;
        }
        if (unused.size) notes.push(`${unused.size} of ${keyed.length} catalog entries have a key the scanned code never names (unused, or built at run time); ${hits} findings sit on them`);
      }
    }
    for (const [lang, t] of Object.entries(tally)) {
      if (lang !== "fr" && t.counts[0] && t.counts[0] === t.counts[1]) notes.push(`${lang}: ${t.forms[0]} and ${t.forms[1]} appear equally often (${t.counts[0]} each): decide in DESIGN.md`);
    }


    const forms = Object.entries(tally).filter(([, t]) => t.counts[0] + t.counts[1] > 0);
    if (forms.length) notes.push(`address: ${forms.map(([lang, t]) => `${lang} ${t.forms[0]} ${t.counts[0]} / ${t.forms[1]} ${t.counts[1]}`).join(" · ")} (pronouns${tally.fr ? "; fr counts imperatives too" : ""})`);
    const perLang = {};
    for (const s of strings) perLang[s.lang] = (perLang[s.lang] || 0) + 1;
    const missing = [...cache].filter(([, v]) => v === null).map(([k]) => k);
    const real = missing.filter((l) => perLang[l] >= 3 || catalogLangs.has(l));
    const stray = missing.filter((l) => !real.includes(l));
    if (real.length) notes.push(`no lexicon for ${real.join(", ")}: only language-neutral rules ran; review with references/words-any.md`);
    if (stray.length) notes.push(`${stray.join(", ")}: fewer than 3 strings, probably names (a language's own name, a channel); load words-any.md only if it is a UI language`);
  }
}

report(opts, files, strings, findings, notes);
if (opts.strict && findings.some((f) => f.level === "block")) process.exit(1);
