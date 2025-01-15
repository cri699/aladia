import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { UserService } from './user.service';
import {
  TCP_PATTERNS,
  RegisterUserDto,
  LoginUserDto,
  IUserWithoutPassword,
  ILoginResult,
} from '@app/common';

@Controller()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @MessagePattern(TCP_PATTERNS.USER_REGISTER)
  async register(
    @Payload() registerUserDto: RegisterUserDto,
  ): Promise<IUserWithoutPassword> {
    return this.userService.register(registerUserDto);
  }

  @MessagePattern(TCP_PATTERNS.USER_LOGIN)
  async login(@Payload() loginUserDto: LoginUserDto): Promise<ILoginResult> {
    return this.userService.login(loginUserDto);
  }

  @MessagePattern(TCP_PATTERNS.USER_GET_ALL)
  async findAll(): Promise<IUserWithoutPassword[]> {
    return this.userService.findAll();
  }

  @MessagePattern(TCP_PATTERNS.USER_VALIDATE)
  async validateUser(
    @Payload() data: { userId: string },
  ): Promise<IUserWithoutPassword | null> {
    return this.userService.validateUser(data.userId);
  }

  @MessagePattern(TCP_PATTERNS.USER_GET_BY_ID)
  async findById(
    @Payload() data: { userId: string },
  ): Promise<IUserWithoutPassword | null> {
    return this.userService.findById(data.userId);
  }
}
