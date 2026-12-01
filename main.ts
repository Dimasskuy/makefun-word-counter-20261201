// Fastest Top-10 Word Counter — make.fun
// "u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4".
//
// Reads /input/<id>.in, writes /output/<id>.out with the 10 most frequent
// words, one `word count` line each, count descending, ties by word in
// byte order (a before b).
//
// A word is a maximal run of ASCII letters a-z/A-Z; every other byte
// separates words. Words compare case-insensitively, print lower case.
//
// Speed: one byte pass over the input (lowercase A-Z in place as it
// goes), words sliced out of the buffer as latin1 strings, counted in
// a Map, top 10 kept by insertion into a 10-element array (no full
// sort). No regex, no per-word toLowerCase, no clock reads — the two
// runs write the same bytes.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The top 10 [word, count] pairs of one input buffer, sorted count
// descending, then word ascending.
function top10(buf) {
  const counts = new Map();
  const n = buf.length;
  let start = -1;
  for (let i = 0; i <= n; i++) {
    let b = i < n ? buf[i] : 0;
    if (b >= 65 && b <= 90) { b |= 32; buf[i] = b; } // A-Z -> a-z, in place
    if (b >= 97 && b <= 122) {
      if (start < 0) start = i;
    } else if (start >= 0) {
      const w = buf.toString('latin1', start, i);
      counts.set(w, (counts.get(w) ?? 0) + 1);
      start = -1;
    }
  }
  const top = [];
  for (const [word, count] of counts) {
    let j = top.length;
    while (j > 0 && (top[j - 1][1] < count || (top[j - 1][1] === count && top[j - 1][0] > word))) j--;
    if (j < 10) {
      top.splice(j, 0, [word, count]);
      if (top.length > 10) top.pop();
    }
  }
  return top;
}

function main() {
  const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
  const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(O, { recursive: true });
  for (const file of readdirSync(I).sort()) {
    if (!file.endsWith('.in')) continue;
    const id = file.slice(0, -3);
    const lines = top10(readFileSync(join(I, file)))
      .map(([w, c]) => `${w} ${c}`)
      .join('\n');
    writeFileSync(join(O, `${id}.out`), lines === '' ? '' : lines + '\n');
  }
}

main();
