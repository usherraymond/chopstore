import { Controller, Post, Body, UseGuards, Get, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthDto } from './auth.dto';
import { JwtAuthGuard } from './jwt-auth.guard';

import type { Request } from 'express';
import { JwtService } from '@nestjs/jwt';





@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService ,
   private readonly jwtService: JwtService, 
  ) { }

  @Post('login')
  async login(@Body() body: AuthDto) {
    return this.authService.login(body.email, body.password);
  }

  @Post('signup')
  async signup(@Body() body: { email: string; password: string; username?: string }) {
    return this.authService.signup(body.email, body.password, body.username);
  }



  @UseGuards(JwtAuthGuard)
  @Get('profile')
  async profile(@Req() req: Request) {
    if (!req.user) {
      return { message: 'Utilisateur non authentifié' };
    }
    return req.user;
  }


  //  Route de test pour vérifier le token
  @UseGuards(JwtAuthGuard)
  @Get('me')
  async getProfile(@Req() req) {
    return req.user; // ce que ton JwtStrategy retourne
  }


  @Get('debug-token')
  generateDebugToken() {
  return {
    token: this.jwtService.sign({
      sub: 1,
      username: 'martin',
      email: 'martin@gmail.com',
      role: 'user',
    }),
  };
}



}



