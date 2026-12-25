import type { RedisService } from '../redis/redis.service';
import { TokenRevocationService } from './token-revocation.service';

describe('TokenRevocationService', () => {
  it('immediately revokes older JWTs and allows tokens issued after password change', async () => {
    const svc = new TokenRevocationService();
    const tBefore = Date.now() - 5000;
    expect(await svc.isTokenRevoked('user-1', tBefore)).toBe(false);

    const revokeAt = Date.now();
    await svc.revokeAllForUser('user-1', revokeAt);

    expect(await svc.isTokenRevoked('user-1', tBefore)).toBe(true);
    expect(await svc.isTokenRevoked('user-1', revokeAt + 1)).toBe(false);
    expect(await svc.isTokenRevoked('user-2', tBefore)).toBe(false);
  });

  it('persists revocation to Redis and broadcasts Pub/Sub invalidation across nodes', async () => {
    const handlers: Array<(msg: string) => void> = [];
    const setMock = jest.fn().mockResolvedValue(true);
    const publishMock = jest.fn().mockResolvedValue(undefined);
    const mockRedis = {
      isConnected: () => true,
      set: setMock,
      get: jest.fn().mockResolvedValue(null),
      publish: publishMock,
      subscribe: jest.fn((_ch: string, cb: (msg: string) => void) => {
        handlers.push(cb);
        return Promise.resolve();
      }),
    } as unknown as RedisService;

    const nodeA = new TokenRevocationService(mockRedis);
    const nodeB = new TokenRevocationService(mockRedis);
    await nodeB.onModuleInit();

    const revokeAt = 1_750_000_000_000;
    await nodeA.revokeAllForUser('user-x', revokeAt);
    expect(setMock).toHaveBeenCalledWith(
      'auth:revoked_after:user-x',
      String(revokeAt),
      expect.any(Number),
    );
    expect(publishMock).toHaveBeenCalledWith(
      'haru:auth:revoke',
      expect.stringContaining('user-x'),
    );

    handlers[0]?.(JSON.stringify({ userId: 'user-x', revokedAtMs: revokeAt }));
    expect(await nodeB.isTokenRevoked('user-x', revokeAt - 1000)).toBe(true);
    expect(await nodeB.isTokenRevoked('user-x', revokeAt + 1000)).toBe(false);
  });
});
