import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, FileText, Eye, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input, Label } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/controls";
import { SEARCH_CORPUS_CHUNKS } from "@/data/mock-data";
import { useWorkspace } from "@/context/workspace-context";
import { type SearchMode } from "@/types/meridian";

function scoreChunk(
  query: string,
  chunkText: string,
  title: string,
  baseSem: number,
  baseKw: number,
  mode: SearchMode,
): number {
  const qWords = query
    .toLowerCase()
    .split(/\W+/)
    .filter((w) => w.length > 2);
  if (qWords.length === 0) return baseSem;

  const haystack = `${title} ${chunkText}`.toLowerCase();
  const hits = qWords.filter((w) => haystack.includes(w)).length;
  const lexicalRatio = hits / qWords.length;

  if (mode === "Keyword Search") {
    return Math.min(0.99, Math.max(0.32, Number((baseKw * 0.45 + lexicalRatio * 0.55).toFixed(2))));
  }
  if (mode === "Semantic Search") {
    return Math.min(0.99, Math.max(0.42, Number((baseSem * 0.72 + lexicalRatio * 0.28).toFixed(2))));
  }
  return Math.min(
    0.99,
    Math.max(0.45, Number((baseSem * 0.55 + baseKw * 0.2 + lexicalRatio * 0.25).toFixed(2))),
  );
}

