import { Request, Response } from "express";

import { AuthenticatedRequest } from "./auth.middleware";
import { authService } from "./auth.service";
import { AuthCredentials, UpdateProfilePayload } from "./auth.types";

export const register = async (
  req: Request<{}, {}, AuthCredentials>,
  res: Response
) => {
  const result = await authService.register(req.body);

  res.status(result.status).json(result.body);
};

export const login = async (
  req: Request<{}, {}, AuthCredentials>,
  res: Response
) => {
  const result = await authService.login(req.body);

  res.status(result.status).json(result.body);
};

export const resetPassword = async (
  req: Request<{}, {}, AuthCredentials>,
  res: Response
) => {
  const result = await authService.resetPassword(req.body);

  res.status(result.status).json(result.body);
};

export const me = async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;

  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const result = await authService.me(userId);

  res.status(result.status).json(result.body);
};

export const updateProfile = async (
  req: AuthenticatedRequest & Request<{}, {}, UpdateProfilePayload>,
  res: Response
) => {
  const userId = req.user?.userId;

  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const result = await authService.updateProfile(userId, req.body);

  res.status(result.status).json(result.body);
};
