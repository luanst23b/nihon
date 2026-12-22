import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  HttpStatus,
  Post,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import {
  resolveJwtSecret,
  timingSafeCompare,
} from '../../common/security/security.util';
import {
  loginSchema,
  logoutSchema,
  oauthSyncSchema,
  refreshTokenSchema,
  registerSchema,
} from './auth.schemas';
import type {
  LoginDto,
  LogoutDto,
  OAuthSyncDto,
  RefreshTokenDto,
  RegisterDto,
} from './auth.schemas';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly config: ConfigService,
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
}
