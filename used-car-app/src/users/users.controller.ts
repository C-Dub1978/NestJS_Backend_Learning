import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';

@Controller('auth')
export class UsersController {
    constructor(private usersService: UsersService) {}

    @Post('signup')
    async createUser(
        @Body() body: CreateUserDto
    ): Promise<CreateUserDto | null> {
        console.log('Body passed to POST for user signup: ', body);
        return this.usersService.create(body);
    }

    @Get(':id')
    async findUser(
        @Param('id') id: number
    ): Promise<CreateUserDto | null> {
        return this.usersService.findOne(id);
    }


    async findAllUsers(): Promise<any> {

    }
}