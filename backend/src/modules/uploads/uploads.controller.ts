import {
  BadRequestException,
  Controller,
  Get,
  Param,
  Post,
  Res,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Role } from '@prisma/client';
import type { Response } from 'express';
import { memoryStorage } from 'multer';
import { extname } from 'node:path';
import { Roles } from '../../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import {
  hasValidImageMagicBytes,
  isSafeUploadFile,
} from '../../common/security/security.util';
import { MediaStorageService } from './media-storage.service';

@Controller()
export class UploadsController {
  constructor(private readonly mediaStorage: MediaStorageService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Post('admin/upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: memoryStorage(),
      fileFilter: (_req, file, cb) => {
        const ext = extname(file.originalname).toLowerCase();
        if (!isSafeUploadFile(ext, file.mimetype)) {
          return cb(
            new BadRequestException(
              'Chỉ cho phép tải lên ảnh (JPG, PNG, WEBP) hoặc âm thanh (MP3, WAV, OGG, M4A)',
            ),
            false,
          );
        }
        cb(null, true);
      },
      limits: { fileSize: 10 * 1024 * 1024 },
    }),
  )
  async uploadFile(@UploadedFile() file: Express.Multer.File) {
    if (!file || !file.buffer) {
      throw new BadRequestException('Vui lòng chọn file để tải lên');
    }

    const ext = extname(file.originalname).toLowerCase();
    if (['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) {
      const header = file.buffer.subarray(0, 16);
      if (!hasValidImageMagicBytes(header, ext)) {
        throw new BadRequestException(
          'Nội dung tệp ảnh không khớp định dạng JPG/PNG/WEBP hợp lệ',
        );
      }
    }

    return this.mediaStorage.saveUpload({
      originalName: file.originalname,
      mimeType: file.mimetype || 'application/octet-stream',
      buffer: file.buffer,
      ext,
    });
  }

  @Get('uploads/:filename')
  async getUploadedMedia(
    @Param('filename') filename: string,
    @Res() res: Response,
  ) {
    const resolved = await this.mediaStorage.resolveMedia(filename);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    res.setHeader('Content-Security-Policy', "default-src 'none'");
    res.setHeader('Cache-Control', 'public, max-age=604800, immutable');

    if (resolved.kind === 'redirect') {
      return res.redirect(302, resolved.url);
    }

    res.setHeader('Content-Type', resolved.mimeType);
    res.setHeader('Content-Length', String(resolved.buffer.byteLength));
    return res.send(resolved.buffer);
  }
}
