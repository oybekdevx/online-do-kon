import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class OtpService {
  private otpStore = new Map<string, { otp: string; expires: Date }>();

  generate(email: string): string {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expires = new Date(Date.now() + 5 * 60 * 1000);
    this.otpStore.set(email, { otp, expires });
    return otp;
  }

  verify(email: string, otp: string): void {
    const stored = this.otpStore.get(email);
    if (!stored) throw new BadRequestException('OTP topilmadi');
    if (new Date() > stored.expires) throw new BadRequestException('OTP muddati tugagan');
    if (stored.otp !== otp) throw new BadRequestException('OTP noto\'g\'ri');
    this.otpStore.delete(email);
  }
}