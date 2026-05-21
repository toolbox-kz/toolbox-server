import { prisma } from "../shared/prisma";
import { CreateToolDTO, UpdateToolDTO } from "./tool.types";

export const toolService = {
  getAll() {
    return prisma.tool.findMany({
      orderBy: { createdAt: "desc" },
    });
  },

  getById(id: number) {
    return prisma.tool.findUnique({
      where: { id },
    });
  },

  create(dto: CreateToolDTO) {
    return prisma.tool.create({
      data: {
        ...dto,
        status: "AVAILABLE",
      },
    });
  },

  update(id: number, dto: UpdateToolDTO) {
    return prisma.tool.update({
      where: { id },
      data: dto,
    });
  },

  delete(id: number) {
    return prisma.tool.delete({
      where: { id },
    });
  },
};