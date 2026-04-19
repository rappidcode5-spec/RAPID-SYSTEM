import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  async resetPassword(email: string): Promise<{ message: string }> {
    // Add your password reset logic here
    return { message: `Password reset email sent to ${email}` };
  }
}