export interface Repository {
    findOne(id: string): Promise<string>;
    findAll(): Promise<string[]>;
    create(content: string): Promise<Message | null>;
}

export type Message = {
    id: number;
    content: string;
};