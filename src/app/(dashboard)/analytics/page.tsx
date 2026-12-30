import { db } from "@/lib/db";
import { getServerSession } from "@/lib/auth";
import { OverviewCharts } from "@/components/dashboard/OverviewCharts";

export default async function AnalyticsPage() {
  const session = await getServerSession();
  const items = session
    ? await db.feedbackItem.findMany({ where: { userId: session.id } })
    : [];

  const sentimentData = [
    { name: "Positive", count: items.filter((i) => i.sentiment === "POSITIVE").length },
    { name: "Neutral", count: items.filter((i) => i.sentiment === "NEUTRAL").length },
    { name: "Negative", count: items.filter((i) => i.sentiment === "NEGATIVE").length },
  ];

  const priorityData = [
    { name: "Urgent", count: items.filter((i) => i.priority === "URGENT").length },
    { name: "High", count: items.filter((i) => i.priority === "HIGH").length },
    { name: "Medium", count: items.filter((i) => i.priority === "MEDIUM").length },
    { name: "Low", count: items.filter((i) => i.priority === "LOW").length },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Analytics
        </h1>
        <p className="text-sm text-slate-600">
          Deep dive into sentiment distribution and ticket priority volume.
        </p>
      </div>
      <OverviewCharts sentimentData={sentimentData} categoryData={priorityData} />
    </div>
  );
}
