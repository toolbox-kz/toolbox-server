DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'Role') THEN
    CREATE TYPE "Role" AS ENUM ('USER', 'ADMIN', 'SUPERUSER');
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_enum
    WHERE enumtypid = '"Role"'::regtype AND enumlabel = 'SUPERUSER'
  ) THEN
    ALTER TYPE "Role" ADD VALUE 'SUPERUSER';
  END IF;
END $$;

ALTER TABLE "User"
ADD COLUMN IF NOT EXISTS "role" "Role" NOT NULL DEFAULT 'USER';
