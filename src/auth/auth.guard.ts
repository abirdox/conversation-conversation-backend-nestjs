import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { GqlExecutionContext } from "@nestjs/graphql";
import { CommonService } from "../common/common.service.js";
import { WsException } from "@nestjs/websockets";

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

@Injectable()
export class WsAuthGuard implements CanActivate {
  constructor(private readonly commonService: CommonService) { }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const client = context.switchToWs().getClient(); // Socket.IO client
    // const authHeader = client.handshake.headers.authorization || client.handshake.auth.authorization;
    const authToken = client.handshake.headers.authorization || client.handshake.auth.authToken;

    if (!authToken) {
      throw new WsException('Authorization token not found');
    }
    try {
      const verified = await this.commonService.checkToken(authToken);
      if (!verified) {
        throw new WsException('Invalid token');
      }
      client.userInfo = verified;
      return true;
    } catch (err) {
      throw new WsException('Unauthorized');
    }
  }
}
