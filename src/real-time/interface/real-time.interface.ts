import { Socket } from 'socket.io';

export interface AuthenticatedSocket extends Socket {
  userInfo?: any; // Put your actual user info type here
}