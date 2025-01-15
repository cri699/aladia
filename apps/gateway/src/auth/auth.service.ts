import {
  Injectable,
  Inject,
  UnauthorizedException,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, timeout, catchError } from 'rxjs';
import { throwError } from 'rxjs';
import {
  TCP_PATTERNS,
  RegisterUserDto,
  LoginUserDto,
  IUserWithoutPassword,
  ILoginResult,
  IAuthPayload,
  AuthResponseRto,
} from '@app/common';

@Injectable()
export class AuthService {
  constructor(
    @Inject('AUTH_SERVICE') private readonly authClient: ClientProxy,
    private readonly jwtService: JwtService,
  ) {}

  private sendToAuthService<T>(pattern: string, data: unknown): Promise<T> {
    return firstValueFrom(
      this.authClient.send<T>(pattern, data).pipe(
        timeout(5000),
        catchError((error) => {
          if (error?.error?.statusCode === 409) {
            return throwError(() => new ConflictException(error.error.message));
          }
          if (error.name === 'TimeoutError') {
            return throwError(
              () => new InternalServerErrorException('Service unavailable'),
            );
          }
          return throwError(() => error);
        }),
      ),
    );
  }

  async register(registerUserDto: RegisterUserDto): Promise<AuthResponseRto> {
    const user = await this.sendToAuthService<IUserWithoutPassword>(
      TCP_PATTERNS.USER_REGISTER,
      registerUserDto,
    );

    const accessToken = this.generateToken(user);
    return { accessToken, user };
  }

  async login(loginUserDto: LoginUserDto): Promise<AuthResponseRto> {
    const result = await this.sendToAuthService<ILoginResult>(
      TCP_PATTERNS.USER_LOGIN,
      loginUserDto,
    );

    if (!result.isValid || !result.user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const accessToken = this.generateToken(result.user);
    return { accessToken, user: result.user };
  }

  async findAllUsers(): Promise<IUserWithoutPassword[]> {
    return this.sendToAuthService<IUserWithoutPassword[]>(
      TCP_PATTERNS.USER_GET_ALL,
      {},
    );
  }

  async validateUser(userId: string): Promise<IUserWithoutPassword | null> {
    return this.sendToAuthService<IUserWithoutPassword | null>(
      TCP_PATTERNS.USER_VALIDATE,
      { userId },
    );
  }

  async getUserById(userId: string): Promise<IUserWithoutPassword | null> {
    return this.sendToAuthService<IUserWithoutPassword | null>(
      TCP_PATTERNS.USER_GET_BY_ID,
      { userId },
    );
  }

  private generateToken(user: IUserWithoutPassword): string {
    const payload: IAuthPayload = {
      sub: user._id,
      email: user.email,
    };
    return this.jwtService.sign(payload);
  }
}
