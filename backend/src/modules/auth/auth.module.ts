import { Module, OnModuleInit } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { resolveJwtSecret } from '../../common/security/security.util';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtStrategy } from './jwt.strategy';
import { SocialAuthVerifierService } from './social-auth-verifier.service';

@Module({
  imports: [
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const secret = resolveJwtSecret(config.get<string>('JWT_SECRET'));
        const expiresIn = (config.get<string>('JWT_EXPIRES_IN') || '7d') as
          `${number}${'s' | 'm' | 'h' | 'd'}` | number;
        return {
          secret,
          signOptions: {
            expiresIn,
          },
        };
      },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy, SocialAuthVerifierService],
  exports: [AuthService, JwtModule, SocialAuthVerifierService],
})
export class AuthModule implements OnModuleInit {
  constructor(private readonly config: ConfigService) {}

  onModuleInit() {
    resolveJwtSecret(this.config.get<string>('JWT_SECRET'));
  }
}
