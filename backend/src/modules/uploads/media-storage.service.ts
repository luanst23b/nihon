import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { createHash, createHmac, randomUUID } from 'node:crypto';
import { PrismaService } from '../../prisma/prisma.service';

const SAFE_MEDIA_FILENAME_RE =
  /^[a-z0-9-]{8,96}\.(jpg|jpeg|png|webp|mp3|wav|ogg|m4a)$/i;

export interface SavedMediaUpload {
  filename: string;
  originalName: string;
  size: number;
  url: string;
  storageDriver: 's3' | 'postgres';
}

export type ResolvedMediaContent =
  | { kind: 'redirect'; url: string }
  | { kind: 'buffer'; buffer: Buffer; mimeType: string };

interface ObjectStorageConfig {
  endpoint: string;
  bucket: string;
  region: string;
  accessKeyId: string;
  secretAccessKey: string;
  publicBaseUrl: string | null;
}

function sha256Hex(data: Buffer | string): string {
  return createHash('sha256').update(data).digest('hex');
}

function hmacSha256(key: Buffer | string, data: string): Buffer {
  return createHmac('sha256', key).update(data).digest();
}

@Injectable()
export class MediaStorageService {
  private readonly logger = new Logger(MediaStorageService.name);

  constructor(private readonly prisma: PrismaService) {}

  resolveObjectStorageConfig(): ObjectStorageConfig | null {
    const endpoint = process.env.S3_ENDPOINT?.trim().replace(/\/+$/, '');
    const bucket = process.env.S3_BUCKET?.trim();
    const accessKeyId = process.env.S3_ACCESS_KEY_ID?.trim();
    const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY?.trim();
    if (!endpoint || !bucket || !accessKeyId || !secretAccessKey) {
      return null;
    }
    const region = process.env.S3_REGION?.trim() || 'auto';
    const publicBaseUrl =
      process.env.S3_PUBLIC_URL?.trim().replace(/\/+$/, '') || null;

    return {
      endpoint,
      bucket,
      region,
      accessKeyId,
      secretAccessKey,
      publicBaseUrl,
    };
  }

  private async putS3Object(
    cfg: ObjectStorageConfig,
    objectKey: string,
    body: Buffer,
    contentType: string,
  ): Promise<string> {
    const targetUrl = new URL(`${cfg.endpoint}/${cfg.bucket}/${objectKey}`);
    const now = new Date();
    const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
    const dateStamp = amzDate.slice(0, 8);
    const payloadHash = sha256Hex(body);
    const host = targetUrl.host;
    const canonicalUri = targetUrl.pathname;

    const canonicalHeaders =
      `content-type:${contentType}\n` +
      `host:${host}\n` +
      `x-amz-content-sha256:${payloadHash}\n` +
      `x-amz-date:${amzDate}\n`;
    const signedHeaders = 'content-type;host;x-amz-content-sha256;x-amz-date';

    const canonicalRequest = [
      'PUT',
      canonicalUri,
      '',
      canonicalHeaders,
      signedHeaders,
      payloadHash,
    ].join('\n');

    const credentialScope = `${dateStamp}/${cfg.region}/s3/aws4_request`;
    const stringToSign = [
      'AWS4-HMAC-SHA256',
      amzDate,
      credentialScope,
      sha256Hex(canonicalRequest),
    ].join('\n');

    const kDate = hmacSha256(`AWS4${cfg.secretAccessKey}`, dateStamp);
    const kRegion = hmacSha256(kDate, cfg.region);
    const kService = hmacSha256(kRegion, 's3');
    const kSigning = hmacSha256(kService, 'aws4_request');
    const signature = hmacSha256(kSigning, stringToSign).toString('hex');

    const authorization =
      `AWS4-HMAC-SHA256 Credential=${cfg.accessKeyId}/${credentialScope}, ` +
      `SignedHeaders=${signedHeaders}, Signature=${signature}`;

    const res = await fetch(targetUrl.toString(), {
      method: 'PUT',
      headers: {
        'Content-Type': contentType,
        'x-amz-content-sha256': payloadHash,
        'x-amz-date': amzDate,
        Authorization: authorization,
      },
      body: new Uint8Array(body),
      signal: AbortSignal.timeout(12_000),
    });

    if (!res.ok) {
      this.logger.warn(
        `S3/R2 PUT failed status=${res.status} key=${objectKey}`,
      );
      throw new ServiceUnavailableException(
        'Không thể lưu tệp lên Object Storage (S3/R2). Vui lòng thử lại.',
      );
    }

    return cfg.publicBaseUrl
      ? `${cfg.publicBaseUrl}/${objectKey}`
      : targetUrl.toString();
  }

  async saveUpload(params: {
    originalName: string;
    mimeType: string;
    buffer: Buffer;
    ext: string;
  }): Promise<SavedMediaUpload> {
    const filename = `${randomUUID()}${params.ext.toLowerCase()}`;
    const safeOrig = params.originalName.slice(0, 180) || filename;
    const s3Cfg = this.resolveObjectStorageConfig();

    if (s3Cfg) {
      const objectKey = `uploads/${filename}`;
      const externalUrl = await this.putS3Object(
        s3Cfg,
        objectKey,
        params.buffer,
        params.mimeType,
      );
      await this.prisma.mediaAsset.create({
        data: {
          filename,
          originalName: safeOrig,
          mimeType: params.mimeType,
          size: params.buffer.byteLength,
          storageDriver: 's3',
          data: null,
          externalUrl,
        },
      });
      return {
        filename,
        originalName: safeOrig,
        size: params.buffer.byteLength,
        url: externalUrl,
        storageDriver: 's3',
      };
    }

    await this.prisma.mediaAsset.create({
      data: {
        filename,
        originalName: safeOrig,
        mimeType: params.mimeType,
        size: params.buffer.byteLength,
        storageDriver: 'postgres',
        data: new Uint8Array(params.buffer),
        externalUrl: null,
      },
    });

    return {
      filename,
      originalName: safeOrig,
      size: params.buffer.byteLength,
      url: `/api/uploads/${filename}`,
      storageDriver: 'postgres',
    };
  }

  async resolveMedia(filename: string): Promise<ResolvedMediaContent> {
    const trimmed = filename.trim();
    if (!SAFE_MEDIA_FILENAME_RE.test(trimmed)) {
      throw new BadRequestException('Tên tệp không hợp lệ.');
    }

    const asset = await this.prisma.mediaAsset.findUnique({
      where: { filename: trimmed },
    });
    if (!asset) {
      throw new NotFoundException('Không tìm thấy tệp phương tiện.');
    }

    if (asset.storageDriver === 's3' && asset.externalUrl) {
      return { kind: 'redirect', url: asset.externalUrl };
    }

    if (!asset.data) {
      throw new NotFoundException('Dữ liệu tệp không tồn tại.');
    }

    return {
      kind: 'buffer',
      buffer: Buffer.from(asset.data),
      mimeType: asset.mimeType || 'application/octet-stream',
    };
  }
}
