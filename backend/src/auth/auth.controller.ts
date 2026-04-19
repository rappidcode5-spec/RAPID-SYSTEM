import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {

  constructor(private authService: AuthService) {}

  @Post('validate-email')
  validateEmail(@Body() body: any) {

    const email = body.email;

    const isValid = this.authService.isValidUnimaEmail(email);

    if (!isValid) {
      return {
        status: "error",
        valid: false,
        message: "Not a school email"
      };
    }

    return {
      status: "success",
      valid: true,
      message: "Valid school email"
    };
  }
}



