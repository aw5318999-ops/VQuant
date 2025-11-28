import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'VQuant API - Welcome to the Fintech Platform!';
  }
}


