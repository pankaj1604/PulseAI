import Link from "next/link";
import { db } from "@/lib/db";
import { getServerSession } from "@/lib/auth";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { OverviewCharts } from "@/components/dashboard/OverviewCharts";

export default async function DashboardPage() {
  const session = await getServerSession();
  const items = session
    ? await db.feedbackItem.findMany({
        where: { userId: session.id },
        orderBy: { createdAt: "desc" },
      })
    : [];

  const total = items.length;
  const openCount = items.filter((i) => i.status === "OPEN").length;
  const resolvedCount = items.filter((i) => i.status === "RESOLVED").length;
  const positiveCount = items.filter((i) => i.sentiment === "POSITIVE").length;
  const positiveRate = total > 0 ? Math.round((positiveCount / total) * 100) : 0;

  const sentimentData = [
    { name: "Positive", count: positiveCount },
    { name: "Neutral", count: items.filter((i) => i.sentiment === "NEUTRAL").length },
    { name: "Negative", count: items.filter((i) => i.sentiment === "NEGATIVE").length },
  ];

  const categoryMap = new Map<string, number>();
  for (const item of items) {
    categoryMap.set(item.category, (categoryMap.get(item.category) ?? 0) + 1);
  }
  const categoryData = Array.from(categoryMap.entries()).map(([name, count]) => ({
    name,
    count,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Dashboard Overview
          </h1>
          <p className="text-sm text-slate-600">
            Real-time snapshot of customer feedback, sentiment, and resolution velocity.
          </p>
        </div>
        <Link
          href="/ai-assistant"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Ask AI Assistant
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Total Feedback" value={total} subtitle="All recorded entries" />
        <KpiCard
          title="Open Tickets"
          value={openCount}
          subtitle="Awaiting triage"
          trend={openCount > 2 ? "down" : "neutral"}
        />
        <KpiCard
          title="Resolved"
          value={resolvedCount}
          subtitle="Completed items"
          trend="up"
        />
        <KpiCard
          title="Positive Sentiment"
          value={`${positiveRate}%`}
          subtitle="Customer satisfaction share"
          trend={positiveRate >= 50 ? "up" : "down"}
        />
      </div>

      <OverviewCharts sentimentData={sentimentData} categoryData={categoryData} />
    </div>
  );
}
