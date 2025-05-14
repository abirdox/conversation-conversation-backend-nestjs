import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { GqlExecutionContext } from "@nestjs/graphql";
import { CommonService } from "../common/common.service.js";

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private commonService: CommonService) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const ctx = GqlExecutionContext.create(context);
        const ctxObj = ctx.getContext();
        let headers = ctxObj.req.headers
        let authorization = headers?.authorization
        if (!authorization) {
            const request = context.switchToHttp().getRequest();
            if (request) {
                headers = request.headers
                authorization = request.headers['authorization'];
            }
        }
        console.log(authorization)
        const verified = await this.commonService.checkToken(authorization.split(" ")[1])
        headers.userInfo = verified
        return verified
    }
}

@Injectable()
export class ReAuthGuard implements CanActivate {
    constructor(private commonService: CommonService) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        try {
            const ctx = GqlExecutionContext.create(context);
            const ctxObj = ctx.getContext();
            let headers = ctxObj.req.headers
            const authorization = headers?.authorization
            const verified = await this.commonService.checkRefreshToken(authorization.split(" ")[1])
            ctxObj.req.headers = { ...headers, userInfo: verified };
            return verified
        } catch (error) {
            return false
        }
    }
}
