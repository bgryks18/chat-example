import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server } from 'ws';
import { JoinDto, MessageDto } from './dto/chat-events.dto';

interface WsClient {
  readyState?: number;
  send?(data: string | Buffer): void;
}

@WebSocketGateway({ path: '/ws' })
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server!: Server;

  private readonly clientToUsername = new Map<WsClient, string>();

  private broadcast(payload: object): void {
    if (!this.server?.clients) return;
    const raw = JSON.stringify(payload);
    this.server.clients.forEach((client: WsClient) => {
      if (client.readyState === 1 && client.send) {
        client.send(raw);
      }
    });
  }

  handleConnection(_client: WsClient): void {}

  handleDisconnect(client: WsClient): void {
    const username = this.clientToUsername.get(client);
    if (username) {
      this.clientToUsername.delete(client);
      this.broadcast({ event: 'user_left', username });
    }
  }

  @SubscribeMessage('join')
  handleJoin(
    @MessageBody() dto: JoinDto,
    @ConnectedSocket() client: WsClient,
  ): void {
    const username = (dto?.username ?? '').trim() || 'Anonim';
    this.clientToUsername.set(client, username);
    this.broadcast({ event: 'user_joined', username });
  }

  @SubscribeMessage('message')
  handleMessage(
    @MessageBody() dto: MessageDto,
    @ConnectedSocket() client: WsClient,
  ): void {
    const username = this.clientToUsername.get(client) ?? 'Anonim';
    const text = (dto?.text ?? '').trim();
    if (!text) return;
    this.broadcast({
      event: 'message',
      user: username,
      text,
      timestamp: new Date().toISOString(),
    });
  }
}
