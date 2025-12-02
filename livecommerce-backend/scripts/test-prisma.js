const { PrismaClient } = require('@prisma/client');

async function run() {
  const p = new PrismaClient();
  try {
    await p.$connect();
    console.log('Prisma connected');
  } catch (e) {
    console.error('Error connecting Prisma:', e);
  } finally {
    await p.$disconnect();
  }
}

run();
