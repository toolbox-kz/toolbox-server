import { Tool, ToolCondition, ToolStatus } from "@prisma/client";

export type ToolEntity = Tool;

export type CreateToolDTO = {
  title: string;
  description?: string;
  rentPrice: number;
  image?: string;
  isRented?: boolean;
  condition?: ToolCondition;
  status?: ToolStatus;
};

export type UpdateToolDTO = {
  title?: string;
  description?: string;
  rentPrice?: number;
  image?: string;
  isRented?: boolean;
  condition?: ToolCondition;
  status?: ToolStatus;
};