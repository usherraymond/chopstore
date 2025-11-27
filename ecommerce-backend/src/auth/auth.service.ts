import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

 
  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) throw new UnauthorizedException('Email ou mot de passe invalide');

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new UnauthorizedException('Email ou mot de passe invalide');

    
    const token = await this.signToken(
      user.id,
      user.email,
      user.username ?? undefined,
      user.role ?? undefined,
    );

    return { access_token: token };
  }


  async signup(email: string, password: string, username?: string) {
    const hashed = await bcrypt.hash(password, 10);

    const newUser = await this.prisma.user.create({
      data: { email, password: hashed, username },
    });

    
    const token = await this.signToken(
      newUser.id,
      newUser.email,
      newUser.username ?? undefined,
      newUser.role ?? undefined,
    );

    return { access_token: token };
  }

  
  async signToken(
    id: number,
    email: string,
    username?: string,
    role?: string,
  ) {
    const payload = { sub: id, email, username, role };
    return this.jwtService.signAsync(payload, {
      secret: process.env.JWT_SECRET,
    });
  }
}







