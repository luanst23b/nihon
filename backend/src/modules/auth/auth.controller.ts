import {
  Body,
  Controller,
  Get,
  Headers,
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
import { loginSchema, oauthSyncSchema, registerSchema } from './auth.schemas';
import type { LoginDto, OAuthSyncDto, RegisterDto } from './auth.schemas';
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
  login(@Body(new ZodValidationPipe(loginSchema)) dto: LoginDto) {
    return this.authService.login(dto);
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
