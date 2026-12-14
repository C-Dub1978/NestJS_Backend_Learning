import { ConflictException, Injectable } from '@nestjs/common';
import { QueryFailedError, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './user.entity.js';
import { CreateUserDto } from './dto/create-user.dto.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,
  ) {}

  async create(email: string, password: string) {
    // We already know that by the time this code is executred, there IS an email and password argument, because
    //   of the ValidationPipe we use on the DTO. So rather than checking for null (well never find it here) on either
    //   argument, this is where we check to see if a user already exists with the same email. If the user already exists,
    //   we throw an appropriate exception! (ConflictException or something along that line - 409);
    const existingUser = await this.userRepo.findOneBy({ email });
    if (!!existingUser) throw new ConflictException('Email already registered');

    const stagedUser = await this.userRepo.create({ email, password });
    // Now, here is where a try/catch is appropriate since we want to either  finish successfully, or throw an exception on a
    //   failure.
    try {
        return await this.userRepo.save(stagedUser);
    } catch (err) {
        console.error('UsersService :: create() :: error in creating/saving user acount for email: ' + email + ' Error :: ', err);
        if (isUniqueViolation(err)) throw new ConflictException('email in use');
    }
  }

  async findOne(id: number): Promise<CreateUserDto | null> {
    // Do stufz
    if (!id) return null;
    return null;
  }

  async find() {}
}

// Different databases report a unique violation differently
function isUniqueViolation(err: unknown): boolean {
  if (!(err instanceof QueryFailedError)) return false;
  const code = (err.driverError as { code?: string })?.code;
  return code === '23505'               // Postgres
      || code === 'SQLITE_CONSTRAINT';  // SQLite (what the course uses now)
}
