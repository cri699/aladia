import { ApiProperty } from '@nestjs/swagger';
import { UserRto } from './user.rto';

export class AuthResponseRto {
  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'JWT access token',
  })
  accessToken: string;

  @ApiProperty({
    type: UserRto,
    description: 'User information',
  })
  user: UserRto;
}
