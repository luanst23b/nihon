import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtStrategy } from './jwt.strategy';

@Module({
  imports: [
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const jwtSecret = config.get<string>('JWT_SECRET');
        if (process.env.NODE_ENV === 'production' && !jwtSecret) {
          throw new Error(
            'JWT_SECRET must be set in production environment variables',
          );
        }
        const expiresIn = (config.get<string>('JWT_EXPIRES_IN') || '7d') as
          `${number}${'s' | 'm' | 'h' | 'd'}` | number;
        return {
          secret: jwtSecret || 'nihon-dev-jwt-secret-fallback',
          signOptions: {
            expiresIn,
          },
        };
      },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  exports: [AuthService, JwtModule],
})
export class AuthModule {}
