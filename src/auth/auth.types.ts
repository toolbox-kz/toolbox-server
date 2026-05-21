export type AuthCredentials = {
  phone: string;
  password: string;
};

export type JwtPayload = {
  userId: number;
  phone: string;
};

export type SafeUser = {
  id: number;
  phone: string;
};
