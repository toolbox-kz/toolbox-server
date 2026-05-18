import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { JwtPayload } from './jwt.strategy';
import { SafeUser, UsersService } from '../users/users.service';

type AuthResponse = {
  token: string;
  user: SafeUser;
};

const DEFAULT_JWT_EXPIRES_IN_SECONDS = 60 * 60 * 24 * 7;

@Injectable()
export class AuthService {
  private readonly saltRounds = 10;

  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async register(dto: RegisterDto): Promise<AuthResponse> {
    const existingUser = await this.usersService.findByPhone(dto.phone);

    if (existingUser) {
      throw new ConflictException('User with this phone already exists');
    }

    const passwordHash = await bcrypt.hash(dto.password, this.saltRounds);
    const user = await this.usersService.create({
      phone: dto.phone,
      passwordHash,
    });

    return {
      token: await this.signToken(user.id, user.phone),
      user: this.usersService.toSafeUser(user),
    };
  }

  async login(dto: LoginDto): Promise<AuthResponse> {
    const user = await this.usersService.findByPhone(dto.phone);

    if (!user) {
      throw new UnauthorizedException('Invalid phone or password');
    }

    const passwordMatches = await bcrypt.compare(dto.password, user.passwordHash);

    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid phone or password');
    }

    return {
      token: await this.signToken(user.id, user.phone),
      user: this.usersService.toSafeUser(user),
    };
  }

  async me(userId: number): Promise<SafeUser> {
    const user = await this.usersService.findById(userId);

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    return this.usersService.toSafeUser(user);
  }

  private async signToken(userId: number, phone: string): Promise<string> {
    const payload: JwtPayload = { userId, phone };

    return this.jwtService.signAsync(payload, {
      secret: this.configService.getOrThrow<string>('JWT_SECRET'),
      expiresIn:
        this.configService.get<number>('JWT_EXPIRES_IN') ??
        DEFAULT_JWT_EXPIRES_IN_SECONDS,
    });
  }
}
