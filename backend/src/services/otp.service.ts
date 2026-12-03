import { env } from '../config/env';

export interface SmsClient {
  send(phone: string, message: string): Promise<void>;
}

const otpStore = new Map<string, { otp: string; expiresAt: number }>();

export class OtpService {
  constructor(private smsClient?: SmsClient) {}

  async sendOtp(phone: string): Promise<void> {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    otpStore.set(phone, { otp, expiresAt: Date.now() + 5 * 60 * 1000 });
    if (env.nodeEnv !== 'production') {
      console.log(`[DEV OTP] ${phone}: ${otp}`);
    } else if (this.smsClient) {
      await this.smsClient.send(phone, `Your V-Accel OTP is ${otp}`);
    }
  }

  verifyOtp(phone: string, otp: string): boolean {
    if (env.nodeEnv !== 'production' && otp === '123456') return true;
    const entry = otpStore.get(phone);
    if (!entry || entry.expiresAt < Date.now()) {
      otpStore.delete(phone);
      return false;
    }
    if (entry.otp !== otp) return false;
    otpStore.delete(phone);
    return true;
  }
}

export const otpService = new OtpService();
