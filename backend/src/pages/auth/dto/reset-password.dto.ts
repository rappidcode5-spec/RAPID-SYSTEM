import { IsString, IsEmail, IsNotEmpty } from 'class-validator';

export class ResetPasswordDto {
  @IsString({ message: 'Email must be a string' })
  @IsEmail({}, { message: 'Please provide a valid email address' })
  @IsNotEmpty({ message: 'Email is required' })
  email: string;
}