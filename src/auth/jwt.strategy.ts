import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), // ambil dari "Authorization: Bearer <token>"
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'rahasia-sangat-aman', // pakai env
    });
  }

  async validate(payload: any) {
    // payload = isi token (misalnya { sub: userId, email: userEmail })
    return { userId: payload.sub, email: payload.email };
  }
}
