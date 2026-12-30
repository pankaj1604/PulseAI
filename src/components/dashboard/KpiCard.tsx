import { cn } from "@/lib/utils";

interface KpiCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  trend?: "up" | "down" | "neutral";
}

export function KpiCard({
  title,
  value,
  subtitle,
  trend = "neutral",
}: KpiCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
        {title}
      </p>
      <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
        {value}
      </p>
      <p
        className={cn(
          "mt-1 text-xs font-medium",
          trend === "up" && "text-emerald-600",
          trend === "down" && "text-rose-600",
          trend === "neutral" && "text-slate-500"
        )}
      >
        {subtitle}
      </p>
    </div>
  );
}
