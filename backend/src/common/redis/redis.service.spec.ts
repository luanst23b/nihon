import { EventEmitter } from 'events';
import Redis from 'ioredis';
import { RedisService } from './redis.service';

jest.mock('ioredis', () => jest.fn());

class MockRedisClient extends EventEmitter {
  status = 'wait';
  connect = jest.fn<Promise<void>, []>();
  quit = jest.fn<Promise<string>, []>().mockResolvedValue('OK');
  disconnect = jest.fn();
  get = jest.fn<Promise<string | null>, [string]>();
  set = jest.fn<Promise<string>, unknown[]>();
  del = jest.fn<Promise<number>, string[]>();
  scan = jest.fn<Promise<[string, string[]]>, unknown[]>();
  incr = jest.fn<Promise<number>, [string]>();
  expire = jest.fn<Promise<number>, [string, number]>();
}

describe('RedisService', () => {
  const originalRedisUrl = process.env.REDIS_URL;

  afterEach(() => {
    jest.resetAllMocks();
    if (originalRedisUrl === undefined) {
      delete process.env.REDIS_URL;
    } else {
      process.env.REDIS_URL = originalRedisUrl;
    }
  });

  it('uses fallback_memory immediately when REDIS_URL is unset', async () => {
    delete process.env.REDIS_URL;
    const service = new RedisService();
    await service.onModuleInit();

    expect(service.isConnected()).toBe(false);
    expect(service.getStatus()).toBe('fallback_memory');
    expect(await service.get('k')).toBeNull();
    expect(await service.set('k', 'v', 1000)).toBe(false);
    expect(await service.incrWithTtl('rl:k', 60)).toBeNull();
    await service.onModuleDestroy();
  });

  it('switches to fallback_memory without hanging when Redis connection fails', async () => {
    process.env.REDIS_URL = 'redis://127.0.0.1:6399';
    const mockClient = new MockRedisClient();
    mockClient.connect.mockImplementation(() => {
      mockClient.emit('error', new Error('ECONNREFUSED'));
      return Promise.reject(new Error('ECONNREFUSED'));
    });
    (Redis as unknown as jest.Mock).mockImplementation(() => mockClient);

    const service = new RedisService();
    const warnSpy = jest
      .spyOn(
        (service as unknown as { logger: { warn: (m: string) => void } })
          .logger,
        'warn',
      )
      .mockImplementation(() => undefined);

    await service.onModuleInit();

    expect(service.isConnected()).toBe(false);
    expect(service.getStatus()).toBe('fallback_memory');
    expect(warnSpy).toHaveBeenCalledTimes(1);
    await service.onModuleDestroy();
  });

  it('performs Redis operations and falls back cleanly on runtime error', async () => {
    process.env.REDIS_URL = 'redis://127.0.0.1:6379';
    const mockClient = new MockRedisClient();
    mockClient.connect.mockImplementation(() => {
      mockClient.status = 'ready';
      mockClient.emit('ready');
      return Promise.resolve();
    });
    mockClient.get.mockResolvedValue('"cached"');
    mockClient.set.mockResolvedValue('OK');
    mockClient.incr.mockResolvedValueOnce(1).mockResolvedValueOnce(2);
    mockClient.expire.mockResolvedValue(1);
    mockClient.scan.mockResolvedValueOnce(['0', ['cache:a', 'cache:b']]);
    mockClient.del.mockResolvedValue(2);

    (Redis as unknown as jest.Mock).mockImplementation(() => mockClient);

    const service = new RedisService();
    await service.onModuleInit();

    expect(service.isConnected()).toBe(true);
    expect(service.getStatus()).toBe('connected');
    expect(await service.set('cache:a', '"cached"', 5000)).toBe(true);
    expect(mockClient.set).toHaveBeenCalledWith(
      'cache:a',
      '"cached"',
      'PX',
      5000,
    );
    expect(await service.get('cache:a')).toBe('"cached"');

    expect(await service.incrWithTtl('rl:test', 60)).toBe(1);
    expect(mockClient.expire).toHaveBeenCalledWith('rl:test', 60);
    expect(await service.incrWithTtl('rl:test', 60)).toBe(2);
    expect(mockClient.expire).toHaveBeenCalledTimes(1);

    await service.delByPrefix('cache:');
    expect(mockClient.del).toHaveBeenCalledWith('cache:a', 'cache:b');

    mockClient.get.mockRejectedValueOnce(new Error('ETIMEDOUT'));
    const warnSpy = jest
      .spyOn(
        (service as unknown as { logger: { warn: (m: string) => void } })
          .logger,
        'warn',
      )
      .mockImplementation(() => undefined);
    expect(await service.get('cache:a')).toBeNull();
    expect(service.getStatus()).toBe('fallback_memory');
    expect(warnSpy).toHaveBeenCalledTimes(1);

    await service.onModuleDestroy();
  });
});
