import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';

import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';

import { join } from 'path';
import { CommonModule } from './common/common.module';
import { AuthModule } from './auth/auth.module';
import { PrismaService } from './prisma/prisma.service';
import { MailerModule } from '@nestjs-modules/mailer';
import { ConfigModule, ConfigService } from '@nestjs/config';
import genericConfiguration from './configuration/generic.configuration';
import config from './configuration/config';
import { JwtModule } from '@nestjs/jwt';
import { ORG_NAME_EN } from "./configuration/consts"
import { MessageModule } from './message/message.module';
import { UserConnectionModule } from './user-connection/user-connection.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [genericConfiguration],
      validationOptions: {
        allowUnknown: false,
        abortEarly: true,
      },
    }),
    MailerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        transport: {
          service: "gmail",
          host: "smtp.gmail.com",
          port: 587,
          secure: false,
          auth: {
            user: config.mailer_auth_mail,
            pass: config.mailer_auth_password
          },
        },
        defaults: {
          from: '"' + ORG_NAME_EN +'" <' + config.default_mail_sender + '>',
        }
      }),
    }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('settings.jwtSecret'),
        global: true,
        signOptions: { expiresIn: '60s' },
      }),
    }),
    GraphQLModule.forRootAsync<ApolloDriverConfig>({
      driver: ApolloDriver,
      useFactory: () => ({
        playground: false,

        autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
        sortSchema: true,
        plugins: [ApolloServerPluginLandingPageLocalDefault()],
      })
    }),

    UserModule,
    CommonModule,
    AuthModule,
    MessageModule,
    UserConnectionModule,
  ],
  controllers: [AppController],
  providers: [AppService, PrismaService, ConfigService],
})
export class AppModule { }
