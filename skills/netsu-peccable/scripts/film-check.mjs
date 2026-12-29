#!/usr/bin/env node
// Faults of a rendered film that a contact sheet hides. Needs ffmpeg and ffprobe on PATH.
//
//   node film-check.mjs film.mp4 [--holds 5.2-5.9,8-9] [--blinks 10.9-11.2] [--json]
//
// Blocking (exit 1):
//   isolated  one frame unlike both its neighbours, which look alike (an image not ready, a hidden layer)
//   blink     the whole frame turns lighter or darker for 2 to 6 frames, then the same picture comes
//             back, or those frames are empty
//   stub      the film is cut (not faded) to an empty screen for under 0.4 s at its very end
// To look at (exit 0):
//   bare      1.5 s or more with under 6 % of the frame that is not its ground (a lone line of text)
//   late      nothing strong changes in the first 0.5 s
//   still     1 s or more with no visible change; over 10 % of the film still, or 30 % of one second
// --holds and --blinks name what the shot list chose; those spans are left out; "none" is accepted.
// Ideas and thresholds from norwelltw/ui-motion 3.0.0 (MIT), written again here.
// Exit 2: bad arguments, no ffmpeg, or a file that cannot be read.
import { spawnSync } from 'node:child_process';

const W = 96, H = 54, SIZE = W * H;
const BARE = 6, NEAR = 30, BARE_FOR = 1.5, STILL_FOR = 1, LEVEL = 12;

const fail = (text) => { console.error(`film-check: ${text}`); process.exit(2); };

function run(bin, args) {
  const r = spawnSync(bin, args, { maxBuffer: 2 ** 31 - 1 });
  if (r.error) fail(r.error.code === 'ENOENT' ? `${bin} is not on PATH` : r.error.message);
  if (r.status !== 0) fail(`${bin}: ${r.stderr.toString().trim().split('\n').pop()}`);
  return r.stdout;
}

function frames(path, filter, format, bytes) {
  const raw = run('ffmpeg', ['-nostdin', '-v', 'error', '-i', path, '-an', '-vf', filter, '-fps_mode', 'passthrough', '-f', 'rawvideo', '-pix_fmt', format, '-']);
  const out = [];
  for (let i = 0; i + bytes <= raw.length; i += bytes) out.push(raw.subarray(i, i + bytes));
  return out;
}

const spans = (text) => (text === 'none' ? '' : text ?? '').split(',').filter(Boolean).map((s) => {
  const m = s.trim().match(/^(\d+(?:\.\d+)?)-(\d+(?:\.\d+)?)$/);
  if (!m) fail(`"${s}" is not a span such as 5.2-5.9`);
  return [Number(m[1]), Number(m[2])];
});
const inside = (t, list) => list.some(([a, b]) => t >= a - 0.05 && t <= b + 0.05);
const median = (x) => (x.length ? [...x].sort((a, b) => a - b)[x.length >> 1] : 0);
const mean = (f) => f.reduce((s, v) => s + v, 0) / f.length;
const flat = (p) => Math.max(...p) - Math.min(...p) < 8;

function gap(a, b) {
  let s = 0;
  for (let i = 0; i < SIZE; i++) s += Math.abs(a[i] - b[i]);
  return s / SIZE;
}

function changed(a, b) {
  let n = 0;
  for (let i = 0; i < SIZE; i++) if (Math.abs(a[i] - b[i]) > LEVEL) n++;
  return (100 * n) / SIZE;
}

function isolated(f, step, fps) {
  const out = [];
  for (let k = 1; k < f.length - 1; k++) {
    const jump = Math.min(step[k - 1], step[k]);
    const around = [...step.slice(Math.max(0, k - 7), k - 1), ...step.slice(k + 1, k + 7)];
    if (jump > 3 && jump > 2 * gap(f[k - 1], f[k + 1]) && jump > 2 * median(around)) out.push(k / fps);
  }
  return out;
}

/** The picture before frame k is the one that comes back at frame k + n. */
const returns = (f, k, n) => gap(f[k - 1], f[k + n]) < 0.5 * Math.min(gap(f[k - 1], f[k]), gap(f[k + n - 1], f[k + n]));

function blinks(f, fps) {
  const light = f.map(mean), out = [];
  for (let k = 1; k < f.length - 2; k++) {
    for (let n = 2; n <= Math.min(6, f.length - 1 - k); n++) {
      const a = light[k - 1], b = light[k + n], middle = light.slice(k, k + n);
      const far = Math.max(5, 0.25 * Math.max(a, b, ...middle));
      const up = Math.min(...middle) - Math.max(a, b) > far, down = Math.min(a, b) - Math.max(...middle) > far;
      const back = Math.abs(a - b) < far / 2 && returns(f, k, n);
      if ((up || down) && (back || f.slice(k, k + n).every(flat))) { out.push({ at: k / fps, frames: n }); k += n; break; }
    }
  }
  return out;
}

function stub(f, fps) {
  let n = 0;
  while (n < f.length && flat(f[f.length - 1 - n])) n++;
  const last = f.length - 1 - n;
  if (n === 0 || last < 1 || n >= 0.4 * fps) return 0;
  const cut = gap(f[last], f[last + 1]);
  return cut > 3 && gap(f[last - 1], f[last]) < 0.5 * cut ? n : 0;
}

