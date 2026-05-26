import {
  Body,
  Controller,
  Post,
  UseGuards,
  Req,
} from '@nestjs/common';

import { JwtGuard } from './jwt/jwt.guard';
import { AuthService } from './auth.service';
import { LoginDto } from './login.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  register(@Body() body: LoginDto) {
    return this.authService.register(
      body.email,
      body.password,
    );
  }

  @Post('login')
  login(@Body() body: LoginDto) {
    return this.authService.login(
      body.email,
      body.password,
    );
  }

  @UseGuards(JwtGuard)
  @Post('profile')
  getProfile(@Req() req: any) {
    return req.user;
  }
}