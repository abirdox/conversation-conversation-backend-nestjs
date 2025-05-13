import { Module } from '@nestjs/common';
import { CommonService } from './common.service';
import { CommonResolver } from './common.resolver';
import { PrismaModule } from 'src/prisma/prisma.module';
import { MailerModule } from '@nestjs-modules/mailer';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [PrismaModule, MailerModule, JwtModule],
  providers: [CommonResolver, CommonService],
  exports: [CommonService]
})
export class CommonModule { }
