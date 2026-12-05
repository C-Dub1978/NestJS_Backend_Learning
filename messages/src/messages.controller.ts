import { Controller, Get, Param, Post, Body, NotFoundException } from '@nestjs/common';
import { MessagesService } from './messages.service.js';
import { CreateMessageDto } from './DTOs/create-message.dto.js';
import { Message } from './types/types.js';

// The controller decorator is a 'class' decorator because its on the entire class context
// The decorators passed into the createMessage() and the getMessage() methods are 'method' decorators.
// The Body() and Param() decorators are ALSO known as 'Argument' decorators
@Controller('/messages')
export class MessagesController {
  constructor(private messagesService: MessagesService) {}

  // We are prefixing /meessages in the overall controller, so no need to prefix on the individual routes!
  @Get()
  async getMessages(): Promise<string[]> {
    return this.messagesService.findAll();
  }

  @Post()
  async createMessage(@Body() body: CreateMessageDto): Promise<Message | null> {
    console.log('Body passed: ', body);
    // Pipes are made avaialble to transform inbound data.We can use default pipes that ship with NestJS, or we can create our own pipes!
    return this.messagesService.create(body.content);
  }

  // Using multiple decorators, we will extract everything we need from the request. We can use headers, the body,
  //    param, query, etc
  @Get('/:id')
  async getMessage(@Param('id') id: string): Promise<string> {
    console.log('ID passed: ', id);
    const message = await this.messagesService.findOne(id);
    if (!message) {
        throw new NotFoundException(`Message with ID ${id} WAS NOT found in the storage tier`);
    }
    return message;
  }
}
