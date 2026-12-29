import {
  BadRequestException,
  Injectable,
  Logger,
  Optional,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import {
  createHash,
  createPublicKey,
  randomBytes,
  randomUUID,
  verify as cryptoVerify,
} from 'node:crypto';
import { RedisService } from '../../common/redis/redis.service';

export type SocialProvider = 'google' | 'apple';

export interface VerifiedSocialIdentity {
  provider: SocialProvider;
  sub: string;
  email: string;
  name?: string;
  avatarUrl?: string;
}

interface JwkKey {
  kty?: string;
  kid?: string;
  alg?: string;
  use?: string;
  n?: string;
  e?: string;
}

interface JwksCacheEntry {
  keys: JwkKey[];
  expiresAt: number;
}

interface RelayStateRecord {
  appRedirect: string;
  redirectUri: string;
  codeVerifier: string;
  acceptedPrivacy: boolean;
  expiresAt: number;
}

interface ExchangeTicketRecord {
  identity: VerifiedSocialIdentity;
  acceptedPrivacy: boolean;
  expiresAt: number;
}

const GOOGLE_JWKS_URL = 'https://www.googleapis.com/oauth2/v3/certs';
const APPLE_JWKS_URL = 'https://appleid.apple.com/auth/keys';
const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token';
const JWKS_TTL_MS = 30 * 60_000;
const RELAY_TTL_MS = 5 * 60_000;
const TICKET_TTL_MS = 60_000;

function parseCsvList(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

function base64UrlDecode(segment: string): Buffer {
  const padded = segment.replace(/-/g, '+').replace(/_/g, '/');
  const mod = padded.length % 4;
  const pad = mod === 0 ? '' : '='.repeat(4 - mod);
  return Buffer.from(padded + pad, 'base64');
}

function sha256Base64Url(input: string): string {
  return createHash('sha256')
    .update(input)
    .digest('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function sha256Hex(input: string): string {
  return createHash('sha256').update(input).digest('hex');
}

function readClaimString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

@Injectable()
export class SocialAuthVerifierService {
  private readonly logger = new Logger(SocialAuthVerifierService.name);
  private readonly jwksCache = new Map<string, JwksCacheEntry>();
  private readonly relayStates = new Map<string, RelayStateRecord>();
  private readonly exchangeTickets = new Map<string, ExchangeTicketRecord>();

  constructor(@Optional() private readonly redis?: RedisService) {}

  getAllowedGoogleAudiences(): string[] {
    const combined = [
      ...parseCsvList(this.getEnv('GOOGLE_CLIENT_IDS')),
      ...parseCsvList(this.getEnv('GOOGLE_WEB_CLIENT_ID')),
      ...parseCsvList(this.getEnv('GOOGLE_IOS_CLIENT_ID')),
      ...parseCsvList(this.getEnv('GOOGLE_ANDROID_CLIENT_ID')),
    ];
    return Array.from(new Set(combined));
  }

  getAllowedAppleAudiences(): string[] {
    const fromEnv = [
      ...parseCsvList(this.getEnv('APPLE_CLIENT_IDS')),
      ...parseCsvList(this.getEnv('APPLE_SERVICES_ID')),
      'com.harujapanese.app',
    ];
    if (
      this.getEnv('ALLOW_EXPO_GO_APPLE_AUD') === 'true' ||
      this.getEnv('NODE_ENV') !== 'production'
    ) {
      fromEnv.push('host.exp.Exponent');
    }
    return Array.from(new Set(fromEnv));
  }

  getPublicSocialConfig() {
    const googleWebClientId = this.getEnv('GOOGLE_WEB_CLIENT_ID') || null;
    const googleAudiences = this.getAllowedGoogleAudiences();
    const googleRelayConfigured = Boolean(
      googleWebClientId && this.getEnv('GOOGLE_CLIENT_SECRET'),
    );
    const backendPublic = (this.getEnv('BACKEND_PUBLIC_URL') || '').replace(
      /\/+$/,
      '',
    );
    const googleRelayStartUrl =
      googleRelayConfigured && /^https:\/\//i.test(backendPublic)
        ? `${backendPublic}/api/auth/social/google/start`
        : null;
    return {
      googleEnabled: googleAudiences.length > 0,
      googleRelayEnabled: googleRelayConfigured,
      googleWebClientId,
      googleRelayStartUrl,
      appleEnabled: true,
    };
  }

  isAllowedAppRedirect(rawUrl: string): boolean {
    const trimmed = rawUrl.trim();
    if (!trimmed || trimmed.length > 512) return false;
    if (/^(haru|exp|exps):\/\//i.test(trimmed)) {
      return true;
    }
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        return false;
      }
      const frontendUrls = parseCsvList(this.getEnv('FRONTEND_URL'));
      const allowedOrigins = new Set(
        frontendUrls
          .map((u) => {
            try {
              return new URL(u).origin;
            } catch {
              return '';
            }
          })
          .filter(Boolean),
      );
      const backendPublicRaw = this.getEnv('BACKEND_PUBLIC_URL');
      if (backendPublicRaw) {
        try {
          const ownOrigin = new URL(backendPublicRaw).origin;
          if (
            parsed.origin === ownOrigin &&
            parsed.pathname.startsWith('/api/legal/account-deletion')
          ) {
            return true;
          }
        } catch {
          // Ignore malformed BACKEND_PUBLIC_URL
        }
      }
      if (
        this.getEnv('NODE_ENV') !== 'production' &&
        (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')
      ) {
        return true;
      }
      return allowedOrigins.has(parsed.origin);
    } catch {
      return false;
    }
  }

  async verifyGoogleAuth(params: {
    idToken?: string;
    code?: string;
    codeVerifier?: string;
    redirectUri?: string;
  }): Promise<VerifiedSocialIdentity> {
    const allowedAuds = this.getAllowedGoogleAudiences();
    if (allowedAuds.length === 0) {
      throw new ServiceUnavailableException({
        code: 'GOOGLE_AUTH_NOT_CONFIGURED',
        message: 'Đăng nhập Google hiện chưa được kích hoạt trên máy chủ này.',
      });
    }

    let idToken = params.idToken?.trim();
    if (!idToken && params.code) {
      idToken = await this.exchangeGoogleCode({
        code: params.code,
        codeVerifier: params.codeVerifier,
        redirectUri: params.redirectUri,
      });
    }

    if (!idToken) {
      throw new BadRequestException(
        'Thiếu Google ID Token hoặc mã xác thực OAuth.',
      );
    }

    return this.verifyGoogleIdToken(idToken, allowedAuds);
  }

  async verifyGoogleIdToken(
    idToken: string,
    allowedAuds = this.getAllowedGoogleAudiences(),
  ): Promise<VerifiedSocialIdentity> {
    if (allowedAuds.length === 0) {
      throw new ServiceUnavailableException({
        code: 'GOOGLE_AUTH_NOT_CONFIGURED',
        message: 'Đăng nhập Google chưa được cấu hình Client ID trên máy chủ.',
      });
    }

    const payload = await this.verifyRs256JwtWithJwks(idToken, GOOGLE_JWKS_URL);

    const iss = readClaimString(payload.iss);
    if (
      iss !== 'https://accounts.google.com' &&
      iss !== 'accounts.google.com'
    ) {
      throw new UnauthorizedException('Google token issuer không hợp lệ');
    }

    const aud = readClaimString(payload.aud);
    if (!allowedAuds.includes(aud)) {
      throw new UnauthorizedException('Google Client ID (aud) không khớp');
    }

    const sub = readClaimString(payload.sub);
    const email = readClaimString(payload.email).toLowerCase();
    const emailVerified =
      payload.email_verified === true || payload.email_verified === 'true';

    if (!sub || !email || !emailVerified) {
      throw new UnauthorizedException(
        'Tài khoản Google chưa xác minh email hoặc thiếu định danh',
      );
    }

    const name =
      typeof payload.name === 'string' && payload.name.trim()
        ? payload.name.trim().slice(0, 80)
        : undefined;
    const avatarUrl =
      typeof payload.picture === 'string' &&
      /^https:\/\//i.test(payload.picture.trim())
        ? payload.picture.trim().slice(0, 500)
        : undefined;

    return {
      provider: 'google',
      sub,
      email,
      name,
      avatarUrl,
    };
  }

  async verifyAppleIdentityToken(params: {
    identityToken: string;
    nonce?: string;
    fullName?: string;
  }): Promise<VerifiedSocialIdentity> {
    const allowedAuds = this.getAllowedAppleAudiences();
    const payload = await this.verifyRs256JwtWithJwks(
      params.identityToken,
      APPLE_JWKS_URL,
    );

    if (readClaimString(payload.iss) !== 'https://appleid.apple.com') {
      throw new UnauthorizedException('Apple token issuer không hợp lệ');
    }

    const aud = readClaimString(payload.aud);
    if (!allowedAuds.includes(aud)) {
      throw new UnauthorizedException('Apple Bundle/Service ID không khớp');
    }

    if (params.nonce && typeof payload.nonce === 'string') {
      const expectedHashed = sha256Hex(params.nonce);
      if (payload.nonce !== expectedHashed && payload.nonce !== params.nonce) {
        throw new UnauthorizedException('Apple nonce không khớp');
      }
    }

    const sub = readClaimString(payload.sub);
    const rawEmail = readClaimString(payload.email).toLowerCase();
    const email = rawEmail || `apple_${sub}@privaterelay.appleid.com`;

    if (!sub) {
      throw new UnauthorizedException('Apple identity token thiếu định danh');
    }

    const name = params.fullName?.trim()
      ? params.fullName.trim().slice(0, 80)
      : undefined;

    return {
      provider: 'apple',
      sub,
      email,
      name,
    };
  }

  async createGoogleRelayAuthorizationUrl(params: {
    appRedirect: string;
    callbackUri: string;
    acceptedPrivacy: boolean;
  }): Promise<string> {
    if (!this.isAllowedAppRedirect(params.appRedirect)) {
      throw new BadRequestException(
        'Đường dẫn chuyển hướng ứng dụng không hợp lệ.',
      );
    }
    const clientId = this.getEnv('GOOGLE_WEB_CLIENT_ID');
    const clientSecret = this.getEnv('GOOGLE_CLIENT_SECRET');
    if (!clientId || !clientSecret) {
      throw new ServiceUnavailableException({
        code: 'GOOGLE_AUTH_NOT_CONFIGURED',
        message:
          'Cần cấu hình GOOGLE_WEB_CLIENT_ID và GOOGLE_CLIENT_SECRET trên máy chủ để đăng nhập Google qua trình duyệt.',
      });
    }

    const state = randomBytes(24).toString('hex');
    const codeVerifier = randomBytes(32).toString('base64url');
    const codeChallenge = sha256Base64Url(codeVerifier);

    const record: RelayStateRecord = {
      appRedirect: params.appRedirect.trim(),
      redirectUri: params.callbackUri,
      codeVerifier,
      acceptedPrivacy: params.acceptedPrivacy,
      expiresAt: Date.now() + RELAY_TTL_MS,
    };

    await this.saveEphemeral(
      `social:relay:${state}`,
      record,
      this.relayStates,
      RELAY_TTL_MS,
    );

    const authParams = new URLSearchParams({
      client_id: clientId,
      redirect_uri: params.callbackUri,
      response_type: 'code',
      scope: 'openid profile email',
      state,
      code_challenge: codeChallenge,
      code_challenge_method: 'S256',
      prompt: 'select_account',
    });

    return `https://accounts.google.com/o/oauth2/v2/auth?${authParams.toString()}`;
  }

  async handleGoogleRelayCallback(params: {
    state: string;
    code?: string;
    error?: string;
  }): Promise<{ redirectTo: string }> {
    const stateRec = await this.consumeEphemeral<RelayStateRecord>(
      `social:relay:${params.state}`,
      this.relayStates,
    );

    if (!stateRec || !this.isAllowedAppRedirect(stateRec.appRedirect)) {
      throw new BadRequestException(
        'Phiên đăng nhập Google đã hết hạn hoặc không hợp lệ.',
      );
    }

    const appendQuery = (key: string, val: string) => {
      const url = new URL(stateRec.appRedirect);
      url.searchParams.set(key, val);
      return url.toString();
    };

    if (params.error || !params.code) {
      return {
        redirectTo: appendQuery(
          'socialError',
          params.error || 'cancelled_or_missing_code',
        ),
      };
    }

    try {
      const idToken = await this.exchangeGoogleCode({
        code: params.code,
        codeVerifier: stateRec.codeVerifier,
        redirectUri: stateRec.redirectUri,
      });
      const identity = await this.verifyGoogleIdToken(idToken);
      const ticket = randomUUID();
      await this.saveEphemeral(
        `social:ticket:${ticket}`,
        {
          identity,
          acceptedPrivacy: stateRec.acceptedPrivacy,
          expiresAt: Date.now() + TICKET_TTL_MS,
        } satisfies ExchangeTicketRecord,
        this.exchangeTickets,
        TICKET_TTL_MS,
      );
      return { redirectTo: appendQuery('socialTicket', ticket) };
    } catch (err) {
      this.logger.warn(`Google relay callback failed: ${String(err)}`);
      return { redirectTo: appendQuery('socialError', 'google_verify_failed') };
    }
  }

  async consumeExchangeTicket(
    ticket: string,
  ): Promise<{ identity: VerifiedSocialIdentity; acceptedPrivacy: boolean }> {
    const rec = await this.consumeEphemeral<ExchangeTicketRecord>(
      `social:ticket:${ticket.trim()}`,
      this.exchangeTickets,
    );
    if (!rec) {
      throw new UnauthorizedException(
        'Mã phiên đăng nhập Google đã hết hạn, vui lòng thử lại.',
      );
    }
    return {
      identity: rec.identity,
      acceptedPrivacy: rec.acceptedPrivacy,
    };
  }

  private async exchangeGoogleCode(params: {
    code: string;
    codeVerifier?: string;
    redirectUri?: string;
  }): Promise<string> {
    const clientId =
      this.getEnv('GOOGLE_WEB_CLIENT_ID') ||
      this.getAllowedGoogleAudiences()[0];
    const clientSecret = this.getEnv('GOOGLE_CLIENT_SECRET');
    if (!clientId) {
      throw new ServiceUnavailableException({
        code: 'GOOGLE_AUTH_NOT_CONFIGURED',
        message: 'Đăng nhập Google hiện chưa được kích hoạt trên máy chủ này.',
      });
    }

    const body = new URLSearchParams({
      grant_type: 'authorization_code',
      code: params.code,
      client_id: clientId,
    });
    if (params.redirectUri) body.set('redirect_uri', params.redirectUri);
    if (params.codeVerifier) body.set('code_verifier', params.codeVerifier);
    if (clientSecret) body.set('client_secret', clientSecret);

    const res = await fetch(GOOGLE_TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
      signal: AbortSignal.timeout(8_000),
    });

    if (!res.ok) {
      this.logger.warn(`Google token exchange failed HTTP ${res.status}`);
      throw new UnauthorizedException(
        'Không đổi được mã xác thực Google. Vui lòng thử đăng nhập lại.',
      );
    }

    const json = (await res.json()) as { id_token?: string };
    if (!json.id_token) {
      throw new UnauthorizedException('Google không trả về id_token hợp lệ.');
    }
    return json.id_token;
  }

  private async verifyRs256JwtWithJwks(
    token: string,
    jwksUrl: string,
  ): Promise<Record<string, unknown>> {
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new UnauthorizedException(
        'Token xác thực không đúng định dạng JWT',
      );
    }

    const [headerB64, payloadB64, sigB64] = parts;
    let header: { alg?: string; kid?: string };
    let payload: Record<string, unknown>;
    try {
      header = JSON.parse(base64UrlDecode(headerB64).toString('utf8')) as {
        alg?: string;
        kid?: string;
      };
      payload = JSON.parse(
        base64UrlDecode(payloadB64).toString('utf8'),
      ) as Record<string, unknown>;
    } catch {
      throw new UnauthorizedException('Không giải mã được JWT xác thực');
    }

    if (header.alg !== 'RS256' || !header.kid) {
      throw new UnauthorizedException('Thuật toán ký JWT không được hỗ trợ');
    }

    const jwk = await this.findJwkByKid(jwksUrl, header.kid);
    if (!jwk) {
      throw new UnauthorizedException('Không tìm thấy khóa công khai phù hợp');
    }

    let validSig = false;
    try {
      const publicKey = createPublicKey({
        key: jwk as unknown as Record<string, unknown>,
        format: 'jwk',
      });
      validSig = cryptoVerify(
        'RSA-SHA256',
        Buffer.from(`${headerB64}.${payloadB64}`, 'utf8'),
        publicKey,
        base64UrlDecode(sigB64),
      );
    } catch {
      validSig = false;
    }

    if (!validSig) {
      throw new UnauthorizedException('Chữ ký OIDC JWT không hợp lệ');
    }

    const nowSec = Math.floor(Date.now() / 1000);
    const exp = Number(payload.exp);
    if (!Number.isFinite(exp) || exp <= nowSec - 60) {
      throw new UnauthorizedException('Phiên OIDC đã hết hạn');
    }
    if (payload.nbf !== undefined && Number(payload.nbf) > nowSec + 60) {
      throw new UnauthorizedException('OIDC token chưa có hiệu lực');
    }

    return payload;
  }

  private async findJwkByKid(
    jwksUrl: string,
    kid: string,
  ): Promise<JwkKey | null> {
    const cached = this.jwksCache.get(jwksUrl);
    if (cached && cached.expiresAt > Date.now()) {
      const match = cached.keys.find((k) => k.kid === kid);
      if (match) return match;
    }

    const freshKeys = await this.fetchJwks(jwksUrl);
    return freshKeys.find((k) => k.kid === kid) ?? null;
  }

  private async fetchJwks(jwksUrl: string): Promise<JwkKey[]> {
    try {
      const res = await fetch(jwksUrl, {
        signal: AbortSignal.timeout(6_000),
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = (await res.json()) as { keys?: JwkKey[] };
      const keys = Array.isArray(data.keys) ? data.keys : [];
      this.jwksCache.set(jwksUrl, {
        keys,
        expiresAt: Date.now() + JWKS_TTL_MS,
      });
      return keys;
    } catch (err) {
      this.logger.warn(`Failed to fetch JWKS (${jwksUrl}): ${String(err)}`);
      throw new ServiceUnavailableException(
        'Không kết nối được dịch vụ xác thực công khai (Google/Apple). Vui lòng thử lại.',
      );
    }
  }

  private async saveEphemeral<T extends { expiresAt: number }>(
    key: string,
    value: T,
    memMap: Map<string, T>,
    ttlMs: number,
  ): Promise<void> {
    if (this.redis?.isConnected()) {
      await this.redis.set(key, JSON.stringify(value), ttlMs);
      return;
    }
    const now = Date.now();
    for (const [k, v] of memMap) {
      if (v.expiresAt <= now) memMap.delete(k);
    }
    memMap.set(key, value);
  }

  private async consumeEphemeral<T extends { expiresAt: number }>(
    key: string,
    memMap: Map<string, T>,
  ): Promise<T | null> {
    if (this.redis?.isConnected()) {
      const raw = await this.redis.get(key);
      if (!raw) return null;
      await this.redis.del(key);
      try {
        const parsed = JSON.parse(raw) as T;
        return parsed.expiresAt > Date.now() ? parsed : null;
      } catch {
        return null;
      }
    }
    const rec = memMap.get(key);
    if (!rec) return null;
    memMap.delete(key);
    return rec.expiresAt > Date.now() ? rec : null;
  }

  private getEnv(name: string): string | undefined {
    const val = process.env[name];
    return val?.trim() || undefined;
  }
}
