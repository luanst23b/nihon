jest.mock('@nestjs/passport', () => ({
  AuthGuard: () => class {},
  PassportStrategy: () => class {},
}));

import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { Response } from 'express';
import type { PrismaService } from '../../prisma/prisma.service';
import { MediaStorageService } from './media-storage.service';
import { UploadsController } from './uploads.controller';

describe('UploadsController & MediaStorageService (Multi-replica PostgreSQL + S3/R2)', () => {
  const savedEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...savedEnv };
    jest.restoreAllMocks();
  });

  it('stores validated image binary in PostgreSQL MediaAsset and serves across replicas with nosniff headers', async () => {
    delete process.env.S3_ENDPOINT;
    delete process.env.S3_BUCKET;

    const dbRows = new Map<string, Record<string, unknown>>();
    const mockPrisma = {
      mediaAsset: {
        create: jest.fn(({ data }: { data: Record<string, unknown> }) => {
          dbRows.set(String(data.filename), data);
          return Promise.resolve({ id: 'm-1', ...data });
        }),
        findUnique: jest.fn(({ where }: { where: { filename: string } }) =>
          Promise.resolve(dbRows.get(where.filename) ?? null),
        ),
      },
    } as unknown as PrismaService;

    const storage = new MediaStorageService(mockPrisma);
    const ctrl = new UploadsController(storage);

    const pngBuffer = Buffer.from([
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d,
    ]);
    const saved = await ctrl.uploadFile({
      originalname: 'n3-listening-scene.png',
      mimetype: 'image/png',
      buffer: pngBuffer,
      size: pngBuffer.byteLength,
    } as Express.Multer.File);

    expect(saved.storageDriver).toBe('postgres');
    expect(saved.url).toMatch(/^\/api\/uploads\/[a-z0-9-]+\.png$/);

    const headers = new Map<string, string>();
    const send = jest.fn();
    const mockRes = {
      setHeader: (k: string, v: string) => headers.set(k.toLowerCase(), v),
      send,
      redirect: jest.fn(),
    } as unknown as Response;

    await ctrl.getUploadedMedia(saved.filename, mockRes);
    expect(headers.get('x-content-type-options')).toBe('nosniff');
    expect(headers.get('cross-origin-resource-policy')).toBe('cross-origin');
    expect(headers.get('content-type')).toBe('image/png');
    expect(send).toHaveBeenCalledWith(pngBuffer);
  });

  it('rejects HTML/script bytes spoofed as JPEG and rejects path traversal filenames', async () => {
    const mockPrisma = {
      mediaAsset: { create: jest.fn(), findUnique: jest.fn() },
    } as unknown as PrismaService;
    const ctrl = new UploadsController(new MediaStorageService(mockPrisma));

    await expect(
      ctrl.uploadFile({
        originalname: 'evil.jpg',
        mimetype: 'image/jpeg',
        buffer: Buffer.from('<html><script>alert(1)</script></html>'),
        size: 38,
      } as Express.Multer.File),
    ).rejects.toThrow(BadRequestException);

    const mockRes = {
      setHeader: jest.fn(),
      send: jest.fn(),
      redirect: jest.fn(),
    } as unknown as Response;

    await expect(ctrl.getUploadedMedia('../../.env', mockRes)).rejects.toThrow(
      BadRequestException,
    );
    await expect(
      ctrl.getUploadedMedia(
        '12345678-1234-1234-1234-1234567890ab.mp3',
        mockRes,
      ),
    ).rejects.toThrow(NotFoundException);
  });

  it('uploads to configured S3/Cloudflare R2 endpoint via SigV4 and redirects public URL cleanly', async () => {
    process.env.S3_ENDPOINT = 'https://r2.example.invalid';
    process.env.S3_BUCKET = 'haru-media';
    process.env.S3_REGION = 'auto';
    process.env.S3_ACCESS_KEY_ID = 'AKIA_TEST_KEY';
    process.env.S3_SECRET_ACCESS_KEY = 'secret_test_key_value';
    process.env.S3_PUBLIC_URL = 'https://cdn.harujapanese.vn';

    const dbRows = new Map<string, Record<string, unknown>>();
    const mockPrisma = {
      mediaAsset: {
        create: jest.fn(({ data }: { data: Record<string, unknown> }) => {
          dbRows.set(String(data.filename), data);
          return Promise.resolve({ id: 'm-s3', ...data });
        }),
        findUnique: jest.fn(({ where }: { where: { filename: string } }) =>
          Promise.resolve(dbRows.get(where.filename) ?? null),
        ),
      },
    } as unknown as PrismaService;

    const origFetch = global.fetch;
    const fetchMock = jest.fn().mockResolvedValue({ ok: true, status: 200 });
    global.fetch = fetchMock as typeof fetch;

    try {
      const ctrl = new UploadsController(new MediaStorageService(mockPrisma));
      const audioBuf = Buffer.from('ID3mock-mp3-native-n2-recording');
      const saved = await ctrl.uploadFile({
        originalname: 'jlpt-n2-choukai-01.mp3',
        mimetype: 'audio/mpeg',
        buffer: audioBuf,
        size: audioBuf.byteLength,
      } as Express.Multer.File);

      expect(saved.storageDriver).toBe('s3');
      expect(saved.url).toMatch(
        /^https:\/\/cdn\.harujapanese\.vn\/uploads\/[a-z0-9-]+\.mp3$/,
      );
      expect(fetchMock).toHaveBeenCalledTimes(1);
      const [calledUrl, calledInit] = fetchMock.mock.calls[0] as [
        string,
        { method?: string; headers?: Record<string, string> },
      ];
      expect(calledUrl).toMatch(
        /^https:\/\/r2\.example\.invalid\/haru-media\/uploads\//,
      );
      expect(calledInit.method).toBe('PUT');
      expect(calledInit.headers?.Authorization).toMatch(/^AWS4-HMAC-SHA256 /);

      const redirect = jest.fn();
      const mockRes = {
        setHeader: jest.fn(),
        send: jest.fn(),
        redirect,
      } as unknown as Response;
      await ctrl.getUploadedMedia(saved.filename, mockRes);
      expect(redirect).toHaveBeenCalledWith(302, saved.url);
    } finally {
      global.fetch = origFetch;
    }
  });
});
