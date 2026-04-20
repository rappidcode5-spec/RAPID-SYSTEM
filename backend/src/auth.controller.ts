import { Controller, Post, Body} from '@nestjs/common';

@Controller('api/v1/auth')
export class AuthController {
    //simulates our database 
    private users = [
        {email: 'student@school.edu', isVerified: false, code: '123456'}

    ];
    @Post('verify-email')
    verifyEmail(@Body() body: {email: string; verification_code: string}){
        const {email,verification_code} = body;
        const user = this.users.find(u=> u.email ===email);
        if(!user){
            return{status:404, message: 'user not found'};
        }
        if(user.code === verification_code){
            user.isVerified = true;
            return{
                message: 'Email verified successfully!',
                verified: user.isVerified
            };
        }
        return{status: 400, message: 'Invalid code'};
    }
}
