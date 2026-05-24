import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { Role } from "@prisma/client";

import { prisma } from "../shared/prisma";
import { AuthCredentials, JwtPayload, SafeUser, UpdateProfilePayload } from "./auth.types";

const SALT_ROUNDS = 10;
const DEFAULT_JWT_EXPIRES_IN = "7d";
const DEMO_SMS_CODE = "1234";

const normalizePhone = (phone: string) => {
  const digits = phone.replace(/\D/g, "");

  if (digits.length === 10) {
    return `7${digits}`;
  }

  if (digits.startsWith("8")) {
    return `7${digits.slice(1)}`;
  }

  return digits;
};

const validateCredentials = ({ phone, password }: AuthCredentials) => {
  const normalizedPhone = normalizePhone(phone);

  if (!/^7[1-9]\d{9}$/.test(normalizedPhone)) {
    return { error: "phone must be in +7 700 043 43 43 format" };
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

const normalizeName = (value?: string) => value?.trim().replace(/\s+/g, " ") ?? "";

const validateProfilePayload = (payload: UpdateProfilePayload) => {
  const fullName = normalizeName(payload.fullName);
  const password = payload.password?.trim();
  const photoUrl = payload.photoUrl?.trim() || null;

  if (!fullName || fullName.length < 2 || fullName.length > 80) {
    return { error: "fullName must be between 2 and 80 characters" };
  }

  if (password && (password.length < 8 || password.length > 72)) {
    return { error: "password must be between 8 and 72 characters" };
  }

  return { fullName, photoUrl, password };
};

const toSafeUser = (user: {
  id: number;
  phone: string;
  fullName: string;
  photoUrl: string | null;
  balance: number;
  isVerified: boolean;
  role: Role;
}): SafeUser => ({
  id: user.id,
  phone: user.phone,
  fullName: user.fullName,
  photoUrl: user.photoUrl,
  balance: user.balance,
  isVerified: user.isVerified,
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
    const fullName = normalizeName(credentials.fullName);

    if ("error" in validated) {
      return { status: 400 as const, body: { message: validated.error } };
    }

    if (!fullName || fullName.length < 2 || fullName.length > 80) {
      return {
        status: 400 as const,
        body: { message: "fullName must be between 2 and 80 characters" },
      };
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
        fullName,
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

  async resetPassword(credentials: AuthCredentials) {
    const validated = validateCredentials(credentials);

    if ("error" in validated) {
      return { status: 400 as const, body: { message: validated.error } };
    }

    if (credentials.code !== DEMO_SMS_CODE) {
      return {
        status: 400 as const,
        body: { message: "Invalid SMS code" },
      };
    }

    const user = await prisma.user.findUnique({
      where: { phone: validated.phone },
    });

    if (!user) {
      return {
        status: 404 as const,
        body: { message: "User not found" },
      };
    }

    const passwordHash = await bcrypt.hash(credentials.password, SALT_ROUNDS);
    const updatedUser = await prisma.user.update({
      where: { phone: validated.phone },
      data: { passwordHash },
    });
    const safeUser = toSafeUser(updatedUser);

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

  async updateProfile(userId: number, payload: UpdateProfilePayload) {
    const validated = validateProfilePayload(payload);

    if ("error" in validated) {
      return { status: 400 as const, body: { message: validated.error } };
    }

    const data: {
      fullName: string;
      photoUrl: string | null;
      passwordHash?: string;
    } = {
      fullName: validated.fullName,
      photoUrl: validated.photoUrl,
    };

    if (validated.password) {
      data.passwordHash = await bcrypt.hash(validated.password, SALT_ROUNDS);
    }

    const user = await prisma.user.update({
      where: { id: userId },
      data,
    });

    return {
      status: 200 as const,
      body: toSafeUser(user),
    };
  },
};
