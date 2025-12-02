import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';
import { RefreshService } from './refresh.service';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private configService: ConfigService,
    private refreshService: RefreshService,
  ) {}

  async register(dto: CreateUserDto) {
    const existing = await this.usersService.findByEmail(dto.email);
    if (existing) {
      throw new UnauthorizedException('User already exists');
    }
    const user = await this.usersService.create(dto);
    const access = this.signUser(user);
    const refresh = await this.refreshService.createAndStoreRefreshToken(user);
    return { ...access, refresh_token: refresh };
  }

  async validateUser(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) return null;
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return null;
    return user;
  }

  async login(email: string, password: string) {
    const user = await this.validateUser(email, password);
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const access = this.signUser(user);
    const refresh = await this.refreshService.createAndStoreRefreshToken(user);
    return { ...access, refresh_token: refresh };
  }

  signUser(user: any) {
    const payload = { sub: user.id, email: user.email, role: user.role };
    const accessToken = this.jwtService.sign(payload);
    return { access_token: accessToken };
  }

  async refresh(refreshToken: string) {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
      } as any);
      const userId = payload.sub as string;
      const ok = await this.refreshService.verifyRefreshToken(userId, refreshToken);
      if (!ok) throw new UnauthorizedException('Invalid refresh token');
      const user = await this.usersService.findById(userId);
      if (!user) throw new UnauthorizedException('Invalid user');
      const access = this.signUser(user);
      return { ...access };
    } catch (e) {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  async logout(userId: string) {
    await this.refreshService.revokeRefreshToken(userId);
  }
}

export default AuthService;
