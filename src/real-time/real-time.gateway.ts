import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
  ConnectedSocket,
  WsException,
} from "@nestjs/websockets";
import { RealTimeService } from "./real-time.service";
import { CreateRealTimeDto } from "./dto/create-real-time.dto";
import { UpdateRealTimeDto } from "./dto/update-real-time.dto";
import { Server, Socket } from "socket.io";
import { Logger, UseGuards } from "@nestjs/common";
import { WsAuthGuard } from "src/auth/auth.guard";
import { AuthenticatedSocket } from "./interface/real-time.interface";
import { SocketResponse } from "./entities/real-time.entity";
import { Message } from "src/message/entities/message.entity";
import { CommonService } from "src/common/common.service";

@WebSocketGateway({
  cors: {
    origin: "*",
  },
})
@UseGuards(WsAuthGuard)
export class RealTimeGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  constructor(
    private readonly realTimeService: RealTimeService,
    private commonService: CommonService
  ) {}
  private readonly logger = new Logger(RealTimeGateway.name);
  private socketMap = new Map<string, Socket>();

  @WebSocketServer()
  server: Server;

  async handleConnection(@ConnectedSocket() client: AuthenticatedSocket) {
    const authToken =
      client.handshake.headers.authorization || client.handshake.auth.authToken;
    const verified = await this.commonService.checkToken(authToken);
    const userId = verified.id;
    this.logger.log(`Client connected: ${client.id}`);
    if (userId) this.socketMap.set(userId, client);
  }

  async handleDisconnect(client: any) {
    const authToken =
      client.handshake.headers.authorization || client.handshake.auth.authToken;
    const verified = await this.commonService.checkToken(authToken);
    const userId = verified.id;
    this.logger.log(`Client disconnected: ${client.id}`);
    if (userId) this.socketMap.delete(userId);
  }

  getSocketByUserId(userId: string): Socket | undefined {
    return this.socketMap.get(userId);
  }

  @SubscribeMessage("joinRooms")
  async joinRooms(
    @ConnectedSocket() clientSocket: AuthenticatedSocket,
    @MessageBody() data: any
  ): Promise<SocketResponse<string[]>> {
    const userId = clientSocket.userInfo?.id;
    if (!userId) {
      throw new WsException("User not authenticated");
    }
    const rooms = await this.realTimeService.getRooms(userId);
    clientSocket.join(rooms);
    const response = {
      data: rooms,
      response: { isOk: true, message: "Joined rooms successfully" },
    };
    this.server.emit(clientSocket.id, response);
    return response;
  }

  @SubscribeMessage("createRealTime")
  create(@MessageBody() createRealTimeDto: CreateRealTimeDto) {
    return this.realTimeService.create(createRealTimeDto);
  }

  emitNewMessage(data: { room?: string; message: Message; socket: Socket }) {
    if (data.room) data.socket.to(data.room).emit("new_message", data.message);
  }
}
