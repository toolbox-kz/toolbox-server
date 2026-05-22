import type { Role } from "@prisma/client";

export type AuthCredentials = {
  phone: string;
  password: string;
};

export type JwtPayload = {
  userId: number;
  phone: string;
  role: Role;
};

export type SafeUser = {
  id: number;
  phone: string;
  role: Role;
};
