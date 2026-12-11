import { useState } from "react";
import { MessageSquareText, Clock, Layers, ThumbsUp } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { KpiCard } from "@/components/shared/KpiCard";
import {
  ANALYTICS_DATA,
  FEEDBACK_SERIES,
  LATENCY_DIST,
  RETRIEVAL_METHOD_DIST,
} from "@/data/mock-data";
import { useWorkspace } from "@/context/workspace-context";

const METHOD_COLORS = ["#111C2D", "#16845B", "#64748B"];

export function AnalyticsPage() {
  const { knowledgeBases } = useWorkspace();
  const [period, setPeriod] = useState<"7d" | "30d" | "90d">("30d");
  const current = ANALYTICS_DATA[period];

  const kbUsage = knowledgeBases.slice(0, 6).map((kb, i) => ({
    name: kb.name.split(" ")[0],
    queries: [2480, 1940, 1520, 1180, 890, 632][i] ?? 420,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#182333]">RAG Analytics</h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Monitor retrieval performance and AI usage.
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-[#E5EAF0] bg-white p-1 self-start">
          {(["7d", "30d", "90d"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPeriod(p)}
              className={`rounded-md px-3 py-1 text-xs font-medium cursor-pointer ${
                period === p
                  ? "bg-[#111C2D] text-white"
                  : "text-[#64748B] hover:text-[#182333]"
              }`}
            >
              {p === "7d" ? "Last 7 Days" : p === "30d" ? "Last 30 Days" : "Last 90 Days"}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Total Queries"
          value={current.totalQueries}
          delta="+18.2%"
          comparison="vs previous window"
          icon={MessageSquareText}
        />
        <KpiCard
          label="Average Response Time"
          value={current.avgLatency}
          delta="-9.4%"
          comparison="faster than last period"
          icon={Clock}
        />
        <KpiCard
          label="Average Retrieved Chunks"
          value={current.avgChunks}
          delta="+0.6"
          comparison="chunks per response"
          icon={Layers}
        />
        <KpiCard
          label="User Satisfaction"
          value={current.satisfaction}
          delta="+2.1%"
          comparison="positive feedback ratio"
          icon={ThumbsUp}
        />
      </div>

      {/* Row 1: Query Volume + Retrieval Method Distribution */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Query Volume Over Time</CardTitle>
            <CardDescription>Total assistant &amp; search queries vs successful grounded answers</CardDescription>
          </CardHeader>
          <CardContent className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={current.volume}>
                <defs>
                  <linearGradient id="ragVol" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#111C2D" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#111C2D" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5EAF0" vertical={false} />
                <XAxis dataKey="date" stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #E5EAF0",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Area
                  type="monotone"
                  dataKey="queries"
                  name="Total Queries"
                  stroke="#111C2D"
                  strokeWidth={2}
                  fill="url(#ragVol)"
                />
                <Area
                  type="monotone"
                  dataKey="successful"
                  name="Grounded Responses"
                  stroke="#16845B"
                  strokeWidth={2}
                  fill="transparent"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Retrieval Method Distribution</CardTitle>
            <CardDescription>Share of queries by search strategy</CardDescription>
          </CardHeader>
          <CardContent className="h-[280px] flex flex-col justify-between">
            <div className="h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={RETRIEVAL_METHOD_DIST}
                    dataKey="count"
                    nameKey="method"
                    innerRadius={48}
                    outerRadius={76}
                    paddingAngle={3}
                  >
                    {RETRIEVAL_METHOD_DIST.map((_, i) => (
                      <Cell key={i} fill={METHOD_COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #E5EAF0",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-1.5">
              {RETRIEVAL_METHOD_DIST.map((item, i) => (
                <div key={item.method} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: METHOD_COLORS[i] }}
                    />
                    <span className="text-[#182333]">{item.method}</span>
                  </div>
                  <span className="font-semibold text-[#182333] tabular-nums">{item.share}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Row 2: Latency + KB Usage + Feedback */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Response Latency Distribution</CardTitle>
            <CardDescription>End-to-end retrieval + generation timing</CardDescription>
          </CardHeader>
          <CardContent className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={LATENCY_DIST}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5EAF0" vertical={false} />
                <XAxis dataKey="bucket" stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #E5EAF0",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="queries" name="Queries" fill="#111C2D" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Knowledge Base Usage</CardTitle>
            <CardDescription>Top queried enterprise repositories</CardDescription>
          </CardHeader>
          <CardContent className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={kbUsage} layout="vertical" margin={{ left: 10, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5EAF0" horizontal={false} />
                <XAxis type="number" stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis
                  type="category"
                  dataKey="name"
                  stroke="#182333"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  width={80}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #E5EAF0",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="queries" name="Queries" fill="#16845B" radius={[0, 4, 4, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Positive vs Negative Feedback</CardTitle>
            <CardDescription>Weekly employee rating trend</CardDescription>
          </CardHeader>
          <CardContent className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={FEEDBACK_SERIES}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5EAF0" vertical={false} />
                <XAxis dataKey="period" stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #E5EAF0",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Bar dataKey="positive" name="Positive" fill="#16845B" radius={[4, 4, 0, 0]} />
                <Bar dataKey="negative" name="Negative" fill="#DC5B5B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

