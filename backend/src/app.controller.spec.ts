import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CacheService } from './common/cache/cache.service';
import { RedisService } from './common/redis/redis.service';
import { PrismaService } from './prisma/prisma.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        AppService,
        CacheService,
        {
          provide: PrismaService,
          useValue: { $queryRaw: jest.fn().mockResolvedValue([1]) },
        },
      ],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(appController.getHello()).toBe('Hello World!');
    });

    it('should respond to /api/ping without touching Prisma or Redis', async () => {
      const queryRaw = jest.fn();
      const redisStatus = jest.fn();
      const isolatedModule: TestingModule = await Test.createTestingModule({
        controllers: [AppController],
        providers: [
          AppService,
          CacheService,
          { provide: PrismaService, useValue: { $queryRaw: queryRaw } },
          { provide: RedisService, useValue: { getStatus: redisStatus } },
        ],
      }).compile();

      const ctrl = isolatedModule.get<AppController>(AppController);
      const res = ctrl.ping();
      expect(res.ok).toBe(true);
      expect(typeof res.ts).toBe('number');
      expect(queryRaw).not.toHaveBeenCalled();
      expect(redisStatus).not.toHaveBeenCalled();
    });

    it('should report healthy database status and fallback_memory when Redis absent', async () => {
      const health = await appController.health();
      expect(health.status).toBe('ok');
      expect(health.db).toBe('connected');
      expect(health.redis).toBe('fallback_memory');
    });

    it('should report connected redis status when RedisService is online', async () => {
      const moduleWithRedis: TestingModule = await Test.createTestingModule({
        controllers: [AppController],
        providers: [
          AppService,
          CacheService,
          {
            provide: PrismaService,
            useValue: { $queryRaw: jest.fn().mockResolvedValue([1]) },
          },
          {
            provide: RedisService,
            useValue: {
              getStatus: () => 'connected',
              isConnected: () => true,
            },
          },
        ],
      }).compile();

      const ctrl = moduleWithRedis.get<AppController>(AppController);
      const health = await ctrl.health();
      expect(health.redis).toBe('connected');
    });
  });
});
