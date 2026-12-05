import { Module } from '@nestjs/common';
import { MessagesController } from './messages.controller.js';
import { MessagesRepository } from './messages.repository.js';
import { MessagesService } from './messages.service.js';

@Module({
  imports: [],
  controllers: [MessagesController],
  providers: [MessagesRepository, MessagesService],
})

export class MessagesModule {}

