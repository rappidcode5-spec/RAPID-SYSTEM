import { Controller, Post, HttpCode, HttpStatus, Body } from '@nestjs/common';
import { AppService } from '../../app.service';

@Controller('auth') // Add appropriate route prefix
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post('reset-password')
  @HttpCode(HttpStatus.OK)
  async resetPassword(@Body('email') email: string): Promise<{ message: string }> {
    return this.appService.resetPassword(email);
  }
}
