import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("Password123!", 12);

  const user = await prisma.user.upsert({
    where: { email: "demo@pulseai.dev" },
    update: {},
    create: {
      name: "Alex Morgan",
      email: "demo@pulseai.dev",
      passwordHash,
      role: "ADMIN",
    },
  });

  const existingCount = await prisma.feedbackItem.count({
    where: { userId: user.id },
  });

  if (existingCount === 0) {
    const sampleItems = [
      {
        title: "Export dashboard charts to PDF",
        description:
          "Our executive team wants a one-click PDF export for weekly board meetings.",
        customerName: "Priya Sharma",
        category: "Feature Request",
        status: "OPEN",
        priority: "HIGH",
        sentiment: "POSITIVE",
      },
      {
        title: "Slow loading on mobile Safari",
        description:
          "The feedback table takes over 4 seconds to render on iOS Safari when filtering large lists.",
        customerName: "Daniel Brooks",
        category: "Performance",
        status: "IN_PROGRESS",
        priority: "URGENT",
        sentiment: "NEGATIVE",
      },
      {
        title: "Love the new AI summary button",
        description:
          "It cut our weekly ticket triage time in half. Would love Slack notifications next.",
        customerName: "Elena Rostova",
        category: "Praise",
        status: "RESOLVED",
        priority: "LOW",
        sentiment: "POSITIVE",
      },
      {
        title: "CSV import fails on UTF-8 symbols",
        description:
          "Uploading customer names with accents throws a 400 validation error during bulk import.",
        customerName: "Lucas Meyer",
        category: "Bug",
        status: "OPEN",
        priority: "HIGH",
        sentiment: "NEGATIVE",
      },
      {
        title: "Add role-based team permissions",
        description:
          "We need read-only viewer seats for stakeholders who only check weekly analytics.",
        customerName: "Sofia Chen",
        category: "Feature Request",
        status: "IN_PROGRESS",
        priority: "MEDIUM",
        sentiment: "NEUTRAL",
      },
      {
        title: "Dark mode contrast on badges",
        description:
          "Status badges are slightly hard to read on high-brightness displays.",
        customerName: "Marcus Vance",
        category: "UI/UX",
        status: "RESOLVED",
        priority: "LOW",
        sentiment: "NEUTRAL",
      },
    ];

    for (const item of sampleItems) {
      await prisma.feedbackItem.create({
        data: { ...item, userId: user.id },
      });
    }
  }

  console.log("Seed complete -> Demo Login: demo@pulseai.dev / Password123!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
