import { Router } from "express";
import {
  getTools,
  getTool,
  createTool,
  updateTool,
  deleteTool,
} from "./tool.controller";

const router = Router();

/**
 * @swagger
 * /tools:
 *   get:
 *     tags: [Tools]
 */
router.get("/", getTools);

/**
 * @swagger
 * /tools/{id}:
 *   get:
 *     tags: [Tools]
 */
router.get("/:id", getTool);

/**
 * @swagger
 * /tools:
 *   post:
 *     tags: [Tools]
 */
router.post("/", createTool);

/**
 * @swagger
 * /tools/{id}:
 *   put:
 *     tags: [Tools]
 */
router.put("/:id", updateTool);

/**
 * @swagger
 * /tools/{id}:
 *   delete:
 *     tags: [Tools]
 */
router.delete("/:id", deleteTool);

export default router;