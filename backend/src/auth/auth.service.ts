import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {

    private users: any[] = [];

    isValidUnimaEmail(email: string): boolean {
        if(!email) return false;

        return email.endsWith("@unima.ac.mw");
    }
    
}
