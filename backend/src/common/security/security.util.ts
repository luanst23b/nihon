import { createHash, timingSafeEqual } from 'crypto';
import { isIP } from 'net';

/**
 * Resolves Express `trust proxy` configuration safely based on reverse proxy hops.
 * Defaults to `false` (0 hops) when unset so direct deployments cannot be spoofed via X-Forwarded-For.
 * Use 1 behind a single Nginx or cloudflared proxy, 2 behind Cloudflare + Nginx.
 */
export function resolveTrustProxy(
  raw: string | undefined = process.env.TRUST_PROXY_HOPS,
): boolean | number | string {
  const trimmed = raw?.trim();
  if (!trimmed) return false;
  const lower = trimmed.toLowerCase();
  if (lower === 'false' || lower === '0' || lower === 'off') {
    return false;
  }
  if (/^\d+$/.test(trimmed)) {
    const hops = Number(trimmed);
    return hops > 0 ? Math.min(hops, 5) : false;
  }
  return trimmed;
}

export function isValidIpLiteral(raw: string): boolean {
  return isIP(raw.trim()) !== 0;
}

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

/**
 * Verifies real magic header bytes of uploaded or Base64-encoded images
 * so spoofed HTML/SVG/scripts disguised with `.jpg`/`.png` MIME headers are rejected.
 */
export function hasValidImageMagicBytes(
  buffer: Buffer,
  declaredFormat?: string,
): boolean {
  if (!buffer || buffer.length < 12) return false;
  const fmt = declaredFormat?.toLowerCase().replace('.', '');

  const isJpeg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  const isPng =
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a;
  const isWebp =
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP';

  if (fmt === 'jpg' || fmt === 'jpeg') return isJpeg;
  if (fmt === 'png') return isPng;
  if (fmt === 'webp') return isWebp;
  return isJpeg || isPng || isWebp;
}

export function isValidImageDataUri(dataUri: string): boolean {
  const match =
    /^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=]+)$/i.exec(
      dataUri.trim(),
    );
  if (!match) return false;
  const format = match[1].toLowerCase();
  try {
    const raw = Buffer.from(match[2], 'base64');
    return hasValidImageMagicBytes(raw, format);
  } catch {
    return false;
  }
}

const INSECURE_DEV_JWT_SECRETS = new Set([
  'nihon-dev-jwt-secret-change-in-production',
  'nihon-dev-jwt-secret-fallback',
  'CHANGE_ME_RANDOM_JWT_SECRET_AT_LEAST_32_CHARS',
  'secret',
  'changeme',
]);

/**
 * Resolves JWT_SECRET and fails fast in production when missing, too short,
 * or left on a known development placeholder value.
 */
export function resolveJwtSecret(
  rawSecret: string | undefined | null,
  nodeEnv = process.env.NODE_ENV,
): string {
  const trimmed = rawSecret?.trim() || '';
  if (nodeEnv === 'production') {
    if (
      !trimmed ||
      trimmed.length < 16 ||
      INSECURE_DEV_JWT_SECRETS.has(trimmed)
    ) {
      throw new Error(
        'JWT_SECRET must be set to a strong non-default value (>= 16 chars) in production.',
      );
    }
    return trimmed;
  }
  return trimmed || 'nihon-dev-jwt-secret-fallback';
}
