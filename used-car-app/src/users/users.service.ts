import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './user.entity.js'
import { CreateUserDto } from './dto/create-user.dto.js';

@Injectable()
export class UsersService {
    constructor(@InjectRepository(UserEntity) private readonly userRepo: Repository<UserEntity>) {}

    async create(body: CreateUserDto): Promise<CreateUserDto | null> { 
        // DO stuff
        return null;
    }

    async findOne(id: number): Promise<CreateUserDto | null> {
        // Do stufz
        if (!id) return null;
        return null;
    }

    async find() {}
}
