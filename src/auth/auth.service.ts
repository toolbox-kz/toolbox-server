import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { Role } from "@prisma/client";

import { prisma } from "../shared/prisma";
import { AuthCredentials, JwtPayload, SafeUser } from "./auth.types";

const SALT_ROUNDS = 10;
const DEFAULT_JWT_EXPIRES_IN = "7d";

const normalizePhone = (phone: string) => phone.replace(/[^\d+]/g, "");

const validateCredentials = ({ phone, password }: AuthCredentials) => {
  const normalizedPhone = normalizePhone(phone);

  if (!/^\+?[1-9]\d{7,14}$/.test(normalizedPhone)) {
    return { error: "phone must be a valid international phone number" };
  }

  if (password.length < 8 || password.length > 72) {
    return { error: "password must be between 8 and 72 characters" };
  }

  return { phone: normalizedPhone };
};

const getJwtSecret = () => process.env.JWT_SECRET ?? "toolbox-dev-secret";

const getJwtExpiresIn = (): jwt.SignOptions["expiresIn"] => {
  const value = process.env.JWT_EXPIRES_IN ?? DEFAULT_JWT_EXPIRES_IN;

  return /^\d+$/.test(value) ? Number(value) : (value as jwt.SignOptions["expiresIn"]);
};

const toSafeUser = (user: { id: number; phone: string; role: Role }): SafeUser => ({
  id: user.id,
  phone: user.phone,
  role: user.role,
});

const signToken = (user: SafeUser) => {
  const payload: JwtPayload = {
    userId: user.id,
    phone: user.phone,
    role: user.role,
  };
  const options: jwt.SignOptions = {
    expiresIn: getJwtExpiresIn(),
  };

  return jwt.sign(payload, getJwtSecret(), options);
};

export const authService = {
  async register(credentials: AuthCredentials) {
    const validated = validateCredentials(credentials);

    if ("error" in validated) {
      return { status: 400 as const, body: { message: validated.error } };
    }

    const existingUser = await prisma.user.findUnique({
      where: { phone: validated.phone },
    });

    if (existingUser) {
      return {
        status: 409 as const,
        body: { message: "User with this phone already exists" },
      };
    }

    const passwordHash = await bcrypt.hash(credentials.password, SALT_ROUNDS);
    const user = await prisma.user.create({
      data: {
        phone: validated.phone,
        passwordHash,
        role: Role.USER,
      },
    });
    const safeUser = toSafeUser(user);

    return {
      status: 201 as const,
      body: {
        token: signToken(safeUser),
        user: safeUser,
      },
    };
  },

  async login(credentials: AuthCredentials) {
    const validated = validateCredentials(credentials);

    if ("error" in validated) {
      return { status: 400 as const, body: { message: validated.error } };
    }

    const user = await prisma.user.findUnique({
      where: { phone: validated.phone },
    });

    if (
      !user ||
      !user.passwordHash ||
      !(await bcrypt.compare(credentials.password, user.passwordHash))
    ) {
      return {
        status: 401 as const,
        body: { message: "Invalid phone or password" },
      };
    }

    const safeUser = toSafeUser(user);

    return {
      status: 200 as const,
      body: {
        token: signToken(safeUser),
        user: safeUser,
      },
    };
  },

  async me(userId: number) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return { status: 401 as const, body: { message: "User not found" } };
    }

    return {
      status: 200 as const,
      body: toSafeUser(user),
    };
  },
};
