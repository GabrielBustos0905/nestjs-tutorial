import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  signIn() {
    return 'This action returns signIn';
  }

  signUp() {
    return 'This action returns signUp';
  }
}