/** Percent of an RGB picture further than NEAR, on one channel, from its most common colour. */
function filled(p) {
  const bins = new Map();
  for (let i = 0; i < p.length; i += 3) {
    const key = ((p[i] >> 4) << 8) | ((p[i + 1] >> 4) << 4) | (p[i + 2] >> 4);
    const bin = bins.get(key) ?? [0, 0, 0, 0];
    bin[0]++; bin[1] += p[i]; bin[2] += p[i + 1]; bin[3] += p[i + 2];
    bins.set(key, bin);
  }
  const [n, ...sum] = [...bins.values()].reduce((a, b) => (b[0] > a[0] ? b : a));
  const ground = sum.map((s) => s / n);
  let other = 0;
  for (let i = 0; i < p.length; i += 3) if (ground.some((c, j) => Math.abs(p[i + j] - c) > NEAR)) other++;
  return (300 * other) / p.length;
}

const share = (flags) => (flags.length ? Math.round((100 * flags.filter(Boolean).length) / flags.length) : 0);

function runs(flags, rate, least) {
  const out = [];
  let from = -1;
  [...flags, false].forEach((on, i) => {
    if (on && from < 0) from = i;
    if (!on && from >= 0) {
      if ((i - from) / rate >= least) out.push([from / rate, i / rate]);
      from = -1;
    }
  });
  return out;
}

function options(argv) {
  const o = { json: false };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--json') o.json = true;
    else if (argv[i] === '--holds' || argv[i] === '--blinks') {
      if (argv[i + 1] === undefined) fail(`${argv[i]} needs its spans`);
      o[argv[i].slice(2)] = argv[++i];
    } else if (argv[i].startsWith('--')) fail(`unknown option ${argv[i]}`);
    else if (o.path) fail('one film at a time');
    else o.path = argv[i];
  }
  if (!o.path) fail('usage: node film-check.mjs film.mp4 [--holds 5.2-5.9] [--blinks 10.9-11.2] [--json]');
  return o;
}

const o = options(process.argv.slice(2));
const holds = spans(o.holds), meant = spans(o.blinks);
const rate = run('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=avg_frame_rate', '-of', 'csv=p=0', o.path]).toString().trim();
const [num, den = 1] = rate.split(/[,\s]/)[0].split('/').map(Number);
const fps = num / den;
if (!(fps > 0)) fail(`no frame rate read in ${o.path}`);
const f = frames(o.path, `scale=${W}:${H}:flags=area,format=gray`, 'gray', SIZE);
if (f.length < 3) fail(`fewer than three frames read in ${o.path}`);
const step = f.slice(1).map((p, i) => gap(f[i], p));
const moved = f.slice(1).map((p, i) => changed(f[i], p));
const cover = frames(o.path, 'fps=2,scale=160:90:flags=area,format=rgb24', 'rgb24', 160 * 90 * 3).map(filled);
const round = (x) => Math.round(x * 1000) / 1000;

const blocking = {
  isolated: isolated(f, step, fps).filter((t) => !inside(t, meant)).map(round),
  blinks: blinks(f, fps).filter((b) => !inside(b.at, meant)).map((b) => ({ ...b, at: round(b.at) })),
  stub: inside(f.length / fps, meant) ? 0 : stub(f, fps),
};
const lag = Math.max(1, Math.round(fps * 0.1));
const quiet = f.slice(lag).map((p, i) => changed(f[i], p) < 0.05 && !inside((i + lag) / fps, holds));
const perSecond = Array.from({ length: Math.ceil(quiet.length / fps) }, (_, s) => share(quiet.slice(Math.round(s * fps), Math.round((s + 1) * fps))));
const strong = moved.findIndex((x) => x > 2);
const look = {
  bare: runs(cover.map((c, i) => c < BARE && !inside(i / 2, holds)), 2, BARE_FOR),
  still: runs(quiet, fps, STILL_FOR).map((r) => r.map(round)),
  stillShare: share(quiet),
  stillSeconds: perSecond.flatMap((p, s) => (p > 30 ? [{ second: s, percent: p }] : [])),
  firstChange: strong < 0 ? null : round((strong + 1) / fps),
  covered: Math.round(median(cover)),
};
const bad = blocking.isolated.length + blocking.blinks.length + (blocking.stub ? 1 : 0);

if (o.json) console.log(JSON.stringify({ frames: f.length, fps: round(fps), blocking, look }, null, 2));
else {
  console.log(`${o.path}: ${f.length} frames at ${round(fps)} fps, the picture covers ${look.covered} % of the frame (median)`);
  blocking.isolated.forEach((t) => console.log(`BLOCKING isolated frame at ${t} s`));
  blocking.blinks.forEach((b) => console.log(`BLOCKING blink of ${b.frames} frames at ${b.at} s; if it is the idea, pass --blinks`));
  if (blocking.stub) console.log(`BLOCKING the film is cut to an empty screen for its last ${blocking.stub} frame(s); if it is the idea, pass --blinks up to the film's end`);
  look.bare.forEach(([a, b]) => console.log(`look: bare from ${a} to ${b} s: go closer, set the words larger, or give the picture its second element`));
  look.still.forEach(([a, b]) => console.log(`look: nothing changes from ${a} to ${b} s`));
  if (look.stillShare > 10) console.log(`look: ${look.stillShare} % of the film does not move (10 at most)`);
  look.stillSeconds.forEach((s) => console.log(`look: second ${s.second} to ${s.second + 1} is ${s.percent} % still (30 at most)`));
  if (look.firstChange === null || look.firstChange > 0.5) console.log(`look: the first strong change comes at ${look.firstChange ?? 'no time'} s`);
  console.log(bad ? `${bad} blocking` : 'no blocking fault');
}
process.exit(bad ? 1 : 0);
