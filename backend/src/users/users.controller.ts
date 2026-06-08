import { Controller, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('register')
  async register(@Body() body: { name: string; email: string; password: string; role: string }) {
    return this.usersService.register(body.name, body.email, body.password, body.role);
  }

  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    const user = await this.usersService.login(body.email, body.password);
    if (!user) return { success: false, message: 'Email sau parola gresite' };
    return { success: true, user };
  }
}