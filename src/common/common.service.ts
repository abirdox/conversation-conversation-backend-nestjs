import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from 'src/prisma/prisma.service';
import { otpMailTemplate } from 'src/configuration/templates';
import config from 'src/configuration/config';
import { MailerService } from '@nestjs-modules/mailer';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Settings } from 'src/configuration/consts';
import dayjs from 'dayjs';
// import { User } from '@prisma/client';

@Injectable()
export class CommonService {

  constructor(
    private prisma: PrismaService,
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
    private readonly mailerService: MailerService
  ) { }

  settingsEnvInfo(): Settings {
    let settings = this.configService.get<Settings>('settings');
    if (!settings) {
      throw new Error('Settings not found');
    }
    return settings;
  }

  async createOTP(): Promise<string> {
    const otp = Math.floor(1000 + Math.random() * 9000);
    return otp.toString();
  }

  // async saveOTP(OTP: string, contact: string): Promise<boolean> {
  //   try {
  //     const userOTPExists = await this.prisma.userOTP.findUnique({
  //       where: {
  //         contact: contact
  //       }
  //     })
  //     if (userOTPExists) {
  //       await this.prisma.userOTP.update({
  //         where: {
  //           contact: contact
  //         },
  //         data: {
  //           OTP
  //         }
  //       })
  //     } else {
  //       await this.prisma.userOTP.create({
  //         data: {
  //           contact: contact,
  //           OTP
  //         }
  //       })
  //     }
  //     return true
  //   }
  //   catch (e) {
  //     return false
  //   }
  // }

  // async sendEmailOTP(mailAddress: string, subject: string = "OTP") {
  //   const OTP = await this.createOTP()
  //   const email = otpMailTemplate(OTP)
  //   const saveOTP = await this.saveOTP(OTP, mailAddress)
  //   if (!saveOTP) return false
  //   return await this.sendEmail(email, mailAddress, subject)
  // }

  // async isContactOTPVerified(contact: string, OTP: string): Promise<{ success: boolean, message: string, messageBn?: string }> {
  //   try {
  //     const userOTPExists = await this.prisma.userOTP.findUnique({
  //       where: {
  //         contact: contact
  //       }
  //     })
  //     if (!userOTPExists) return { success: false, message: "Contact does not exist", messageBn: "কন্ট্রাক্ট এন্টিটি পাওয়া যাচ্ছে না" }

  //     const matchedOTP = userOTPExists.OTP == OTP;
  //     if (!matchedOTP) return { success: false, message: "OTP doesn't not match", messageBn: "ভুল OTP প্রদান করা হয়েছে!" }

  //     const isDateExpired = await this.isDateExpired(userOTPExists.updatedAt);
  //     if (isDateExpired) return { success: false, message: "OTP expired", messageBn: "OTP এর মেয়াদ শেষ!" }

  //     // await this.prisma.userOTP.delete({
  //     //   where: {
  //     //     id: userOTPExists.id
  //     //   }
  //     // })
  //     // this.removeExpiredOTP()

  //     return { success: true, message: "OTP matched", messageBn: "OTP সঠিক!" }
  //   } catch (error) {
  //     return { success: false, message: error }
  //   }
  // }

  // async removeExpiredOTP() {
  //   try {
  //     const dateTime = await this.toMongoDBTimeStamp(new Date(await this.changeDateTime(new Date(), '-')))
  //     console.log(dateTime)
  //     let fetchResult = await this.prisma.userOTP.findMany({
  //       where: {
  //         updatedAt: {
  //           lt: dateTime.toString()
  //         }
  //       }
  //     })
  //     let ids = fetchResult.map((phoneOTP) => phoneOTP.id)
  //     let deleteResult = await this.prisma.userOTP.deleteMany({
  //       where: {
  //         id: {
  //           in: ids
  //         }
  //       }
  //     });
  //     return ids;
  //   } catch (error) {
  //     console.error(error)
  //     return [];
  //   }
  // }

  async isDateExpired(date: Date, seconds?: number) {
    const life = seconds ?? (this.settingsEnvInfo())?.OTPLifeTime ?? 300;
    const declared = new Date(date);
    let lifeTime = new Date(declared.getTime() + 1000 * life);
    return new Date() >= lifeTime
  }

  toDateStamp(date: Date) {
    return dayjs(date, 'DD MMM, YYYY')
  }

  async toPostgresTimeStamp(date: Date) {
    return dayjs(date, 'YYYY-MM-DD HH:mm:ss.SSSZZ')
  }

  async toMongoDBTimeStamp(date: Date) {
    return dayjs(date, 'YYYY-MM-DDTHH:mm:ssZ')
  }

  async changeDateTime(date: Date, sign: '+' | '-', seconds?: number) {
    let life = seconds ?? (this.settingsEnvInfo())?.OTPLifeTime ?? 300;
    if (sign === '-') life = life * (-1)
    const declared = new Date(date);
    let newLifeTime = new Date(declared.getTime() + 1000 * life);
    return newLifeTime
  }

  async sendEmail(email: string, mailAddress: string, subject: string) {
    let response = await this.mailerService
      .sendMail({
        to: mailAddress,
        from: config.default_mail_sender,
        subject,
        html: `${email}`,
      })
    console.log("response: ", response)
    if (response.response.includes("250 2.0.0 OK")) return true;
    else return false;
  }

  // async createToken(payload: User) {
  //   const { jwtSecret: secret, privateKey } = this.settingsEnvInfo()
  //   let token = await this.jwtService.signAsync({ ...payload, dateTime: new Date() }, { secret, privateKey })
  //   return { accessToken: token, refreshToken: token }
  // }

  async checkToken(token: string) {
    try {
      const currentDateTime = new Date();
      const { jwtSecret: secret, privateKey, accessTokenLife, refreshTokenLife } = this.settingsEnvInfo();
      let verified = await this.jwtService.verifyAsync(token, { secret });
      // const tokenTime = new Date(verified.dateTime);
      // let tokenAccessTime = new Date(tokenTime.getTime() + 1000 * accessTokenLife);
      // if (tokenAccessTime < currentDateTime) return false

      // const checkUserExists = await this.prisma.platformUser.findUnique({
      //   where: {
      //     id: verified.id
      //   }
      // })
      // if (!checkUserExists) return false
      return verified;
    } catch (error) {
      return false
    }
  }

  async checkRefreshToken(token: string) {
    try {
      const currentDateTime = new Date();
      const { jwtSecret: secret, privateKey, accessTokenLife, refreshTokenLife } = this.settingsEnvInfo();
      let verified = await this.jwtService.verifyAsync(token, { secret });
      const tokenTime = new Date(verified.dateTime);
      let tokenRefreshTime = new Date(tokenTime);
      tokenRefreshTime.setSeconds(tokenTime.getSeconds() + refreshTokenLife);
      if (tokenRefreshTime < currentDateTime) return false
      return verified;
    } catch (error) {
      return false
    }
  }

  async bcryptPassword(password: string) {
    const saltOrRounds = await this.configService.get('settings.saltOrRounds');
    return await bcrypt.hash(password, saltOrRounds);
  }

  async isPasswordMatch(password: string, hash: string) {
    return await bcrypt.compare(password, hash);
  }

}
