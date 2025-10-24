import { PrismaClient, Role } from '@prisma/client';
import argon2 from 'argon2';

const prisma = new PrismaClient();

async function main() {
  await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: {},
    create: {}
  });

  const adminEmail = process.env.ADMIN_EMAIL || 'codexdigitalsoftwareco@gmail.com';
  const adminExists = await prisma.user.findUnique({ where: { email: adminEmail } });
  if (!adminExists) {
    const passwordHash = await argon2.hash('ChangeMe123!');
    await prisma.user.create({
      data: {
        email: adminEmail,
        name: 'Admin',
        passwordHash,
        role: 'ADMIN' as Role
      }
    });
  }

  // Dummy comments
  await prisma.comment.createMany({
    data: [
      { authorName: 'Ahmed Ali', authorEmail: 'ahmed.ali@example.com', country: 'Saudi Arabia', language: 'ar', body: 'خدمة ممتازة ودعم سريع.', rating: 5, isDummy: true, isApproved: true },
      { authorName: 'John Smith', authorEmail: 'john.smith@example.com', country: 'United States', language: 'en', body: 'Great team and timely delivery.', rating: 5, isDummy: true, isApproved: true },
      { authorName: 'Mariam Hassan', authorEmail: 'm.hassan@example.com', country: 'Egypt', language: 'ar', body: 'تجربة رائعة وجودة عالية.', rating: 4, isDummy: true, isApproved: true }
    ],
    skipDuplicates: true
  });

  // Dummy projects
  await prisma.project.createMany({
    data: [
      { title: 'Fintech Mobile App', description: 'Payments & wallets', clientType: 'Startup', rating: 5 },
      { title: 'eCommerce Website', description: 'Online store for fashion brand', clientType: 'SMB', rating: 5 },
      { title: 'SEO Campaign', description: 'Global SEO for SaaS', clientType: 'Enterprise', rating: 4 }
    ],
    skipDuplicates: true
  });
}

main().finally(() => prisma.$disconnect());
