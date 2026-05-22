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
 *     responses:
 *       200:
 *         description: Tools list
 */
router.get("/", getTools);

/**
 * @swagger
 * /tools/{id}:
 *   get:
 *     tags: [Tools]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: number
 *     responses:
 *       200:
 *         description: Tool by id
 */
router.get("/:id", getTool);

/**
 * @swagger
 * /tools:
 *   post:
 *     tags: [Tools]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               rentPrice:
 *                 type: number
 *               image:
 *                 type: string
 *               isRented:
 *                 type: boolean
 *               condition:
 *                 type: string
 *                 enum: [GOOD, DAMAGED]
 *     responses:
 *       201:
 *         description: Tool created
 */
router.post("/", createTool);

/**
 * @swagger
 * /tools/{id}:
 *   put:
 *     tags: [Tools]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: number
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               rentPrice:
 *                 type: number
 *               image:
 *                 type: string
 *               isRented:
 *                 type: boolean
 *               condition:
 *                 type: string
 *                 enum: [GOOD, DAMAGED]
 *               status:
 *                 type: string
 *                 enum: [AVAILABLE, RENTED, BROKEN]
 *     responses:
 *       200:
 *         description: Tool updated
 */
router.put("/:id", updateTool);

/**
 * @swagger
 * /tools/{id}:
 *   delete:
 *     tags: [Tools]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: number
 *     responses:
 *       200:
 *         description: Tool deleted
 */
router.delete("/:id", deleteTool);

export default router;