import { Request, Response } from "express";
import { toolService } from "./tool.service";
import { CreateToolDTO, UpdateToolDTO } from "./tool.types";

export const getTools = async (_req: Request, res: Response) => {
  const data = await toolService.getAll();
  res.json(data);
};

export const getTool = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const tool = await toolService.getById(id);

  if (!tool) {
    return res.status(404).json({ message: "Tool not found" });
  }

  res.json(tool);
};

export const createTool = async (
  req: Request<{}, {}, CreateToolDTO>,
  res: Response
) => {
  const tool = await toolService.create(req.body);
  res.status(201).json(tool);
};

export const updateTool = async (
  req: Request<{ id: string }, {}, UpdateToolDTO>,
  res: Response
) => {
  const id = Number(req.params.id);

  const exists = await toolService.getById(id);

  if (!exists) {
    return res.status(404).json({ message: "Tool not found" });
  }

  const updated = await toolService.update(id, req.body);
  res.json(updated);
};

export const deleteTool = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const exists = await toolService.getById(id);

  if (!exists) {
    return res.status(404).json({ message: "Tool not found" });
  }

  await toolService.delete(id);

  res.json({ message: "deleted" });
};