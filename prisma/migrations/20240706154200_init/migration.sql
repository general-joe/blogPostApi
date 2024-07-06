/*
  Warnings:

  - You are about to drop the column `attachementKey` on the `post` table. All the data in the column will be lost.
  - You are about to drop the column `attachementUrl` on the `post` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "post" DROP COLUMN "attachementKey",
DROP COLUMN "attachementUrl",
ADD COLUMN     "attachmentKey" TEXT,
ADD COLUMN     "attachmentUrl" TEXT;
