/**
 * packages/db/src/seed.ts
 *
 * Initial seed data:
 * 1. Admin user account (email/password login handled separately — this sets DB state)
 * 2. 5 approved sample English questions for development and testing
 *
 * Run: pnpm db:seed
 *
 * RULE: All seed questions have isApproved: true because they are manually
 * curated reference data. Never set isApproved: true programmatically
 * in application code — only admins may approve questions.
 */

import { PrismaClient } from '../generated/client/index.js';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log('Seeding database...');

  // -------------------------------------------------------------------------
  // Admin user
  // -------------------------------------------------------------------------
  const admin = await prisma.user.upsert({
    where: { email: 'admin@battlelearn.io' },
    update: {},
    create: {
      email: 'admin@battlelearn.io',
      nickname: 'admin',
      tier: 'master',
      totalBattlePoints: 0,
    },
  });
  console.log(`Admin user: ${admin.id} (${admin.email ?? 'no email'})`);

  // -------------------------------------------------------------------------
  // Sample English questions (isApproved: true — manually curated seed data)
  // RULE: Application code must never auto-approve questions.
  // -------------------------------------------------------------------------
  const questions = [
    {
      type: 'multiple_choice' as const,
      content: 'What is the past tense of the verb "go"?',
      options: JSON.stringify(['goed', 'went', 'gone', 'going']),
      correctAnswer: 'went',
      difficulty: 1,
      category: 'english-grammar',
      tags: ['verb', 'past-tense', 'irregular'],
      isApproved: true,
    },
    {
      type: 'multiple_choice' as const,
      content: 'Choose the correct sentence.',
      options: JSON.stringify([
        'She don\'t like coffee.',
        'She doesn\'t likes coffee.',
        'She doesn\'t like coffee.',
        'She not like coffee.',
      ]),
      correctAnswer: 'She doesn\'t like coffee.',
      difficulty: 2,
      category: 'english-grammar',
      tags: ['negation', 'third-person', 'present-simple'],
      isApproved: true,
    },
    {
      type: 'short_answer' as const,
      content:
        'Fill in the blank: "If I ___ (be) rich, I would travel the world." (Use the correct subjunctive form)',
      options: null,
      correctAnswer: 'were',
      difficulty: 3,
      category: 'english-grammar',
      tags: ['subjunctive', 'conditional', 'intermediate'],
      isApproved: true,
    },
    {
      type: 'multiple_choice' as const,
      content: 'What does the word "ubiquitous" mean?',
      options: JSON.stringify([
        'Rare and hard to find',
        'Present everywhere at the same time',
        'Extremely fast',
        'Of great importance',
      ]),
      correctAnswer: 'Present everywhere at the same time',
      difficulty: 4,
      category: 'english-vocabulary',
      tags: ['vocabulary', 'advanced', 'adjective'],
      isApproved: true,
    },
    {
      type: 'true_false' as const,
      content:
        '"Affect" and "effect" are always interchangeable in English sentences.',
      options: null,
      correctAnswer: 'false',
      difficulty: 2,
      category: 'english-vocabulary',
      tags: ['vocabulary', 'commonly-confused', 'affect-effect'],
      isApproved: true,
    },
  ];

  for (const q of questions) {
    await prisma.question.create({ data: q });
  }

  console.log(`Created ${questions.length} sample questions.`);
  console.log('Seed complete.');
}

main()
  .catch((err: unknown) => {
    console.error('Seed failed:', err);
    process.exit(1);
  })
  .finally(() => {
    void prisma.$disconnect();
  });
