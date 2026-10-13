import "server-only";
import { closeSync, openSync, readSync } from "node:fs";
import { join } from "node:path";

export interface ImageSize {
  width: number;
  height: number;
}

const HEAD_BYTES = 262_144;

function pngSize(b: Buffer): ImageSize | null {
  if (b.length < 24 || b.readUInt32BE(0) !== 0x89504e47) return null;
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
}

/** Walks JPEG segments until the first start-of-frame marker. */
function jpegSize(b: Buffer): ImageSize | null {
  if (b.length < 4 || b.readUInt16BE(0) !== 0xffd8) return null;
  let i = 2;
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) return null;
    const marker = b[i + 1];
    const isFrame = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
    if (isFrame) return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
    i += 2 + b.readUInt16BE(i + 2);
  }
  return null;
}

const cache = new Map<string, ImageSize | null>();

/** Pixel size of a file under /public (PNG or JPEG), or null. Lets post images reserve their space. */
export function publicImageSize(src: string): ImageSize | null {
  if (!src.startsWith("/media/")) return null;
  const cached = cache.get(src);
  if (cached !== undefined) return cached;

  let size: ImageSize | null = null;
  try {
    const fd = openSync(join(process.cwd(), "public", src), "r");
    try {
      const head = Buffer.alloc(HEAD_BYTES);
      const read = readSync(fd, head, 0, HEAD_BYTES, 0);
      const bytes = head.subarray(0, read);
      size = pngSize(bytes) ?? jpegSize(bytes);
    } finally {
      closeSync(fd);
    }
  } catch {
    size = null;
  }
  cache.set(src, size);
  return size;
}
