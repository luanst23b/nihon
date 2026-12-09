import {
  BadRequestException,
  Controller,
  Get,
  Query,
  Res,
  ServiceUnavailableException,
} from '@nestjs/common';
import type { Response } from 'express';
import { AudioService } from './audio.service';

@Controller('audio')
export class AudioController {
  constructor(private readonly audioService: AudioService) {}

  @Get('tts')
  async tts(
    @Query('text') text: string | undefined,
    @Query('lang') lang: string | undefined,
    @Query('gender') gender: string | undefined,
    @Query('style') style: string | undefined,
    @Res() res: Response,
  ) {
    if (!text || !text.trim()) {
      throw new BadRequestException('Thiếu nội dung text cần phát âm');
    }

    const safeLang = lang === 'vi' ? 'vi' : 'ja';
    const safeGender = gender === 'male' ? 'male' : 'female';
    const safeStyle = style === 'sensei' ? 'sensei' : 'neutral';
    const audio = await this.audioService.synthesizeSpeech(
      text,
      safeLang,
      safeGender,
      safeStyle,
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
