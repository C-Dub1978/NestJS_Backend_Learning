import { readFile, writeFile } from 'fs/promises';
import { Message, Repository } from './types/types.js';
import { Injectable } from '@nestjs/common';
import { join } from 'path';

const MESSAGES_PATH = join(process.cwd(), 'messages.json');

@Injectable()
export class MessagesRepository implements Repository {
    async findOne(id: string):Promise<string> {
        const data = await readFile(MESSAGES_PATH, 'utf8');
        const messages = JSON.parse(data);
        return messages[id]?.content || null;
    }

    async findAll(): Promise<string[]> {
        const data = await readFile(MESSAGES_PATH, 'utf8');
        const messages = JSON.parse(data);
        return Object.values(messages).map((msg: any) => msg.content);
    }

    async create(content: string): Promise<Message> {
        const data = await readFile(MESSAGES_PATH, 'utf8');
        const messages = JSON.parse(data);
        const id = Math.floor(Math.random() * 999);
        messages[id] = { id, content };
        await writeFile(MESSAGES_PATH, JSON.stringify(messages, null, 2));
        console.log('Message created with ID: ', id);
        return { id, content } as Message;
    }   
}