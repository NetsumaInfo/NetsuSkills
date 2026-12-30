#!/usr/bin/env node
// Draws the starting point of ONE direction for a new interface (references/new-ui.md §4): a model
// asked for something different lands on the same difference each time, so the start is drawn, not chosen.
// Usage: node draw.mjs [--keep "ground=dark neutral, one accent"]… [--only source]   Node 18 or later; writes nothing.
import { randomInt } from 'node:crypto';
import { pathToFileURL } from 'node:url';

export const AXES = {
  source: [
    'the tool the users had before this product', 'a paper the users fill in, sign or hand over', 'the machine or instrument they work beside',
    'the place where they use it, at the hour they use it', 'the packaging or label of what they handle', 'the signs on the walls of that trade',
    'the notebook, log or ledger of the most careful of them', 'the material the product deals with',
  ],
  structure: [
    'one long list that is the whole product', 'the object itself in the middle, its facts around it', 'time as the main axis',
    'two panes that answer each other', 'one question at a time, full width', 'a dense table that opens in place',
    'a map or plan of the real thing', 'the last state first, everything else behind it',
  ],
  ground: [
    'light neutral, one accent', 'dark neutral, one accent', 'two-tone: ink and accent are one colour', 'one section owns a strong flat colour',
    'flat loud colours, one a section', 'neutral that steps back, photos carry the colour',
  ],
  type: ['grotesque', 'humanist sans', 'wide sans', 'condensed for figures and titles, a plain sans for the rest', 'slab for titles', 'serif for reading, sans for controls'],
  density: ['compact', 'comfortable', 'compact data in wide margins'],
  strong: ['size of one figure or word', 'one image', 'one line that structures the page', 'the state colour, and no other', 'the empty space around one thing', 'the row or object under the hand'],
};

/** One value for each axis; `keep` stays as it is. */
export function draw(keep = {}, pick = randomInt) {
  return Object.fromEntries(Object.entries(AXES).map(([axis, all]) => [axis, keep[axis] ?? all[pick(all.length)]]));
}

/** `--keep "axis=value"` pairs, and the one axis to print; throws on an unknown axis or an empty value. */
export function asked(args) {
  const keep = {};
  let only;
  for (let i = 0; i < args.length; i += 2) {
    if (args[i] === '--only' && args[i + 1] in AXES) {
      only = args[i + 1];
      continue;
    }
    const [axis, ...rest] = (args[i + 1] ?? '').split('=');
    const value = rest.join('=').trim();
    if (args[i] !== '--keep' || !(axis in AXES) || !value) throw new Error(`usage: draw.mjs [--keep "axis=value"]… [--only axis], axis one of ${Object.keys(AXES).join(', ')}`);
    keep[axis] = value;
  }
  return { keep, only };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const { keep, only } = asked(process.argv.slice(2));
    for (const [axis, value] of Object.entries(draw(keep))) if (!only || axis === only) console.log(`${axis}: ${value}`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
