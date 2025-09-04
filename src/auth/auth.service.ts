import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../users/user.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private users: Repository<User>,
    private jwt: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const exists = await this.users.findOne({ where: { email: dto.email } });
    if (exists) throw new BadRequestException('Email sudah terdaftar');

    const password = await bcrypt.hash(dto.password, 10);
    const user = this.users.create({ ...dto, password });
    const saved = await this.users.save(user);

    const { password: _pw, ...safe } = saved;
    return safe; // tanpa password
  }

  async login(dto: LoginDto) {
  const user = await this.users.findOne({ where: { email: dto.email } });
  if (!user) throw new UnauthorizedException('Email atau password salah');

  const ok = await bcrypt.compare(dto.password, user.password);
  if (!ok) throw new UnauthorizedException('Email atau password salah');

  const payload = { sub: user.id, email: user.email, role: user.role };
  const access_token = await this.jwt.signAsync(payload);

  // ✅ Tambahkan console log untuk debug
  console.log('🔑 Payload yang dipakai:', payload);
  console.log('🔑 Token hasil sign:', access_token);

  const { password, ...safe } = user;
  return { access_token, user: safe };
}

}