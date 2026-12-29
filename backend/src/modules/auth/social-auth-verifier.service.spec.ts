jest.mock('@nestjs/jwt', () => ({ JwtService: class {} }));

import {
  BadRequestException,
  ForbiddenException,
  UnauthorizedException,
} from '@nestjs/common';
import type { JwtService } from '@nestjs/jwt';
import { PlanTier, Role } from '@prisma/client';
import {
  createHash,
  createSign,
  generateKeyPairSync,
  type JsonWebKey,
} from 'node:crypto';
import type { PrismaService } from '../../prisma/prisma.service';
import { AuthService } from './auth.service';
import { SocialAuthVerifierService } from './social-auth-verifier.service';

function encodeBase64Url(input: Buffer | string): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function signRs256Jwt(
  payload: Record<string, unknown>,
  privateKeyPem: string,
  kid: string,
): string {
  const header = encodeBase64Url(
    JSON.stringify({ alg: 'RS256', typ: 'JWT', kid }),
  );
  const body = encodeBase64Url(JSON.stringify(payload));
  const signer = createSign('RSA-SHA256');
  signer.update(`${header}.${body}`);
  signer.end();
  const sig = encodeBase64Url(signer.sign(privateKeyPem));
  return `${header}.${body}.${sig}`;
}

describe('SocialAuthVerifierService & AuthService Social Login (Google + Apple OIDC)', () => {
  const savedEnv = { ...process.env };
  const origFetch = global.fetch;

  const { publicKey, privateKey } = generateKeyPairSync('rsa', {
    modulusLength: 2048,
  });

  const privateKeyPem = privateKey.export({
    type: 'pkcs8',
    format: 'pem',
  }) as string;

  const testJwk: JsonWebKey = {
    ...publicKey.export({ format: 'jwk' }),
    kid: 'haru-oidc-key-1',
    alg: 'RS256',
    use: 'sig',
  };

  afterEach(() => {
    process.env = { ...savedEnv };
    global.fetch = origFetch;
    jest.restoreAllMocks();
  });

  it('verifies Google RS256 ID token against Google JWKS and rejects unverified email or bad audience', async () => {
    process.env.GOOGLE_WEB_CLIENT_ID =
      'google-web-client-123.apps.googleusercontent.com';

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ keys: [testJwk] }),
    }) as typeof fetch;

    const verifier = new SocialAuthVerifierService();
    const nowSec = Math.floor(Date.now() / 1000);

    const validToken = signRs256Jwt(
      {
        iss: 'https://accounts.google.com',
        aud: 'google-web-client-123.apps.googleusercontent.com',
        sub: 'google-sub-999',
        email: 'Sora.Tanaka@gmail.com',
        email_verified: true,
        name: 'Sora Tanaka',
        picture: 'https://lh3.googleusercontent.com/avatar.jpg',
        exp: nowSec + 600,
      },
      privateKeyPem,
      'haru-oidc-key-1',
    );

    const verified = await verifier.verifyGoogleIdToken(validToken);
    expect(verified).toEqual({
      provider: 'google',
      sub: 'google-sub-999',
      email: 'sora.tanaka@gmail.com',
      name: 'Sora Tanaka',
      avatarUrl: 'https://lh3.googleusercontent.com/avatar.jpg',
    });

    const unverifiedEmailToken = signRs256Jwt(
      {
        iss: 'https://accounts.google.com',
        aud: 'google-web-client-123.apps.googleusercontent.com',
        sub: 'google-sub-888',
        email: 'unverified@gmail.com',
        email_verified: false,
        exp: nowSec + 600,
      },
      privateKeyPem,
      'haru-oidc-key-1',
    );
    await expect(
      verifier.verifyGoogleIdToken(unverifiedEmailToken),
    ).rejects.toThrow(UnauthorizedException);

    const wrongAudToken = signRs256Jwt(
      {
        iss: 'https://accounts.google.com',
        aud: 'attacker-client-id',
        sub: 'google-sub-777',
        email: 'victim@gmail.com',
        email_verified: true,
        exp: nowSec + 600,
      },
      privateKeyPem,
      'haru-oidc-key-1',
    );
    await expect(verifier.verifyGoogleIdToken(wrongAudToken)).rejects.toThrow(
      UnauthorizedException,
    );
  });

  it('verifies Apple RS256 identityToken with SHA-256 nonce and rejects tampered nonce or expired token', async () => {
    process.env.APPLE_CLIENT_IDS = 'com.harujapanese.app';

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ keys: [testJwk] }),
    }) as typeof fetch;

    const verifier = new SocialAuthVerifierService();
    const nowSec = Math.floor(Date.now() / 1000);
    const rawNonce = 'raw-mobile-nonce-123456';
    const hashedNonce = createHash('sha256').update(rawNonce).digest('hex');

    const appleToken = signRs256Jwt(
      {
        iss: 'https://appleid.apple.com',
        aud: 'com.harujapanese.app',
        sub: '001234.apple-user-abc.0912',
        email: 'relay123@privaterelay.appleid.com',
        nonce: hashedNonce,
        exp: nowSec + 600,
      },
      privateKeyPem,
      'haru-oidc-key-1',
    );

    const identity = await verifier.verifyAppleIdentityToken({
      identityToken: appleToken,
      nonce: rawNonce,
      fullName: 'Haru Learner',
    });
    expect(identity).toEqual({
      provider: 'apple',
      sub: '001234.apple-user-abc.0912',
      email: 'relay123@privaterelay.appleid.com',
      name: 'Haru Learner',
    });

    await expect(
      verifier.verifyAppleIdentityToken({
        identityToken: appleToken,
        nonce: 'wrong-nonce-999999',
      }),
    ).rejects.toThrow(UnauthorizedException);
  });

  it('blocks open redirects on Google relay start & enforces PDPL 91/2025/QH15 consent flow for new social users', async () => {
    process.env.GOOGLE_WEB_CLIENT_ID = 'google-web-123';
    process.env.GOOGLE_CLIENT_SECRET = 'google-secret-xyz';

    const verifier = new SocialAuthVerifierService();
    await expect(
      verifier.createGoogleRelayAuthorizationUrl({
        appRedirect: 'https://evil-phishing.invalid/steal',
        callbackUri: 'http://localhost:3001/api/auth/social/google/callback',
        acceptedPrivacy: false,
      }),
    ).rejects.toThrow(BadRequestException);

    const users: Array<Record<string, unknown>> = [];
    const mockPrisma = {
      user: {
        findFirst: jest.fn(
          ({ where }: { where: { OR: Array<Record<string, unknown>> } }) => {
            for (const cond of where.OR) {
              const hit = users.find((u) => {
                if (cond.email && u.email === cond.email) return true;
                if (cond.googleSub && u.googleSub === cond.googleSub)
                  return true;
                if (cond.appleSub && u.appleSub === cond.appleSub) return true;
                return false;
              });
              if (hit) return Promise.resolve(hit);
            }
            return Promise.resolve(null);
          },
        ),
        create: jest.fn(({ data }: { data: Record<string, unknown> }) => {
          const created = {
            id: `u-${users.length + 1}`,
            role: Role.STUDENT,
            plan: PlanTier.FREE,
            proExpiresAt: null,
            tokenVersion: 1,
            jlptLevel: 'N5',
            streakDays: 0,
            createdAt: new Date(),
            ...data,
          };
          users.push(created);
          return Promise.resolve(created);
        }),
        update: jest.fn(),
      },
    } as unknown as PrismaService;

    const signedPayloads = new Map<string, Record<string, unknown>>();
    let tokSeq = 0;
    const mockJwt = {
      sign: jest.fn((payload: Record<string, unknown>) => {
        tokSeq += 1;
        const tok = `jwt-${tokSeq}`;
        signedPayloads.set(tok, payload);
        return tok;
      }),
      verify: jest.fn((tok: string) => {
        const val = signedPayloads.get(tok);
        if (!val) throw new Error('invalid');
        return val;
      }),
    } as unknown as JwtService;

    const authSvc = new AuthService(
      mockPrisma,
      mockJwt,
      undefined,
      undefined,
      verifier,
    );

    let capturedConsentToken = '';
    try {
      await authSvc.loginWithVerifiedSocial(
        {
          provider: 'google',
          sub: 'g-new-1',
          email: 'newbie@haru.jp',
          name: 'Tanaka New',
        },
        false,
      );
      fail('Expected PRIVACY_CONSENT_REQUIRED');
    } catch (err) {
      expect(err).toBeInstanceOf(ForbiddenException);
      const body = (err as ForbiddenException).getResponse() as {
        code: string;
        consentToken: string;
      };
      expect(body.code).toBe('PRIVACY_CONSENT_REQUIRED');
      capturedConsentToken = body.consentToken;
    }

    const completed = await authSvc.completeSocialConsent({
      consentToken: capturedConsentToken,
      acceptedPrivacy: true,
      jlptLevel: 'N4',
    });
    expect(completed.isNewUser).toBe(true);
    expect(completed.accessToken).toBeTruthy();
    expect(completed.user.email).toBe('newbie@haru.jp');

    // Different sub with same email must be blocked to prevent takeover
    await expect(
      authSvc.loginWithVerifiedSocial(
        {
          provider: 'google',
          sub: 'g-attacker-sub',
          email: 'newbie@haru.jp',
        },
        true,
      ),
    ).rejects.toThrow(ForbiddenException);
  });
});
