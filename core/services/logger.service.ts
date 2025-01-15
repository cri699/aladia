import { Injectable, LoggerService as NestLoggerService } from '@nestjs/common';

@Injectable()
export class LoggerService implements NestLoggerService {
  private context?: string;

  setContext(context: string) {
    this.context = context;
  }

  log(message: string, context?: string) {
    const ctx = context || this.context || 'Application';
    console.log(`[${this.getTimestamp()}] [${ctx}] INFO: ${message}`);
  }

  error(message: string, trace?: string, context?: string) {
    const ctx = context || this.context || 'Application';
    console.error(`[${this.getTimestamp()}] [${ctx}] ERROR: ${message}`);
    if (trace) {
      console.error(`[${this.getTimestamp()}] [${ctx}] TRACE: ${trace}`);
    }
  }

  warn(message: string, context?: string) {
    const ctx = context || this.context || 'Application';
    console.warn(`[${this.getTimestamp()}] [${ctx}] WARN: ${message}`);
  }

  debug(message: string, context?: string) {
    const ctx = context || this.context || 'Application';
    console.debug(`[${this.getTimestamp()}] [${ctx}] DEBUG: ${message}`);
  }

  verbose(message: string, context?: string) {
    const ctx = context || this.context || 'Application';
    console.log(`[${this.getTimestamp()}] [${ctx}] VERBOSE: ${message}`);
  }

  private getTimestamp(): string {
    return new Date().toISOString();
  }
}
