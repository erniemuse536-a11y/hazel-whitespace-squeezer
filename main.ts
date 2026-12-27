// Whitespace squeezer: one in-place pass over the file bytes.
// Runs of spaces/tabs collapse to one space; each line is trimmed;
// empty lines stay empty; no trailing newline is added.
import { readFileSync } from 'node:fs';

const b = readFileSync(process.argv[2]);
let w = 0;
let pending = false; // emit one space before the next non-space byte
let lineStart = true;
for (let i = 0; i < b.length; i++) {
  const c = b[i];
  if (c === 10) {
    pending = false;
    lineStart = true;
    b[w++] = 10;
    continue;
  }
  if (c === 32 || c === 9) {
    if (!lineStart) pending = true;
    continue;
  }
  if (pending) {
    b[w++] = 32;
    pending = false;
  }
  lineStart = false;
  b[w++] = c;
}
process.stdout.write(b.subarray(0, w));
