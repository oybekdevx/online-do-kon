import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../user/user.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { MailService } from './mail.service';
import { OtpService } from './otp.service';
import { TokenService } from './token.service';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private mailService: MailService,
    private otpService: OtpService,
    private tokenService: TokenService,
  ) {}

  async register(dto: RegisterDto) {
    const exists = await this.userRepository.findOne({ where: { email: dto.email } });
    if (exists) throw new BadRequestException('Bu email allaqachon ro\'yxatdan o\'tgan');

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const user = this.userRepository.create({
      email: dto.email,
      password: hashedPassword,
      phone: dto.phone,
    });
    await this.userRepository.save(user);

    const otp = this.otpService.generate(dto.email);
    await this.mailService.sendOtp(dto.email, otp);

    return { message: 'OTP kod emailingizga yuborildi' };
  }

  async verifyOtp(dto: VerifyOtpDto) {
    this.otpService.verify(dto.email, dto.otp);

    const user = await this.userRepository.findOne({ where: { email: dto.email } });
    if (!user) throw new BadRequestException('Foydalanuvchi topilmadi');

    user.is_verified = true;
    await this.userRepository.save(user);

    return this.tokenService.generateTokens(user);
  }

  async login(dto: LoginDto) {
    const user = await this.userRepository.findOne({ where: { email: dto.email } });
    if (!user) throw new UnauthorizedException('Email yoki parol noto\'g\'ri');

    const isMatch = await bcrypt.compare(dto.password, user.password);
    if (!isMatch) throw new UnauthorizedException('Email yoki parol noto\'g\'ri');

    const otp = this.otpService.generate(dto.email);
    await this.mailService.sendOtp(dto.email, otp);

    return { message: 'OTP kod emailingizga yuborildi' };
  }

  async refresh(refreshToken: string) {
    try {
      const payload = this.tokenService.verify(
        refreshToken,
        process.env.JWT_REFRESH_SECRET!,
      );
      const user = await this.userRepository.findOne({ where: { id: payload.sub } });
      if (!user) throw new UnauthorizedException();
      return this.tokenService.generateTokens(user);
    } catch {
      throw new UnauthorizedException('Refresh token yaroqsiz');
    }
  }
}