// News-image entry (Node 22, standard library only): the image is the
// entry.png committed beside this file (rendered at build time by
// draw_image.py), and this program copies it to /output/entry.png.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The gate takes a whole PNG or JPEG of at most 1 MiB and 1024 by 1024
// pixels; this program reports on stderr each limit entry.png is past, so a
// local run shows it before submitting (the gate itself still decides).
import { copyFileSync, fstatSync, openSync, readSync, closeSync } from "node:fs";
import { join } from "node:path";

const src = new URL("./entry.png", import.meta.url);
const dest = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.png");
copyFileSync(src, dest);

// ---- gate-limit self-check (PNG/JPEG size read from the first bytes) ----
function pictureSize(b) {
  const u16 = (at) => (b[at] << 8) | b[at + 1];
  const u32 = (at) => ((b[at] << 24) | (b[at + 1] << 16) | (b[at + 2] << 8) | b[at + 3]) >>> 0;
  const png = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length >= 24 && png.every((v, i) => b[i] === v)) {
    return { width: u32(16), height: u32(20) };
  }
  if (b.length < 3 || b[0] !== 0xff || b[1] !== 0xd8 || b[2] !== 0xff) return null;
  let at = 2;
  while (at + 9 <= b.length && b[at] === 0xff) {
    const m = b[at + 1];
    if (m === 0xff) at += 1;
    else if (m === 0x01 || (m >= 0xd0 && m <= 0xd8)) at += 2;
    else if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
      return { width: u16(at + 7), height: u16(at + 5) };
    } else if (m === 0xd9 || m === 0xda) return null;
    else at += 2 + u16(at + 2);
  }
  return null;
}

const fd = openSync(src, "r");
let bytes;
let head;
try {
  bytes = fstatSync(fd).size;
  head = Buffer.alloc(Math.min(bytes, 4 * 1024 * 1024));
  head = head.subarray(0, readSync(fd, head, 0, head.length, 0));
} finally {
  closeSync(fd);
}
const size = pictureSize(head);
const problems = [];
if (bytes > 1048576) problems.push(`entry.png is ${bytes.toLocaleString("en-US")} bytes (max 1,048,576)`);
if (size === null) problems.push("entry.png is neither a PNG nor a JPEG whose size can be read");
else if (size.width > 1024 || size.height > 1024) {
  problems.push(`entry.png is ${size.width}x${size.height} pixels (max 1024x1024)`);
}
if (problems.length > 0) {
  for (const p of problems) console.error(`main.ts: gate refuses entry.png: ${p}`);
  process.exit(1);
}
console.log(`copied entry.png (${bytes.toLocaleString("en-US")} bytes, ${size.width}x${size.height}) to ${dest}`);
