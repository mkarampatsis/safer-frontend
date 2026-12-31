export interface IRoles {
  role: string;
  description: string;
  active: boolean;
}

export interface IUser {
  email: string;
  firstname: string;
  lastname: string;
  roles: IRoles[];
}

export interface IRegisterUser {
  email: string;
  firstname: string;
  lastname: string;
  password: string;
}


export interface ISignUser {
  accessToken: string
  user: IUser
  message: string
}