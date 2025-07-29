/*
  Warnings:

  - You are about to alter the column `ticketPrice` on the `Event` table. The data in that column could be lost. The data in that column will be cast from `Integer` to `Decimal(6,2)`.

*/
-- AlterTable
ALTER TABLE "Event" ALTER COLUMN "ticketPrice" SET DATA TYPE DECIMAL(6,2);
