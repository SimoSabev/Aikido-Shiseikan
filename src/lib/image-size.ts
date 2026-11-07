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

/** RIFF/WEBP: lossy (VP8), lossless (VP8L) and extended (VP8X) headers. */
function webpSize(b: Buffer): ImageSize | null {
  if (b.length < 30 || b.toString("ascii", 0, 4) !== "RIFF" || b.toString("ascii", 8, 12) !== "WEBP") return null;
  const chunk = b.toString("ascii", 12, 16);
  if (chunk === "VP8X") return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
  if (chunk === "VP8L") {
    const bits = b.readUInt32LE(21);
    return { width: 1 + (bits & 0x3fff), height: 1 + ((bits >> 14) & 0x3fff) };
  }
  if (chunk === "VP8 ") return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
  return null;
}

/** EXIF orientation (1 to 8) from an APP1 segment, or 1. Values 5 to 8 turn the picture a quarter. */
function exifOrientation(b: Buffer, start: number, end: number): number {
  if (b.toString("ascii", start, start + 4) !== "Exif") return 1;
  const tiff = start + 6;
  const little = b.toString("ascii", tiff, tiff + 2) === "II";
  const u16 = (o: number) => (little ? b.readUInt16LE(o) : b.readUInt16BE(o));
  const u32 = (o: number) => (little ? b.readUInt32LE(o) : b.readUInt32BE(o));
  const ifd = tiff + u32(tiff + 4);
  if (ifd + 2 > end) return 1;
  for (let k = 0, n = u16(ifd); k < n; k++) {
    const entry = ifd + 2 + k * 12;
    if (entry + 12 > end) return 1;
    if (u16(entry) === 0x0112) return u16(entry + 8);
  }
  return 1;
}

/** Walks JPEG segments to the first start-of-frame marker, reading the EXIF orientation on the way. */
function jpegSize(b: Buffer): ImageSize | null {
  if (b.length < 4 || b.readUInt16BE(0) !== 0xffd8) return null;
  let orientation = 1;
  let i = 2;
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) return null;
    const marker = b[i + 1];
    const length = b.readUInt16BE(i + 2);
    if (marker === 0xe1) orientation = exifOrientation(b, i + 4, Math.min(b.length, i + 2 + length));
    const isFrame = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
    if (isFrame) {
      const height = b.readUInt16BE(i + 5);
      const width = b.readUInt16BE(i + 7);
      return orientation >= 5 ? { width: height, height: width } : { width, height };
    }
    i += 2 + length;
  }
  return null;
}

const cache = new Map<string, ImageSize | null>();

/**
 * Pixel size of a file under /public (PNG, JPEG or WebP) as it is displayed, or null: a phone
 * photo saved sideways with an EXIF orientation reports its upright size. Lets post images
 * reserve their space and pick their widths.
 */
export function publicImageSize(src: string): ImageSize | null {
  // Only files under public/media: no step up a folder, no backslash (a Windows separator).
  if (!src.startsWith("/media/") || src.includes("..") || src.includes("\\")) return null;
  const cached = cache.get(src);
  if (cached !== undefined) return cached;

  let size: ImageSize | null = null;
  let fd: number | null = null;
  try {
    fd = openSync(join(process.cwd(), "public", src), "r");
    const head = Buffer.alloc(HEAD_BYTES);
    const bytes = head.subarray(0, readSync(fd, head, 0, HEAD_BYTES, 0));
    size = pngSize(bytes) ?? jpegSize(bytes) ?? webpSize(bytes);
  } catch {
    // A missing or unreadable file, or a header cut short: no size, the figure just reserves none.
    size = null;
  } finally {
    if (fd !== null) closeSync(fd);
  }
  // In development the admin may add or replace a file at any time, so only production caches.
  if (process.env.NODE_ENV === "production") cache.set(src, size);
  return size;
}
