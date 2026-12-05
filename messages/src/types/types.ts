export interface Repository {
    findOne(id: string): Promise<string>;
    findAll(): Promise<string[]>;
    create(content: string): Promise<{ content: string, id: number}>;
}

export type Message = {
    id: number;
    content: string;
};