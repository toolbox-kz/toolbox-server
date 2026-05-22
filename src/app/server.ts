import express from "express";
import cors from "cors";
import "dotenv/config";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { JsonWebTokenError } from "jsonwebtoken";

import authRoutes from "../auth/auth.routes";
import toolRoutes from "../admin-tool/tool.routes";

const app = express();
const port = Number(process.env.PORT ?? 8000);
const host = process.env.HOST ?? "0.0.0.0";
const corsOrigin = process.env.CORS_ORIGIN;

app.use(cors({ origin: corsOrigin === "*" ? true : corsOrigin }));
app.use(express.json());
app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});
app.use("/auth", authRoutes);
app.use("/tools", toolRoutes);

app.use(
  (
    error: unknown,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    if (error instanceof PrismaClientKnownRequestError) {
      return res.status(400).json({ message: error.message });
    }

    if (error instanceof JsonWebTokenError) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
);

app.listen(port, host, () => {
  console.log(`server running on http://${host}:${port}`);
});
