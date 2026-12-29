import {
  BadRequestException,
  Controller,
  Get,
  Logger,
  Query,
  Req,
  Res,
  ServiceUnavailableException,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { OptionalJwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { extractClientIp } from '../../common/security/security.middleware';
import { hasProAccess } from '../../common/utils/access';
import { AudioService } from './audio.service';

@Controller('audio')
export class AudioController {
  private readonly logger = new Logger(AudioController.name);

  constructor(private readonly audioService: AudioService) {}

  @UseGuards(OptionalJwtAuthGuard)
  @Get(['tts', 'tts.mp3'])
  async tts(
    @Query('text') text: string | undefined,
    @Query('lang') lang: string | undefined,
    @Query('gender') gender: string | undefined,
    @Query('style') style: string | undefined,
    @Res() res: Response,
    @CurrentUser() user?: AuthUser | null,
    @Req() req?: Request,
    @Query('level') level?: string,
  ) {
    if (!text || !text.trim()) {
      throw new BadRequestException('Thiếu nội dung text cần phát âm');
    }

    const startedAt = Date.now();
    const safeLang = lang === 'vi' ? 'vi' : 'ja';
    const safeGender = gender === 'male' ? 'male' : 'female';
    const safeStyle = style === 'sensei' ? 'sensei' : 'neutral';
    const safeLevel =
      level === 'N5' ||
      level === 'N4' ||
      level === 'N3' ||
      level === 'N2' ||
      level === 'N1'
        ? level
        : undefined;

    if ((safeStyle === 'sensei' || safeLang === 'vi') && !user?.id) {
      throw new UnauthorizedException({
        code: 'TTS_AUTH_REQUIRED',
        message:
          'Giọng đọc AI Sensei và tiếng Việt yêu cầu đăng nhập tài khoản Haru.',
      });
    }

    if (!user?.id && text.trim().length > 100) {
      throw new UnauthorizedException({
        code: 'TTS_GUEST_LENGTH_LIMIT',
        message:
          'Đọc đoạn văn dài trên 100 ký tự yêu cầu đăng nhập tài khoản Haru.',
      });
    }

    const audio = await this.audioService.synthesizeSpeech(
      text,
      safeLang,
      safeGender,
      safeStyle,
      {
        userId: user?.id,
        guestIp: req ? extractClientIp(req) : undefined,
        isPro: hasProAccess(user),
      },
      safeLevel,
    );
    if (!audio) {
      this.logger.warn(
        `TTS unavailable lang=${safeLang} len=${text.trim().length}`,
      );
      throw new ServiceUnavailableException(
        'Dịch vụ phát âm tạm bận, sử dụng giọng thiết bị thay thế',
      );
    }

    const total = audio.buffer.byteLength;
    const rangeHeader = req?.headers?.range;

    this.logger.log(
      `TTS ok lang=${safeLang} style=${safeStyle} len=${text.trim().length} bytes=${total} range=${rangeHeader ?? 'full'} ${Date.now() - startedAt}ms`,
    );

    res.setHeader('Content-Type', audio.contentType);
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Cache-Control', 'public, max-age=2592000, immutable');
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');

    if (typeof rangeHeader === 'string' && rangeHeader.startsWith('bytes=')) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
      if (match && (match[1] !== '' || match[2] !== '')) {
        let start: number;
        let end: number;
        if (match[1] === '') {
          const suffix = Number.parseInt(match[2], 10);
          start = Math.max(0, total - suffix);
          end = total - 1;
        } else {
          start = Number.parseInt(match[1], 10);
          end = match[2]
            ? Math.min(Number.parseInt(match[2], 10), total - 1)
            : total - 1;
        }

        if (
          Number.isNaN(start) ||
          Number.isNaN(end) ||
          start > end ||
          start >= total
        ) {
          res.status(416);
          res.setHeader('Content-Range', `bytes */${total}`);
          res.end();
          return;
        }

        const chunk = audio.buffer.subarray(start, end + 1);
        res.status(206);
        res.setHeader('Content-Range', `bytes ${start}-${end}/${total}`);
        res.setHeader('Content-Length', String(chunk.byteLength));
        res.send(chunk);
        return;
      }
    }

    res.setHeader('Content-Length', String(total));
    res.send(audio.buffer);
  }
}
