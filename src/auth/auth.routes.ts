import { Router } from "express";

import { authenticate } from "./auth.middleware";
import { login, me, register } from "./auth.controller";

const router = Router();

/**
 * @swagger
 * /auth/register:
 *   post:
 *     tags: [Auth]
 */
router.post("/register", register);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     tags: [Auth]
 */
router.post("/login", login);

/**
 * @swagger
 * /auth/me:
 *   get:
 *     tags: [Auth]
 */
router.get("/me", authenticate, me);

export default router;