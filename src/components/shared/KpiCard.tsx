import { type LucideIcon, TrendingUp, TrendingDown } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  label: string;
  value: string;
  delta: string;
  comparison: string;
  trend?: "up" | "down";
  icon: LucideIcon;
}

export function KpiCard({
  label,
  value,
  delta,
  comparison,
  trend = "up",
  icon: Icon,
}: KpiCardProps) {
  const isPositive = trend === "up";
  return (
    <Card className="p-5 transition-colors hover:border-[#CBD5E1]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#64748B]">{label}</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-[#182333] tabular-nums">
            {value}
          </p>
        </div>
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5EAF0] bg-[#F5F7FA] text-[#111C2D]">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </div>
      </div>
      <div className="mt-3 flex items-center gap-1.5 text-xs">
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-medium tabular-nums",
            isPositive
              ? "bg-[#16845B]/10 text-[#16845B]"
              : "bg-[#DC5B5B]/10 text-[#B83B3B]",
          )}
        >
          {isPositive ? (
            <TrendingUp className="h-3 w-3" aria-hidden="true" />
          ) : (
            <TrendingDown className="h-3 w-3" aria-hidden="true" />
          )}
          {delta}
        </span>
        <span className="text-[#64748B] truncate">{comparison}</span>
      </div>
    </Card>
  );
}

