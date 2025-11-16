import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import * as dotenv from 'dotenv';
import { AuthService } from './auth.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PassportModule } from '@nestjs/passport';
import { AuthUserGuard } from './guards/ auth.guard';
import { RolesGuard } from './guards/role.guard';

dotenv.config();

@Module({
  imports: [
    TypeOrmModule.forRoot(),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: {
        expiresIn: parseInt(process.env.EXPIRES!)|| 3600,
      }
    }),
  ],
  providers: [
    AuthService
  ]
})
export class AuthModule {}