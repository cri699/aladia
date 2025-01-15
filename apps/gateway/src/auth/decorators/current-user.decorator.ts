import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { IUserWithoutPassword } from '@app/common';

export const CurrentUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): IUserWithoutPassword => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);
