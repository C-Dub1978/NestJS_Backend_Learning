import { Injectable } from '@nestjs/common';
import { MessagesRepository } from './messages.repository.js';

@Injectable()
export class MessagesService {
    constructor(private messagesRepository: MessagesRepository) {}

    findOne(id: string): Promise<string> {
        return this.messagesRepository.findOne(id);
    }

    findAll(): Promise<string[]> {
        return this.messagesRepository.findAll();
    }  

    create(content: string): Promise<void>    {
        return this.messagesRepository.create(content);
    }
}
