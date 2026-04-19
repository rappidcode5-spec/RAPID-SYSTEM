import { Controller, Get, Post, Body, HttpCode, HttpStatus, ValidationPipe } from '@nestjs/common';
import { AppService } from './app.service';
class ResetPasswordDto {
  email: string;
}

@Controller('/api/pages/auth/reset-password')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('reset-password')
  @HttpCode(HttpStatus.OK)
  async resetPassword(@Body(ValidationPipe) resetPasswordDto: ResetPasswordDto) {
    return this.appService.resetPassword(resetPasswordDto.email);
  }
}