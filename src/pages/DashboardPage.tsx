import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FileText,
  Layers,
  Database,
  MessageSquareText,
  Plus,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  AlertTriangle,
  Clock,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { KpiCard } from "@/components/shared/KpiCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { DASHBOARD_QUERY_SERIES, INITIAL_DOCUMENTS, RECENT_AI_ACTIVITY } from "@/data/mock-data";
import { useWorkspace } from "@/context/workspace-context";
import { formatNumber } from "@/lib/utils";

const PROCESSING_BREAKDOWN = [
  { label: "Successfully Indexed", count: 1216, color: "#16845B", icon: CheckCircle2 },
  { label: "Processing", count: 18, color: "#2D6A4F", icon: Loader2 },
  { label: "Pending", count: 38, color: "#D69B35", icon: Clock },
  { label: "Failed", count: 12, color: "#DC5B5B", icon: AlertTriangle },
];

export function DashboardPage() {
  const {
    documents,
    knowledgeBases,
    extraQueryCount,
    setUploadModalOpen,
    openDocumentPreview,
    createNewConversation,
    sendMessage,
  } = useWorkspace();
  const navigate = useNavigate();
  const [range, setRange] = useState<"7d" | "30d" | "90d">("30d");

  const addedDocsCount = Math.max(0, documents.length - INITIAL_DOCUMENTS.length);
  const totalDocuments = 1284 + addedDocsCount;
  const addedChunks = documents
    .slice(0, addedDocsCount)
    .reduce((acc, d) => acc + d.chunkCount, 0);
  const totalChunks = 48592 + addedChunks;
  const totalKbs = knowledgeBases.length;
  const totalQueries = 8642 + extraQueryCount;

  const processingTotal = 1216 + 18 + 38 + 12 + addedDocsCount;
  const indexedCount = 1216 + addedDocsCount;

  const deptDistribution = (["HR", "Engineering", "Finance", "Operations", "Product"] as const).map(
    (dept) => {
      const count = knowledgeBases
        .filter((kb) => kb.department === dept)
        .reduce((sum, kb) => sum + kb.documentCount, 0);
      return { department: dept, documents: count };
    },
  );

  const handleAskActivityQuestion = (question: string) => {
    const id = createNewConversation("all", "Hybrid Search");
    sendMessage(id, question);
    navigate("/assistant");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#182333]">
            Good morning, Alex
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Here&apos;s what&apos;s happening across your knowledge workspace.
          </p>
        </div>
        <Button onClick={() => setUploadModalOpen(true)}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Upload Documents
        </Button>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Total Documents"
          value={formatNumber(totalDocuments)}
          delta="+6.8%"
          comparison="vs previous month"
          icon={FileText}
        />
        <KpiCard
          label="Indexed Chunks"
          value={formatNumber(totalChunks)}
          delta="+11.4%"
          comparison="vs previous month"
          icon={Layers}
        />
        <KpiCard
          label="Knowledge Bases"
          value={formatNumber(totalKbs)}
          delta="+2"
          comparison="vs previous month"
          icon={Database}
        />
        <KpiCard
          label="AI Queries This Month"
          value={formatNumber(totalQueries)}
          delta="+18.2%"
          comparison="vs previous month"
          icon={MessageSquareText}
        />
      </div>

      {/* Activity Chart & Processing Overview */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0">
            <div>
              <CardTitle>Knowledge Activity</CardTitle>
              <CardDescription>Daily AI queries and cited answers across workspaces</CardDescription>
            </div>
            <div className="inline-flex rounded-lg border border-[#E5EAF0] bg-[#F5F7FA] p-0.5">
              {(["7d", "30d", "90d"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRange(r)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    range === r
                      ? "bg-white text-[#182333] shadow-xs"
                      : "text-[#64748B] hover:text-[#182333]"
                  }`}
                >
                  {r === "7d" ? "7 days" : r === "30d" ? "30 days" : "90 days"}
                </button>
              ))}
            </div>
          </CardHeader>
          <CardContent className="h-[280px] pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DASHBOARD_QUERY_SERIES[range]}>
                <defs>
                  <linearGradient id="meridianQueryFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#111C2D" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#111C2D" stopOpacity={0.01} />
                  </linearGradient>
                  <linearGradient id="meridianCitedFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#16845B" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#16845B" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5EAF0" vertical={false} />
                <XAxis
                  dataKey="day"
                  stroke="#64748B"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#64748B"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #E5EAF0",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="queries"
                  name="Total Queries"
                  stroke="#111C2D"
                  strokeWidth={2}
                  fill="url(#meridianQueryFill)"
                />
                <Area
                  type="monotone"
                  dataKey="cited"
                  name="Evidence-Cited"
                  stroke="#16845B"
                  strokeWidth={2}
                  fill="url(#meridianCitedFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Document Processing Overview</CardTitle>
              <Link
                to="/documents"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#16845B] hover:underline"
              >
                Manage <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
            <CardDescription>
              {formatNumber(processingTotal)} total workspace assets tracked
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {/* Segmented Bar */}
            <div>
              <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#F5F7FA]">
                <div
                  style={{ width: `${(indexedCount / processingTotal) * 100}%` }}
                  className="bg-[#16845B]"
                  title={`Successfully Indexed: ${indexedCount}`}
                />
                <div
                  style={{ width: `${(18 / processingTotal) * 100}%` }}
                  className="bg-[#B7E4C7]"
                  title="Processing: 18"
                />
                <div
                  style={{ width: `${(38 / processingTotal) * 100}%` }}
                  className="bg-[#D69B35]"
                  title="Pending: 38"
                />
                <div
                  style={{ width: `${(12 / processingTotal) * 100}%` }}
                  className="bg-[#DC5B5B]"
                  title="Failed: 12"
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-[#64748B]">
                <span>Index health</span>
                <span className="font-semibold text-[#16845B] tabular-nums">
                  {((indexedCount / processingTotal) * 100).toFixed(1)}% ready
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              {PROCESSING_BREAKDOWN.map((item) => {
                const count = item.label === "Successfully Indexed" ? indexedCount : item.count;
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-between rounded-lg border border-[#E5EAF0] bg-[#F5F7FA]/60 px-3 py-2"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <Icon
                        className="h-3.5 w-3.5 text-[#64748B]"
                        aria-hidden="true"
                      />
                      <span className="text-xs font-medium text-[#182333]">{item.label}</span>
                    </div>
                    <span className="text-xs font-semibold text-[#182333] tabular-nums">
                      {formatNumber(count)}
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Documents & Recent AI Activity + KB Distribution */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Recent Documents Table */}
        <Card className="xl:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0">
            <div>
              <CardTitle>Recent Documents</CardTitle>
              <CardDescription>Latest files ingested across enterprise knowledge bases</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link to="/documents">View All</Link>
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <div
              tabIndex={0}
              role="region"
              aria-label="Recent Documents"
              className="table-scroll-region"
            >
              <table className="w-full text-left text-xs">
                <caption className="visually-hidden">
                  Recent enterprise documents and indexing statuses
                </caption>
                <thead className="border-y border-[#E5EAF0] bg-[#F5F7FA] text-[#64748B]">
                  <tr>
                    <th scope="col" className="px-5 py-2.5 font-medium">
                      Document Name
                    </th>
                    <th scope="col" className="px-4 py-2.5 font-medium">
                      Knowledge Base
                    </th>
                    <th scope="col" className="px-4 py-2.5 font-medium">
                      File Type
                    </th>
                    <th scope="col" className="px-4 py-2.5 font-medium">
                      Uploaded By
                    </th>
                    <th scope="col" className="px-4 py-2.5 font-medium">
                      Last Updated
                    </th>
                    <th scope="col" className="px-5 py-2.5 font-medium text-right">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5EAF0]">
                  {documents.slice(0, 6).map((doc) => (
                    <tr
                      key={doc.id}
                      onClick={() => openDocumentPreview(doc.id, doc.pages[0]?.pageNumber ?? 1)}
                      className="cursor-pointer transition-colors hover:bg-[#F5F7FA]/80"
                    >
                      <td className="px-5 py-3 font-medium text-[#182333]">
                        <div className="flex items-center gap-2">
                          <FileText className="h-3.5 w-3.5 shrink-0 text-[#64748B]" aria-hidden="true" />
                          <span className="truncate max-w-[210px]">{doc.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[#64748B]">{doc.knowledgeBaseName}</td>
                      <td className="px-4 py-3">
                        <Badge variant="outline">{doc.fileType}</Badge>
                      </td>
                      <td className="px-4 py-3 text-[#64748B]">{doc.uploadedBy}</td>
                      <td className="px-4 py-3 text-[#64748B]">{doc.lastUpdated}</td>
                      <td className="px-5 py-3 text-right">
                        <StatusBadge status={doc.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Right Column: Recent AI Activity + KB Distribution */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <div>
                <CardTitle>Recent AI Activity</CardTitle>
                <CardDescription>Latest employee queries</CardDescription>
              </div>
              <Link
                to="/assistant"
                className="text-xs font-medium text-[#16845B] hover:underline"
              >
                Open Assistant
              </Link>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {RECENT_AI_ACTIVITY.map((act) => (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => handleAskActivityQuestion(act.question)}
                  className="w-full rounded-lg border border-[#E5EAF0] bg-[#F5F7FA]/50 p-3 text-left transition-colors hover:border-[#111C2D]/30 hover:bg-[#F5F7FA] cursor-pointer"
                >
                  <p className="text-xs font-medium text-[#182333] line-clamp-2">{act.question}</p>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-[#64748B]">
                    <span>{act.knowledgeBase}</span>
                    <span>{act.timestamp}</span>
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Knowledge Base Distribution</CardTitle>
              <CardDescription>Documents across core departments</CardDescription>
            </CardHeader>
            <CardContent className="h-[210px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={deptDistribution} layout="vertical" margin={{ left: 10, right: 14 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5EAF0" horizontal={false} />
                  <XAxis type="number" stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis
                    type="category"
                    dataKey="department"
                    stroke="#182333"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    width={78}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #E5EAF0",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                  />
                  <Bar dataKey="documents" name="Documents" fill="#111C2D" radius={[0, 4, 4, 0]} barSize={16} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

