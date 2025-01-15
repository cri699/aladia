export const TCP_PATTERNS = {
  USER_REGISTER: 'user.register',
  USER_LOGIN: 'user.login',
  USER_GET_ALL: 'user.getAll',
  USER_VALIDATE: 'user.validate',
  USER_GET_BY_ID: 'user.getById',
} as const;

export type TcpPattern = (typeof TCP_PATTERNS)[keyof typeof TCP_PATTERNS];
