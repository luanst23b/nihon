import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  HttpStatus,
  Post,
  Query,
  Req,
  Res,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Request, Response } from 'express';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import {
  resolveJwtSecret,
  timingSafeCompare,
} from '../../common/security/security.util';
import {
  appleSocialSchema,
  googleSocialSchema,
  loginSchema,
  logoutSchema,
  oauthSyncSchema,
  refreshTokenSchema,
  registerSchema,
  socialConsentSchema,
  socialExchangeSchema,
} from './auth.schemas';
import type {
  AppleSocialDto,
  GoogleSocialDto,
  LoginDto,
  LogoutDto,
  OAuthSyncDto,
  RefreshTokenDto,
  RegisterDto,
  SocialConsentDto,
  SocialExchangeDto,
} from './auth.schemas';
import { AuthService } from './auth.service';
import { SocialAuthVerifierService } from './social-auth-verifier.service';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly config: ConfigService,
    private readonly socialVerifier: SocialAuthVerifierService,
  ) {}

  @Post('register')
  register(@Body(new ZodValidationPipe(registerSchema)) dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body(new ZodValidationPipe(loginSchema)) dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  refresh(
    @Body(new ZodValidationPipe(refreshTokenSchema)) dto: RefreshTokenDto,
  ) {
    return this.authService.refreshSession(dto.refreshToken);
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  logout(@Body(new ZodValidationPipe(logoutSchema)) dto: LogoutDto) {
    return this.authService.logout(dto.refreshToken);
  }

  @Get('social/config')
  socialConfig() {
    return this.authService.getPublicSocialConfig();
  }

  @Get('social/google/start')
  async startGoogleRelay(
    @Query('appRedirect') appRedirect: string | undefined,
    @Query('acceptedPrivacy') acceptedPrivacy: string | undefined,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const cleanRedirect = appRedirect?.trim();
    if (!cleanRedirect) {
      throw new BadRequestException('Thiếu appRedirect');
    }
    if (!this.socialVerifier.isAllowedAppRedirect(cleanRedirect)) {
      throw new BadRequestException('Địa chỉ appRedirect không được phép.');
    }
    if (!this.socialVerifier.getPublicSocialConfig().googleRelayEnabled) {
      const target = new URL(cleanRedirect);
      target.searchParams.set('socialError', 'google_not_configured');
      return res.redirect(302, target.toString());
    }
    const callbackUri = this.resolveGoogleCallbackUri(req);
    const url = await this.socialVerifier.createGoogleRelayAuthorizationUrl({
      appRedirect: cleanRedirect,
      callbackUri,
      acceptedPrivacy: acceptedPrivacy === '1' || acceptedPrivacy === 'true',
    });
    return res.redirect(302, url);
  }

  @Get('social/google/callback')
  async finishGoogleRelay(
    @Query('state') state: string | undefined,
    @Query('code') code: string | undefined,
    @Query('error') error: string | undefined,
    @Res() res: Response,
  ) {
    if (!state?.trim()) {
      throw new BadRequestException('Thiếu state xác thực Google');
    }
    const { redirectTo } = await this.socialVerifier.handleGoogleRelayCallback({
      state: state.trim(),
      code,
      error,
    });
    return res.redirect(302, redirectTo);
  }

  @Post('social/exchange')
  @HttpCode(HttpStatus.OK)
  exchangeSocialTicket(
    @Body(new ZodValidationPipe(socialExchangeSchema)) dto: SocialExchangeDto,
  ) {
    return this.authService.exchangeGoogleRelayTicket(dto);
  }

  @Post('social/google')
  @HttpCode(HttpStatus.OK)
  loginWithGoogle(
    @Body(new ZodValidationPipe(googleSocialSchema)) dto: GoogleSocialDto,
  ) {
    return this.authService.loginWithGoogleSocial(dto);
  }

  @Post('social/apple')
  @HttpCode(HttpStatus.OK)
  loginWithApple(
    @Body(new ZodValidationPipe(appleSocialSchema)) dto: AppleSocialDto,
  ) {
    return this.authService.loginWithAppleSocial(dto);
  }

  @Post('social/complete-consent')
  @HttpCode(HttpStatus.OK)
  completeSocialConsent(
    @Body(new ZodValidationPipe(socialConsentSchema)) dto: SocialConsentDto,
  ) {
    return this.authService.completeSocialConsent(dto);
  }

  @Post('oauth')
  syncOAuth(
    @Headers('x-oauth-bridge-secret') bridgeSecret: string | undefined,
    @Body(new ZodValidationPipe(oauthSyncSchema)) dto: OAuthSyncDto,
  ) {
    const dedicatedBridge = this.config
      .get<string>('OAUTH_BRIDGE_SECRET')
      ?.trim();
    const expected =
      dedicatedBridge ||
      resolveJwtSecret(this.config.get<string>('JWT_SECRET'));
    if (!timingSafeCompare(bridgeSecret, expected)) {
      throw new UnauthorizedException('Invalid OAuth bridge signature');
    }
    return this.authService.syncOAuth(dto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  me(@CurrentUser() user: AuthUser) {
    return this.authService.getMe(user.id);
  }

  private resolveGoogleCallbackUri(req: Request): string {
    const explicitPublic = this.config
      .get<string>('BACKEND_PUBLIC_URL')
      ?.trim()
      .replace(/\/+$/, '');
    if (explicitPublic) {
      return `${explicitPublic}/api/auth/social/google/callback`;
    }
    const host = req.get('host') || 'localhost:3001';
    const proto = req.protocol === 'https' ? 'https' : 'http';
    return `${proto}://${host}/api/auth/social/google/callback`;
  }
}
