import { PrismaClient, UserRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();
const roundsOfHashing = 10;

async function seedAdmin() {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    throw new Error('ADMIN_EMAIL OR ADMIN_PASSWORD NOT FOUND');
  }

  const hashedPassword = await bcrypt.hash(adminPassword, roundsOfHashing);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      name: 'Admin',
      password: hashedPassword,
      age: 30,
      role: UserRole.ADMIN,
    },
  });
  console.log('Admin user has been created or already exists.');
}

// Wrapper function to handle execution and cleanup
async function main() {
  try {
    await seedAdmin();
    await prisma.$disconnect();
  } catch (error) {
    console.error('An error occurred during the seeding process:', error);
    await prisma.$disconnect();
    process.exit(1);
  }
}

// Execute the main function
main();
