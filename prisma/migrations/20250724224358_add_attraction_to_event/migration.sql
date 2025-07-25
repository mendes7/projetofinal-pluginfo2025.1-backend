/*
  Warnings:

  - Added the required column `attraction` to the `Event` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Event" ADD COLUMN     "attraction" TEXT NOT NULL;
