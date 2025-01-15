export interface IUser {
  _id: string;
  email: string;
  password: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IUserWithoutPassword {
  _id: string;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IAuthPayload {
  sub: string;
  email: string;
}

export interface ILoginResult {
  user: IUserWithoutPassword | null;
  isValid: boolean;
}
