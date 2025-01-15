import { Injectable, OnModuleDestroy } from '@nestjs/common';
import {
  ClientProxy,
  ClientProxyFactory,
  Transport,
} from '@nestjs/microservices';
import { firstValueFrom, timeout, catchError } from 'rxjs';
import { throwError } from 'rxjs';

@Injectable()
export class NetworkingService implements OnModuleDestroy {
  private client: ClientProxy;
  private readonly DEFAULT_TIMEOUT = 5000;

  constructor(host: string, port: number) {
    this.client = ClientProxyFactory.create({
      transport: Transport.TCP,
      options: {
        host,
        port,
      },
    });
  }

  async onModuleDestroy() {
    await this.client.close();
  }

  async send<TResult, TInput>(
    pattern: string,
    data: TInput,
    timeoutMs: number = this.DEFAULT_TIMEOUT,
  ): Promise<TResult> {
    return firstValueFrom(
      this.client.send<TResult, TInput>(pattern, data).pipe(
        timeout(timeoutMs),
        catchError((error) => {
          if (error.name === 'TimeoutError') {
            return throwError(
              () => new Error(`Request to ${pattern} timed out`),
            );
          }
          return throwError(() => error);
        }),
      ),
    );
  }

  async connect(): Promise<void> {
    await this.client.connect();
  }

  getClient(): ClientProxy {
    return this.client;
  }
}
