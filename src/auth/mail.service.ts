import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  constructor(private configService: ConfigService) {}

  async sendOtp(email: string, otp: string): Promise<void> {
    const transporter = nodemailer.createTransport({
      host: this.configService.get('MAIL_HOST'),
      port: 587,
      auth: {
        user: this.configService.get('MAIL_USER'),
        pass: this.configService.get('MAIL_PASS'),
      },
    });

    await transporter.sendMail({
      from: this.configService.get('MAIL_USER'),
      to: email,
      subject: 'Cyber E-Commerce — OTP Code',
      text: `Sizning OTP kodingiz: ${otp} (5 daqiqa ichida amal qiladi)`,
    });
  }
}