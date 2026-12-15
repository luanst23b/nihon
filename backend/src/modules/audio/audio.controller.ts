import {
  BadRequestException,
  Controller,
  Get,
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
  constructor(private readonly audioService: AudioService) {}

  @UseGuards(OptionalJwtAuthGuard)
  @Get('tts')
  async tts(
    @Query('text') text: string | undefined,
    @Query('lang') lang: string | undefined,
    @Query('gender') gender: string | undefined,
    @Query('style') style: string | undefined,
    @Res() res: Response,
    @CurrentUser() user?: AuthUser | null,
    @Req() req?: Request,
  ) {
    if (!text || !text.trim()) {
      throw new BadRequestException('Thiếu nội dung text cần phát âm');
    }

    const safeLang = lang === 'vi' ? 'vi' : 'ja';
    const safeGender = gender === 'male' ? 'male' : 'female';
    const safeStyle = style === 'sensei' ? 'sensei' : 'neutral';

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
    );
    if (!audio) {
      throw new ServiceUnavailableException(
        'Dịch vụ phát âm tạm bận, sử dụng giọng trình duyệt thay thế',
      );
    }

    res.setHeader('Content-Type', audio.contentType);
    res.setHeader('Content-Length', String(audio.buffer.byteLength));
    res.setHeader('Cache-Control', 'public, max-age=2592000, immutable');
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    res.send(audio.buffer);
  }
}
