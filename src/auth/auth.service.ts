import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CommonService } from 'src/common/common.service';
import { ContactOTPSignInInput, ContactOTPSignInput, ContactSignInInput } from './dto/auth.input';
import { Auth, ContactOTPSign, SignInToken } from './entities/auth.entity';

@Injectable()
export class AuthService {

  constructor(
    private prisma: PrismaService,
    private commonService: CommonService,
  ) { }

  // async contactOTPSign(data: ContactOTPSignInput): Promise<ContactOTPSign> {
  //   try {
  //     const signupEmailOTP = await this.commonService.sendEmailOTP(data.contact, "Signup OTP")
  //     if (!signupEmailOTP) return { contact: data.contact, response: { isOk: false, message: "OTP send failed to your contact!" } }
  //     return { contact: data.contact, response: { isOk: true, message: "OTP send successfully to your contact!" } }
  //   } catch (error) {
  //     console.log(error)
  //     throw error
  //   }
  // }

  // async contactOTPSignIn(data: ContactOTPSignInInput, agentId?: string): Promise<SignInToken> {
  //   try {
  //     const isContactOTPVerified = await this.commonService.isContactOTPVerified(data.contact, data.OTP)
  //     if (!isContactOTPVerified.success) return {
  //       token: {
  //         accessToken: "",
  //         refreshToken: ""
  //       },
  //       response: {
  //         isOk: false,
  //         message: isContactOTPVerified.message,
  //         messageBn: isContactOTPVerified?.messageBn
  //       }
  //     }

  //     let user = await this.prisma.user.findFirst({
  //       where: {
  //         email: data.contact
  //       }
  //     })
  //     if (!user) {
  //       user = await this.prisma.user.create({
  //         data: {
  //           email: data.contact,
  //           isActive: true,
  //         }
  //       })
  //     }

  //     return {
  //       userId: user.id,
  //       token: await this.commonService.createToken(user),
  //       response: {
  //         isOk: true,
  //         message: "OTP verified",
  //         messageBn: "OTP ভ্যারিফাইড"
  //       }
  //     }
  //   }
  //   catch (error) {
  //     console.log(error)
  //     return {
  //       token: {
  //         accessToken: "",
  //         refreshToken: ""
  //       },
  //       response: {
  //         isOk: false,
  //         message: "Something went wrong!",
  //         messageBn: "কিছু ভুল হয়েছে!"
  //       }
  //     }
  //   }
  // }

  // async contactSignIn(data: ContactSignInInput): Promise<SignInToken> {
  //   try {

  //     let user = await this.prisma.user.findFirst({
  //       where: {
  //         email: data.contact
  //       }
  //     })
  //     if(!user) return {
  //       token: {
  //         accessToken: "",
  //         refreshToken: ""
  //       },
  //       response: {
  //         isOk: false,
  //         message: "User doesn't exists",
  //         messageBn: "ভুল ইউজার!"
  //       }
  //     }
  //     if (!user.password) return {
  //       token: {
  //         accessToken: "",
  //         refreshToken: ""
  //       },
  //       response: {
  //         isOk: false,
  //         message: "Please set the password!",
  //         messageBn: "আগে পাসওয়ার্ড সেট করুন!"
  //       }
  //     }
  //     const isPasswordMatch = await this.commonService.isPasswordMatch(data.password, user.password)
  //     if(!isPasswordMatch) return {
  //       token: {
  //         accessToken: "",
  //         refreshToken: ""
  //       },
  //       response: {
  //         isOk: false,
  //         message: "Wrong password!",
  //         messageBn: "ভুল পাসওয়ার্ড !"
  //       }
  //     }

  //     return {
  //       userId: user.id,
  //       token: await this.commonService.createToken(user),
  //       response: {
  //         isOk: true,
  //         message: "Sign in successfully!",
  //         messageBn: "সাইন ইন সফল হয়েছে।"
  //       }
  //     }
  //   }
  //   catch (error) {
  //     return {
  //       token: {
  //         accessToken: "",
  //         refreshToken: ""
  //       },
  //       response: {
  //         isOk: false,
  //         message: "Something went wrong!",
  //         messageBn: "কিছু ভুল হয়েছে!"
  //       }
  //     }
  //   }
  // }

  // async reAuth(userInfo: any): Promise<Auth> {
  //   return await this.commonService.createToken(userInfo)
  // }

}
