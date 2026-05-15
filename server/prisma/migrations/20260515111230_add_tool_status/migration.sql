/*
  Warnings:

  - You are about to drop the column `userId` on the `Tool` table. All the data in the column will be lost.
  - Added the required column `deposit` to the `Tool` table without a default value. This is not possible if the table is not empty.
  - Added the required column `price` to the `Tool` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "ToolStatus" AS ENUM ('AVAILABLE', 'RENTED', 'BROKEN');

-- DropForeignKey
ALTER TABLE "Tool" DROP CONSTRAINT "Tool_userId_fkey";

-- AlterTable
ALTER TABLE "Tool" DROP COLUMN "userId",
ADD COLUMN     "deposit" INTEGER NOT NULL,
ADD COLUMN     "price" INTEGER NOT NULL,
ADD COLUMN     "status" "ToolStatus" NOT NULL DEFAULT 'AVAILABLE';
