-- Restore basic user roles for auth and admin route protection.
CREATE TYPE "Role" AS ENUM ('USER', 'ADMIN');

ALTER TABLE "User"
ADD COLUMN "role" "Role" NOT NULL DEFAULT 'USER';
