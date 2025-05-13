export enum phases {
    "DEVELOPMENT",
    "PRODUCTION"
}
export interface DatabaseConfigurationInterface {
    type: any;
    host: string;
    port: number;
    username: string;
    password: string;
    database: string;
    synchronize: boolean;
}

export interface Settings {
    OTPLifeTime: number
    saltOrRounds: number
    jwtSecret: string
    privateKey: string
    accessTokenLife: number
    refreshTokenLife: number
    cors: string[]
    socket: string
}

export const ORG_NAME_EN = process.env.ORG_NAME ?? "ABDox Auth Service"
export const ORG_FIRST_ADDRESS_LINE_EN = "C-8, #54, Green Model Town"
export const ORG_SECOND_ADDRESS_LINE_EN = "Dhaka, Bangladesh"