export function SearchExplorerPage() {
  const [searchParams] = useSearchParams();
  const initialQuery =
    searchParams.get("q") || "How do we handle customer data deletion requests?";

  const { knowledgeBases, openDocumentPreview } = useWorkspace();

  const [query, setQuery] = useState(initialQuery);
  const [mode, setMode] = useState<SearchMode>("Hybrid Search");
  const [topK, setTopK] = useState<number>(10);
  const [minScore, setMinScore] = useState<number>(0.6);
  const [kbId, setKbId] = useState<string>("all");
  const [fileTypeFilter, setFileTypeFilter] = useState<string>("all");
  const [deptFilter, setDeptFilter] = useState<string>("all");

  useEffect(() => {
    const paramQ = searchParams.get("q");
    if (paramQ) setQuery(paramQ);
  }, [searchParams]);

  const results = useMemo(() => {
    return SEARCH_CORPUS_CHUNKS.map((chunk) => {
      const score = scoreChunk(
        query,
        chunk.snippet,
        chunk.documentTitle,
        chunk.similarityScore,
        chunk.keywordScore,
        mode,
      );
      return { ...chunk, computedScore: score };
    })
      .filter((c) => {
        if (kbId !== "all" && c.knowledgeBaseId !== kbId) return false;
        if (fileTypeFilter !== "all" && c.fileType !== fileTypeFilter) return false;
        if (deptFilter !== "all" && c.department !== deptFilter) return false;
        return c.computedScore >= minScore;
      })
      .sort((a, b) => b.computedScore - a.computedScore)
      .slice(0, topK);
  }, [query, mode, topK, minScore, kbId, fileTypeFilter, deptFilter]);

  const avgRelevance =
    results.length > 0
      ? `${Math.round((results.reduce((s, r) => s + r.computedScore, 0) / results.length) * 100)}%`
      : "0%";
  const execTime = mode === "Keyword Search" ? "42 ms" : mode === "Semantic Search" ? "118 ms" : "146 ms";

  const resetFilters = () => {
    setQuery("How do we handle customer data deletion requests?");
    setMode("Hybrid Search");
    setTopK(10);
    setMinScore(0.6);
    setKbId("all");
    setFileTypeFilter("all");
    setDeptFilter("all");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#182333]">Search Explorer</h1>
        <p className="mt-1 text-sm text-[#64748B]">
          Inspect how Meridian RAG Cloud discovers relevant knowledge.
        </p>
      </div>

      {/* Query Bar & Summary */}
      <Card className="p-4 space-y-4">
        <search>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col gap-2 sm:flex-row"
          >
            <div className="relative flex-1">
              <label htmlFor="explorer-query" className="visually-hidden">
                Retrieval test query
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                aria-hidden="true"
              />
              <Input
                id="explorer-query"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter a retrieval test query..."
                className="h-10 pl-9 text-sm"
              />
            </div>
            <div className="inline-flex rounded-lg border border-[#E5EAF0] bg-[#F5F7FA] p-1">
              {(["Hybrid Search", "Semantic Search", "Keyword Search"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    mode === m
                      ? "bg-[#111C2D] text-white"
                      : "text-[#64748B] hover:text-[#182333]"
                  }`}
                >
                  {m.replace(" Search", "")}
                </button>
              ))}
            </div>
          </form>
        </search>

        {/* Compact Retrieval Summary */}
        <div className="grid grid-cols-2 gap-3 rounded-lg border border-[#E5EAF0] bg-[#F5F7FA]/80 p-3 sm:grid-cols-4">
          <div>
            <div className="text-[11px] text-[#64748B]">Total Results</div>
            <div className="mt-0.5 text-sm font-semibold text-[#182333] tabular-nums">
              {results.length} chunks
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[#64748B]">Retrieval Method</div>
            <div className="mt-0.5 text-sm font-semibold text-[#182333]">{mode}</div>
          </div>
          <div>
            <div className="text-[11px] text-[#64748B]">Average Relevance</div>
            <div className="mt-0.5 text-sm font-semibold text-[#16845B] tabular-nums">
              {avgRelevance}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[#64748B]">Execution Time (Demo)</div>
            <div className="mt-0.5 text-sm font-semibold text-[#182333] tabular-nums">
              {execTime}
            </div>
          </div>
        </div>
      </Card>

      {/* Main Split: Results + Right Retrieval Config Panel */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Chunk Cards */}
        <div className="space-y-3 lg:col-span-8">
          {results.length === 0 ? (
            <Card className="p-10 text-center">
              <Search className="mx-auto h-8 w-8 text-[#94A3B8]" aria-hidden="true" />
              <h2 className="mt-3 text-sm font-semibold text-[#182333]">
                No chunks meet the current threshold
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                Lower the minimum relevance score or broaden your knowledge base and metadata
                filters.
              </p>
              <Button variant="outline" size="sm" className="mt-4" onClick={resetFilters}>
                Reset Retrieval Filters
              </Button>
            </Card>
          ) : (
            results.map((chunk) => (
              <Card key={chunk.chunkId} className="p-4 transition-colors hover:border-[#CBD5E1]">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-[#111C2D]" aria-hidden="true" />
                    <button
                      type="button"
                      onClick={() => openDocumentPreview(chunk.documentId, chunk.pageNumber)}
                      className="text-sm font-semibold text-[#182333] hover:underline text-left cursor-pointer"
                    >
                      {chunk.documentTitle}
                    </button>
                    <Badge variant="outline">Page {chunk.pageNumber}</Badge>
                  </div>

                  <Badge variant="mint" className="tabular-nums">
                    {Math.round(chunk.computedScore * 100)}% similarity
                  </Badge>
                </div>

                <p className="mt-3 rounded-lg border border-[#E5EAF0] bg-[#F5F7FA]/70 p-3 text-xs leading-relaxed text-[#182333]">
                  {chunk.snippet}
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium text-[#182333]">{chunk.knowledgeBaseName}</span>
                    <span>·</span>
                    <code className="rounded bg-[#F5F7FA] px-1.5 py-0.5 font-mono text-[10px]">
                      {chunk.chunkId}
                    </code>
                    <span>·</span>
                    <span>{chunk.metadata.section}</span>
                    <span>·</span>
                    <span>Author: {chunk.metadata.author}</span>
                    <span>·</span>
                    <span>Updated {chunk.metadata.updated}</span>
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openDocumentPreview(chunk.documentId, chunk.pageNumber)}
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    Preview Page
                  </Button>
                </div>
              </Card>
            ))
          )}
        </div>

        {/* Right Retrieval Configuration Panel */}
        <Card className="lg:col-span-4 p-5 space-y-5 self-start">
          <div className="flex items-center justify-between border-b border-[#E5EAF0] pb-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-[#111C2D]" aria-hidden="true" />
              <h2 className="text-sm font-semibold text-[#182333]">Retrieval Configuration</h2>
            </div>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs text-[#64748B] hover:text-[#182333] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Reset
            </button>
          </div>

          <div className="space-y-2">
            <Label htmlFor="explorer-kb">Knowledge Base</Label>
            <Select value={kbId} onValueChange={setKbId}>
              <SelectTrigger id="explorer-kb">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Knowledge Bases</SelectItem>
                {knowledgeBases.map((kb) => (
                  <SelectItem key={kb.id} value={kb.id}>
                    {kb.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Top K Results</Label>
            <div className="grid grid-cols-3 gap-2">
              {[5, 10, 20].map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setTopK(k)}
                  className={`rounded-lg border py-1.5 text-xs font-medium cursor-pointer ${
                    topK === k
                      ? "border-[#111C2D] bg-[#111C2D] text-white"
                      : "border-[#E5EAF0] bg-white text-[#182333] hover:bg-[#F5F7FA]"
                  }`}
                >
                  Top {k}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <Label>Minimum Relevance Score</Label>
              <span className="text-xs font-semibold tabular-nums text-[#182333]">
                {minScore.toFixed(2)}
              </span>
            </div>
            <Slider
              value={[minScore]}
              min={0.3}
              max={0.95}
              step={0.05}
              onValueChange={([v]) => setMinScore(v)}
              aria-label="Minimum relevance score"
            />
            <div className="flex justify-between text-[10px] text-[#64748B]">
              <span>0.30 (Broad)</span>
              <span>0.95 (Strict)</span>
            </div>
          </div>

          <div className="space-y-2 border-t border-[#E5EAF0] pt-4">
            <div className="text-xs font-semibold text-[#182333]">Metadata Filters</div>

            <div className="space-y-1.5">
              <Label htmlFor="meta-dept">Department</Label>
              <Select value={deptFilter} onValueChange={setDeptFilter}>
                <SelectTrigger id="meta-dept">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  <SelectItem value="Operations">Operations</SelectItem>
                  <SelectItem value="Security">Security</SelectItem>
                  <SelectItem value="Legal">Legal</SelectItem>
                  <SelectItem value="HR">HR</SelectItem>
                  <SelectItem value="Engineering">Engineering</SelectItem>
                  <SelectItem value="Finance">Finance</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="meta-filetype">File Type</Label>
              <Select value={fileTypeFilter} onValueChange={setFileTypeFilter}>
                <SelectTrigger id="meta-filetype">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All File Types</SelectItem>
                  <SelectItem value="PDF">PDF</SelectItem>
                  <SelectItem value="DOCX">DOCX</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

