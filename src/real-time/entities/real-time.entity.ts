export class RealTime {}

export class ResponseEntity {
  isOk: boolean;
  message: string;
}

export class SocketResponse<T = any> {
  data?: T;
  response: ResponseEntity;
}
