import { WebSocketGateway, WebSocketServer, SubscribeMessage, MessageBody, ConnectedSocket } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Injectable } from '@nestjs/common';

@Injectable()
@WebSocketGateway({ namespace: '/live', cors: { origin: '*' } })
export class LiveGateway {
  @WebSocketServer()
  server: Server;

  @SubscribeMessage('message')
  onMessage(@MessageBody() body: any, @ConnectedSocket() client: Socket) {
    // Broadcast chat message
    this.server.emit('message', body);
    return { ok: true };
  }

  notifyOrder(order: any) {
    this.server.emit('newOrder', order);
  }

  notifyStockUpdate(productId: string, stock: number) {
    this.server.emit('stockUpdate', { productId, stock });
  }
}

export default LiveGateway;
