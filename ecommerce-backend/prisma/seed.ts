import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const users = Array.from({ length: 100 }, (_, i) => ({
    email: `user${i + 1}@example.com`,
    password: "123456",
    username: `User${i + 1}`,
  }));

  for (const u of users) {
    await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: { email: u.email, password: await bcrypt.hash(u.password, 10), username: u.username },
    });
  }

  console.log("Tous les utilisateurs test ont été créés ou existent déjà.");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());


