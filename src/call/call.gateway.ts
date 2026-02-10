import { ConnectedSocket, MessageBody, SubscribeMessage, WebSocketGateway } from '@nestjs/websockets';
import { Socket } from 'socket.io';

@WebSocketGateway({ cors: true })
export class CallGateway {
  @SubscribeMessage('join')
  handleJoin(@MessageBody() roomId: string, @ConnectedSocket() socket: Socket) {
    const clients = socket.nsp.adapter.rooms.get(roomId)?.size || 0;

    socket.join(roomId);

    // If someone was already there, notify them
    if (clients > 0) {
      socket.to(roomId).emit('user-joined');
    }
  }


  @SubscribeMessage('offer')
  handleOffer(@MessageBody() data: any, @ConnectedSocket() socket: Socket) {
    socket.to(data.roomId).emit('offer', data.offer);
  }

  @SubscribeMessage('answer')
  handleAnswer(@MessageBody() data: any, @ConnectedSocket() socket: Socket) {
    socket.to(data.roomId).emit('answer', data.answer);
  }

  @SubscribeMessage('ice-candidate')
  handleIceCandidate(@MessageBody() data: any, @ConnectedSocket() socket: Socket) {
    socket.to(data.roomId).emit('ice-candidate', data.candidate);
  }
}
