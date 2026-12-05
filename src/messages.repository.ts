import { readFile, writeFile } from 'fs/promises';

export class MessagesRepository {
    async findOne(id: string):Promise<string> {
        const data = await readFile('messages.json', 'utf8');
        const messages = JSON.parse(data);
        return messages[id]?.content || `Message not found for   ID # ${id}`;
    }

    async findAll(): Promise<string[]> {
        const data = await readFile('messages.json', 'utf8');
        const messages = JSON.parse(data);
        return Object.values(messages).map((msg: any) => msg.content);
    }

    async create(content: string): Promise<void> {
        const data = await readFile('messages.json', 'utf8');
        const messages = JSON.parse(data);
        const id = Math.floor(Math.random() * 999);
        messages[id] = { id, content };
        await writeFile('messages.json', JSON.stringify(messages, null, 2));
    }   
}