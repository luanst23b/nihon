import type { NextFunction, Request, Response } from 'express';
import type { RedisService } from '../redis/redis.service';
import {
  createRateLimitMiddleware,
  extractClientIp,
  securityHeadersMiddleware,
} from './security.middleware';

function createMockReq(url: string, ip = '10.0.0.1'): Request {
  return {
    originalUrl: url,
    url,
    ip,
    headers: {},
    socket: { remoteAddress: ip },
  } as unknown as Request;
}

function createMockRes() {
  const headers: Record<string, string> = {};
  let statusCode = 200;
  let body: unknown;

  const vary = jest.fn((field: string) => {
    const prev = headers['Vary'];
    headers['Vary'] = prev ? `${prev}, ${field}` : field;
    return res;
  });

  const res = {
    setHeader: jest.fn((k: string, v: string) => {
      headers[k] = v;
    }),
    vary,
    status: jest.fn((code: number) => {
      statusCode = code;
      return res;
    }),
    json: jest.fn((payload: unknown) => {
      body = payload;
      return res;
    }),
  } as unknown as Response;

  return {
    res,
    getHeaders: () => headers,
    getStatus: () => statusCode,
    getBody: () => body,
  };
}

describe('createRateLimitMiddleware', () => {
  it('enforces per-route limit using RAM fallback when Redis is absent', () => {
    const middleware = createRateLimitMiddleware();
    // /api/auth/register has limit 15 req/min
    for (let i = 1; i <= 15; i += 1) {
      const next = jest.fn() as unknown as NextFunction;
      const mockRes = createMockRes();
      middleware(
        createMockReq('/api/auth/register', '192.168.1.5'),
        mockRes.res,
        next,
      );
      expect(next).toHaveBeenCalledTimes(1);
    }

    const blockedNext = jest.fn() as unknown as NextFunction;
    const blockedRes = createMockRes();
    middleware(
      createMockReq('/api/auth/register', '192.168.1.5'),
      blockedRes.res,
      blockedNext,
    );
    expect(blockedNext).not.toHaveBeenCalled();
    expect(blockedRes.getStatus()).toBe(429);
    expect(blockedRes.getBody()).toEqual(
      expect.objectContaining({
        statusCode: 429,
        code: 'RATE_LIMIT_EXCEEDED',
      }),
    );
  });

  it('caps public curriculum endpoints (/api/vocabulary, /api/reading) at 300 req/min/IP', () => {
    const middleware = createRateLimitMiddleware();
    for (let i = 1; i <= 300; i += 1) {
      const next = jest.fn() as unknown as NextFunction;
      const mockRes = createMockRes();
      middleware(
        createMockReq('/api/reading/passages?level=N5', '198.51.100.7'),
        mockRes.res,
        next,
      );
      expect(next).toHaveBeenCalledTimes(1);
    }

    const blockedNext = jest.fn() as unknown as NextFunction;
    const blockedRes = createMockRes();
    middleware(
      createMockReq('/api/reading/passages?level=N5', '198.51.100.7'),
      blockedRes.res,
      blockedNext,
    );
    expect(blockedNext).not.toHaveBeenCalled();
    expect(blockedRes.getStatus()).toBe(429);
  });

  it('skips rate limit for /api/health', () => {
    const middleware = createRateLimitMiddleware();
    const next = jest.fn() as unknown as NextFunction;
    const mockRes = createMockRes();
    middleware(createMockReq('/api/health', '10.0.0.99'), mockRes.res, next);
    expect(next).toHaveBeenCalledTimes(1);
  });

  it('uses Redis incrWithTtl when RedisService is connected', async () => {
    let counter = 0;
    const incrWithTtl = jest.fn(() => {
      counter += 1;
      return Promise.resolve(counter);
    });
    const mockRedis = {
      isConnected: jest.fn().mockReturnValue(true),
      incrWithTtl,
    } as unknown as RedisService;

    const middleware = createRateLimitMiddleware(mockRedis);

    for (let i = 0; i < 15; i += 1) {
      const next = jest.fn() as unknown as NextFunction;
      const mockRes = createMockRes();
      middleware(
        createMockReq('/api/auth/register', '203.0.113.8'),
        mockRes.res,
        next,
      );
      await new Promise<void>((resolve) => setImmediate(resolve));
      expect(next).toHaveBeenCalledTimes(1);
    }

    const blockedNext = jest.fn() as unknown as NextFunction;
    const blockedRes = createMockRes();
    middleware(
      createMockReq('/api/auth/register', '203.0.113.8'),
      blockedRes.res,
      blockedNext,
    );
    await new Promise<void>((resolve) => setImmediate(resolve));

    expect(blockedNext).not.toHaveBeenCalled();
    expect(blockedRes.getStatus()).toBe(429);
    expect(incrWithTtl).toHaveBeenCalledWith(
      'rl:/api/auth/register:203.0.113.8',
      60,
    );
  });

  it('ignores spoofed CF-Connecting-IP and X-Forwarded-For unless TRUST_CLOUDFLARE_PROXY=true and normalizes IPv4-mapped IPv6', () => {
    const prevFlag = process.env.TRUST_CLOUDFLARE_PROXY;
    delete process.env.TRUST_CLOUDFLARE_PROXY;
    try {
      const req = {
        originalUrl: '/api/ai/chat',
        url: '/api/ai/chat',
        ip: '::ffff:203.0.113.10',
        headers: {
          'cf-connecting-ip': '1.1.1.1',
          'x-forwarded-for': '8.8.8.8, 203.0.113.10',
        },
        socket: { remoteAddress: '::ffff:203.0.113.10' },
      } as unknown as Request;
      expect(extractClientIp(req)).toBe('203.0.113.10');

      process.env.TRUST_CLOUDFLARE_PROXY = 'true';
      expect(extractClientIp(req)).toBe('1.1.1.1');
    } finally {
      if (prevFlag === undefined) delete process.env.TRUST_CLOUDFLARE_PROXY;
      else process.env.TRUST_CLOUDFLARE_PROXY = prevFlag;
    }
  });

  it('sets CORP cross-origin for /api/audio and /uploads and same-site for other routes', () => {
    const audioRes = createMockRes();
    const uploadRes = createMockRes();
    const apiRes = createMockRes();
    const next = jest.fn() as unknown as NextFunction;

    securityHeadersMiddleware(
      createMockReq('/api/audio/tts?text=a'),
      audioRes.res,
      next,
    );
    securityHeadersMiddleware(
      createMockReq('/uploads/avatar.png'),
      uploadRes.res,
      next,
    );
    securityHeadersMiddleware(createMockReq('/api/health'), apiRes.res, next);

    expect(audioRes.getHeaders()['Cross-Origin-Resource-Policy']).toBe(
      'cross-origin',
    );
    expect(uploadRes.getHeaders()['Cross-Origin-Resource-Policy']).toBe(
      'cross-origin',
    );
    expect(apiRes.getHeaders()['Cross-Origin-Resource-Policy']).toBe(
      'same-site',
    );
    expect(apiRes.getHeaders()['Vary']).toBe('Origin');
    expect(next).toHaveBeenCalledTimes(3);
  });

  it('scales curriculum read limits to THROTTLE_MEDIUM_LIMIT when elevated for load testing while keeping auth strict', () => {
    const prevMed = process.env.THROTTLE_MEDIUM_LIMIT;
    try {
      process.env.THROTTLE_MEDIUM_LIMIT = '25000';
      const middleware = createRateLimitMiddleware();

      const searchRes = createMockRes();
      const searchNext = jest.fn() as unknown as NextFunction;
      middleware(
        createMockReq('/api/search?q=a', '10.9.9.9'),
        searchRes.res,
        searchNext,
      );
      expect(searchRes.getHeaders()['X-RateLimit-Limit']).toBe('25000');

      const loginRes = createMockRes();
      const loginNext = jest.fn() as unknown as NextFunction;
      middleware(
        createMockReq('/api/auth/login', '10.9.9.9'),
        loginRes.res,
        loginNext,
      );
      expect(loginRes.getHeaders()['X-RateLimit-Limit']).toBe('20');
    } finally {
      if (prevMed === undefined) delete process.env.THROTTLE_MEDIUM_LIMIT;
      else process.env.THROTTLE_MEDIUM_LIMIT = prevMed;
    }
  });
});
