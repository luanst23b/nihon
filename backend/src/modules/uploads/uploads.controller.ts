import {
  BadRequestException,
  Controller,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Role } from '@prisma/client';
import { randomUUID } from 'crypto';
import { diskStorage } from 'multer';
import {
  closeSync,
  existsSync,
  mkdirSync,
  openSync,
  readSync,
  unlinkSync,
} from 'fs';
import { basename, extname, resolve } from 'path';
import { Roles } from '../../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import {
  hasValidImageMagicBytes,
  isSafeUploadFile,
} from '../../common/security/security.util';

const uploadDir = resolve(
  process.cwd(),
  basename(process.env.UPLOAD_DIR || 'uploads') || 'uploads',
);
// Startup-only fixed directory initialization; filename validation is enforced per request
// eslint-disable-next-line security/detect-non-literal-fs-filename
if (!existsSync(uploadDir)) {
  // eslint-disable-next-line security/detect-non-literal-fs-filename
  mkdirSync(uploadDir, { recursive: true });
}

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
@Controller('admin/upload')
export class UploadsController {
  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: uploadDir,
        filename: (_req, file, cb) => {
          const ext = extname(file.originalname).toLowerCase();
          cb(null, `${randomUUID()}${ext}`);
        },
      }),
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
  uploadFile(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('Vui lòng chọn file để tải lên');
    }
    const ext = extname(file.originalname).toLowerCase();
    if (['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) {
      const safePath = resolve(uploadDir, basename(file.filename));
      const header = Buffer.alloc(16);
      // Bounded header read inside fixed uploadDir to verify image magic bytes
      // eslint-disable-next-line security/detect-non-literal-fs-filename
      const fd = openSync(safePath, 'r');
      try {
        readSync(fd, header, 0, 16, 0);
      } finally {
        closeSync(fd);
      }
      if (!hasValidImageMagicBytes(header, ext)) {
        // eslint-disable-next-line security/detect-non-literal-fs-filename
        unlinkSync(safePath);
        throw new BadRequestException(
          'Nội dung tệp ảnh không khớp định dạng JPG/PNG/WEBP hợp lệ',
        );
      }
    }
    return {
      filename: file.filename,
      originalName: file.originalname,
      size: file.size,
      url: `/uploads/${file.filename}`,
    };
  }
}
