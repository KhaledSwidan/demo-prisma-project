import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.profile.deleteMany();
  await prisma.user.deleteMany();
  //   await prisma.user.delete({
  //     where: { email_phone: { email: 'k@k.com', phone: '8008' } },
  //   });
  await prisma.user.create({
    data: {
      name: 'Khaled',
      email: 'k@k.com',
      phone: '7007',
      role: 'ADMIN',
    },
  });
  await prisma.user.update({
    where: {
      email_phone: {
        email: 'k@k.com',
        phone: '7007',
      },
    },
    data: {
      phone: '8008',
      profile: {
        create: {
          emailUpdates: true,
          bio: 'Artist',
        },
      },
    },
    include: { profile: true },
  });
  const user = await prisma.profile.findFirst();
  await prisma.user.findMany({
    select: {
      name: true,
      email: true,
      favoritePosts: true,

      profile: {
        select: {
          bio: true,
        },
      },
    },
  });
  //   const users = await prisma.user.findMany();
  console.log(user);
}

main()
  .catch((err) => console.error(err.message))
  .finally(async () => {
    prisma.$disconnect();
  });
