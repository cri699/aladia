import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import * as bcrypt from 'bcrypt';
import { UserRepository } from './user.repository';
import {
  RegisterUserDto,
  LoginUserDto,
  IUserWithoutPassword,
  ILoginResult,
} from '@app/common';

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async register(
    registerUserDto: RegisterUserDto,
  ): Promise<IUserWithoutPassword> {
    const exists = await this.userRepository.exists(registerUserDto.email);
    if (exists) {
      throw new RpcException({
        statusCode: 409,
        message: 'User with this email already exists',
      });
    }

    const user = await this.userRepository.create(registerUserDto);
    return this.userRepository.toUserWithoutPassword(user);
  }

  async login(loginUserDto: LoginUserDto): Promise<ILoginResult> {
    const user = await this.userRepository.findByEmail(loginUserDto.email);
    if (!user) {
      return { user: null, isValid: false };
    }

    const isPasswordValid = await bcrypt.compare(
      loginUserDto.password,
      user.password,
    );
    if (!isPasswordValid) {
      return { user: null, isValid: false };
    }

    return {
      user: this.userRepository.toUserWithoutPassword(user),
      isValid: true,
    };
  }

  async findAll(): Promise<IUserWithoutPassword[]> {
    const users = await this.userRepository.findAll();
    return users.map((user) => this.userRepository.toUserWithoutPassword(user));
  }

  async findById(id: string): Promise<IUserWithoutPassword | null> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      return null;
    }
    return this.userRepository.toUserWithoutPassword(user);
  }

  async validateUser(userId: string): Promise<IUserWithoutPassword | null> {
    return this.findById(userId);
  }
}
