import { createHmac } from 'crypto';
import type { JwtService } from '@nestjs/jwt';

jest.mock('@nestjs/throttler', () => ({
  ThrottlerGuard: class {},
}));

jest.mock('@nestjs/jwt', () => ({
  JwtService: class {},
}));

import { HaruThrottlerGuard } from './haru-throttler.guard';
import { TokenRevocationService } from './token-revocation.service';

const TEST_SECRET = 'haru-throttler-test-secret-key-minimum-32-chars';

function signHs256(
  payload: Record<string, unknown>,
  secret = TEST_SECRET,
): string {
  const header = Buffer.from(
    JSON.stringify({ alg: 'HS256', typ: 'JWT' }),
  ).toString('base64url');
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = createHmac('sha256', secret)
    .update(`${header}.${body}`)
    .digest('base64url');
  return `${header}.${body}.${sig}`;
}

function verifyHs256(
  token: string,
  secret = TEST_SECRET,
): Record<string, unknown> {
  const [header, body, sig] = token.split('.');
  if (!header || !body || !sig) throw new Error('Malformed token');
  const expected = createHmac('sha256', secret)
    .update(`${header}.${body}`)
    .digest('base64url');
  if (sig !== expected) throw new Error('Invalid signature');
  return JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as Record<
    string,
    unknown
  >;
}

describe('HaruThrottlerGuard', () => {
  function createGuard() {
    const revocation = new TokenRevocationService(undefined);
    const mockJwt = {
      verify: jest.fn((token: string) => verifyHs256(token)),
    } as unknown as JwtService;

    const guard = new HaruThrottlerGuard(
      { throttlers: [] },
      {} as never,
      {} as never,
    );
    Object.assign(guard, {
      jwtService: mockJwt,
      tokenRevocation: revocation,
    });
    return { guard, revocation };
  }

  it('extracts verified userId from Bearer JWT even before JwtAuthGuard populates req.user', async () => {
    const { guard } = createGuard();
    const token = signHs256({ sub: 'user-verified-1', iatMs: Date.now() });

    const tracker = await (
      guard as unknown as {
        getTracker(req: Record<string, unknown>): Promise<string>;
      }
    ).getTracker({
      headers: { authorization: `Bearer ${token}` },
      socket: { remoteAddress: '203.0.113.10' },
    });

    expect(tracker).toBe('u:user-verified-1');
  });

  it('rejects forged or refresh JWTs and falls back to validated client IP', async () => {
    const { guard } = createGuard();
    const forgedJwt = `${signHs256({ sub: 'victim-1' }).slice(0, -4)}AAAA`;
    const refreshJwt = signHs256({ sub: 'victim-2', typ: 'refresh' });

    const callTracker = (authHeader?: string) =>
      (
        guard as unknown as {
          getTracker(req: Record<string, unknown>): Promise<string>;
        }
      ).getTracker({
        headers: authHeader ? { authorization: authHeader } : {},
        ip: '198.51.100.77',
        socket: { remoteAddress: '198.51.100.77' },
      });

    expect(await callTracker(`Bearer ${forgedJwt}`)).toBe('ip:198.51.100.77');
    expect(await callTracker(`Bearer ${refreshJwt}`)).toBe('ip:198.51.100.77');
    expect(await callTracker(undefined)).toBe('ip:198.51.100.77');
  });

  it('falls back to client IP when the JWT has been revoked', async () => {
    const { guard, revocation } = createGuard();
    const issuedAt = Date.now() - 5000;
    const oldJwt = signHs256({ sub: 'user-revoked-1', iatMs: issuedAt });
    await revocation.revokeAllForUser('user-revoked-1', Date.now());

    const tracker = await (
      guard as unknown as {
        getTracker(req: Record<string, unknown>): Promise<string>;
      }
    ).getTracker({
      headers: { authorization: `Bearer ${oldJwt}` },
      ip: '198.51.100.88',
      socket: { remoteAddress: '198.51.100.88' },
    });

    expect(tracker).toBe('ip:198.51.100.88');
  });
});
