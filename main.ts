import { readFileSync } from 'node:fs';

const buf: Buffer = readFileSync(process.argv[2]);

const NEWLINE = 10;
const SPACE = 32;
const TAB = 9;

let write = 0;
let pendingSpace = false;
let lineStarted = false;

for (let read = 0; read < buf.length; read++) {
  const byte = buf[read];
  if (byte === NEWLINE) {
    pendingSpace = false;
    lineStarted = false;
    buf[write++] = byte;
  } else if (byte === SPACE || byte === TAB) {
    if (lineStarted) pendingSpace = true;
  } else {
    if (pendingSpace) {
      buf[write++] = SPACE;
      pendingSpace = false;
    }
    buf[write++] = byte;
    lineStarted = true;
  }
}

process.stdout.write(buf.subarray(0, write));
