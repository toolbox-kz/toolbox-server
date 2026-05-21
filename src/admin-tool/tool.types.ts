import { Tool, ToolStatus } from "@prisma/client";

export type ToolEntity = Tool;

export type CreateToolDTO = {
  title: string;
  description?: string;
  price: number;
  deposit: number;
};

export type UpdateToolDTO = {
  title?: string;
  description?: string;
  price?: number;
  deposit?: number;
  status?: ToolStatus;
};