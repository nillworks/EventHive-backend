export interface IUserPayload {
  name: string;
  email: string;
  password: string;
  role: string;
}

export interface loginUserPayload {
  email: string;
  password: string;
}
