const { PrismaClient } = require('../generated/prisma');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('password', 10);
  console.log('Seeding DB...');
  const superAdmin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: { email: 'admin@example.com', password, role: 'SUPER_ADMIN' },
  });

  const seller = await prisma.user.upsert({
    where: { email: 'seller@example.com' },
    update: {},
    create: { email: 'seller@example.com', password, role: 'VENDEUR' },
  });

  const buyer = await prisma.user.upsert({
    where: { email: 'buyer@example.com' },
    update: {},
    create: { email: 'buyer@example.com', password, role: 'ACHETEUR' },
  });

  // Products
  const prod1 = await prisma.product.upsert({
    where: { id: 'prod-1' },
    update: {},
    create: { id: 'prod-1', name: 'T-shirt Demo', price: 19.99, stock: 100, sellerId: seller.id },
  });

  const prod2 = await prisma.product.upsert({
    where: { id: 'prod-2' },
    update: {},
    create: { id: 'prod-2', name: 'Casquette Demo', price: 9.99, stock: 200, sellerId: seller.id },
  });

  // Live sessions
  const session = await prisma.liveSession.upsert({
    where: { id: 'live-1' },
    update: {},
    create: { id: 'live-1', title: 'Lancement Produit', status: 'ACTIVE', sellerId: seller.id },
  });

  console.log({ superAdmin, seller, buyer, prod1: prod1.id, prod2: prod2.id, session: session.id });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
