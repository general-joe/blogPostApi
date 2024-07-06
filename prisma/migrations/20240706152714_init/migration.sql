-- AlterTable
ALTER TABLE "post" ADD COLUMN     "attachementKey" TEXT,
ADD COLUMN     "attachementUrl" TEXT;

-- AlterTable
ALTER TABLE "user" ADD COLUMN     "photoKey" TEXT,
ADD COLUMN     "photoUrl" TEXT;
