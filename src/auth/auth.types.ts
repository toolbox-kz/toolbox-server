import type { Role } from "@prisma/client";

export type AuthCredentials = {
  phone: string;
  password: string;
  code?: string;
  fullName?: string;
};

export type UpdateProfilePayload = {
  fullName?: string;
  photoUrl?: string | null;
  password?: string;
};

export type JwtPayload = {
  userId: number;
  phone: string;
  role: Role;
};

export type SafeUser = {
  id: number;
  phone: string;
  fullName: string;
  photoUrl: string | null;
  balance: number;
  isVerified: boolean;
  role: Role;
};
