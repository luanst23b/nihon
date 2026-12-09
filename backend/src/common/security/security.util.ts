import { createHash, timingSafeEqual } from 'crypto';

/**
 * Constant-time string comparison using SHA-256 digests so even strings
 * of different lengths do not leak secret length or timing side channels.
 */
export function timingSafeCompare(
  actual: string | undefined | null,
  expected: string | undefined | null,
): boolean {
  if (!actual || !expected) {
    return false;
  }
  const actualDigest = createHash('sha256').update(actual, 'utf8').digest();
  const expectedDigest = createHash('sha256').update(expected, 'utf8').digest();
  return timingSafeEqual(actualDigest, expectedDigest);
}

/**
 * Strips potentially dangerous HTML/script angle brackets and trims user-supplied text.
 */
export function sanitizePlainText(value: string): string {
  return value.replace(/[<>]/g, '').trim();
}

export const ALLOWED_UPLOAD_EXT_TO_MIMES: Record<string, string[]> = {
  '.jpg': ['image/jpeg', 'image/pjpeg'],
  '.jpeg': ['image/jpeg', 'image/pjpeg'],
  '.png': ['image/png'],
  '.webp': ['image/webp'],
  '.mp3': ['audio/mpeg', 'audio/mp3'],
  '.m4a': ['audio/mp4', 'audio/x-m4a'],
  '.ogg': ['audio/ogg'],
  '.wav': ['audio/wav', 'audio/x-wav'],
};

export function isSafeUploadFile(ext: string, mimetype: string): boolean {
  const normalizedExt = ext.toLowerCase();
  const allowedMimes = ALLOWED_UPLOAD_EXT_TO_MIMES[normalizedExt];
  if (!allowedMimes) {
    return false;
  }
  return allowedMimes.includes(mimetype.toLowerCase());
}
