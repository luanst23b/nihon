import type { NextFunction, Request, Response } from 'express';
import type { RedisService } from '../redis/redis.service';
import { createRateLimitMiddleware } from './security.middleware';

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

  const res = {
    setHeader: jest.fn((k: string, v: string) => {
      headers[k] = v;
    }),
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
});
