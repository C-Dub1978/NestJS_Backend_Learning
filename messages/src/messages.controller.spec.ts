import { Test, TestingModule } from '@nestjs/testing';
import { MessagesService } from './messages.service.js';
import { MessagesController } from './messages.controller.js';

describe('MessagesController', () => {
  let messagesController: MessagesController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [MessagesController],
      providers: [MessagesService],
    }).compile();

    messagesController = app.get<MessagesController>(MessagesController);
  });

  describe('root', () => {
  });
});
