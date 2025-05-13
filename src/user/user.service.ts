import { Injectable } from '@nestjs/common';
import { UpdateUserPasswordInput } from './dto/update-user.input';
import { PrismaService } from 'src/prisma/prisma.service';
import { CommonService } from 'src/common/common.service';
import { ResponseEntity } from 'src/common/entities/common.entity';

@Injectable()
export class UserService {

  constructor(
    private prisma: PrismaService,
    private commonService: CommonService
  ) { }

  async updatePassword(id: string, updateUserPasswordInput: UpdateUserPasswordInput): Promise<ResponseEntity> {
    try {
      let checkUserExists = await this.prisma.user.findUnique({
        where: {
          id
        }
      })
      if (!checkUserExists) return { isOk: false, message: "Invalid user." }

      if (checkUserExists.password) {
        if (!updateUserPasswordInput.oldPassword) return {
          isOk: false,
          message: "User already exists, Go to login page or please provide old password to set new Password!",
          messageBn: "ব্যবহারকারী ইতিমধ্যেই বিদ্যমান, লগইন পৃষ্ঠায় যান অথবা নতুন পাসওয়ার্ড সেট করতে পুরানো পাসওয়ার্ড দিন!"
        }
        if (updateUserPasswordInput.password !== updateUserPasswordInput.confirmPassword) return {
          isOk: false,
          message: "Confirm password doesn't match!",
          messageBn: "নিশ্চিতকরন পাসওয়ার্ড মিলেনি।"
        }
        if (updateUserPasswordInput.password === updateUserPasswordInput.oldPassword) return {
          isOk: false,
          message: "Password remain unchanged!",
          messageBn: "পাসওয়ার্ডে পরিবর্তন নেই।"
        }
        const match = await this.commonService.isPasswordMatch(updateUserPasswordInput.oldPassword, checkUserExists.password);
        if (!match) return {
          isOk: false,
          message: "Password doesn't match!",
          messageBn: "পাসওয়ার্ড মিলেনি"
        };
      }
      if (updateUserPasswordInput.password) updateUserPasswordInput.password = await this.commonService.bcryptPassword(updateUserPasswordInput.password)

      await this.prisma.user.update({
        where: {
          id
        },
        data: { password: updateUserPasswordInput.password, hasPassword: true }
      })
      return {
        isOk: true,
        message: "User password updated successfully.",
        messageBn: "ইউজারের পাসওয়ার্ড সফলভাবে আপডেট হয়েছে।"
      }
    } catch (error) {
      console.error(error)
      return {
        isOk: false,
        message: "Something went wrong!",
        messageBn: "কিছু সমস্যা হয়েছে!"
      }
    }
  }
}
