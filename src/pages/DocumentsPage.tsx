import { useRef, useState } from "react";
import {
  Plus,
  UploadCloud,
  Search,
  Eye,
  FileText,
  RefreshCw,
  Download,
  Trash2,
  X,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Layers,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/controls";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { useWorkspace } from "@/context/workspace-context";
import { type DocumentRecord, type FileType } from "@/types/meridian";

function inferType(name: string): FileType {
  const l = name.toLowerCase();
  if (l.endsWith(".docx") || l.endsWith(".doc")) return "DOCX";
  if (l.endsWith(".csv")) return "CSV";
  if (l.endsWith(".txt")) return "TXT";
  return "PDF";
}

export function DocumentsPage() {
  const {
    documents,
    knowledgeBases,
    setUploadModalOpen,
    openDocumentPreview,
    simulateDocumentUpload,
    reprocessDocument,
    deleteDocument,
  } = useWorkspace();

  const [search, setSearch] = useState("");
  const [kbFilter, setKbFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");

  const [selectedDoc, setSelectedDoc] = useState<DocumentRecord | null>(null);
  const [docToDelete, setDocToDelete] = useState<DocumentRecord | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [dropProgress, setDropProgress] = useState<number | null>(null);
  const inlineFileRef = useRef<HTMLInputElement>(null);

  const handleQuickDrop = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const mapped = Array.from(files).map((f) => ({
      name: f.name,
      fileType: inferType(f.name),
      size: f.size > 1024 * 1024 ? `${(f.size / (1024 * 1024)).toFixed(1)} MB` : "840 KB",
    }));

    setDropProgress(25);
    setTimeout(() => setDropProgress(68), 350);
    setTimeout(() => {
      setDropProgress(100);
      simulateDocumentUpload(mapped, knowledgeBases[0]?.id ?? "kb-hr");
      setTimeout(() => setDropProgress(null), 350);
    }, 750);
  };

  const filtered = documents.filter((doc) => {
    const matchSearch =
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.uploadedBy.toLowerCase().includes(search.toLowerCase());
    const matchKb = kbFilter === "all" || doc.knowledgeBaseId === kbFilter;
    const matchType = typeFilter === "all" || doc.fileType === typeFilter;
    const matchStatus = statusFilter === "all" || doc.status === statusFilter;
    const matchDate =
      dateFilter === "all" ||
      (dateFilter === "7d" && doc.uploadDate >= "2026-12-04") ||
      (dateFilter === "30d" && doc.uploadDate >= "2026-11-11");
    return matchSearch && matchKb && matchType && matchStatus && matchDate;
  });

  const activeDetail = selectedDoc
    ? documents.find((d) => d.id === selectedDoc.id) ?? null
    : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#182333]">Documents</h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Manage, process, and organize your enterprise knowledge.
          </p>
        </div>
        <Button onClick={() => setUploadModalOpen(true)}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Upload Documents
        </Button>
      </div>

      {/* Drag & Drop Upload Zone */}
      <Card
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleQuickDrop(e.dataTransfer.files);
        }}
        className={`border-2 border-dashed p-5 transition-colors ${
          isDragging ? "border-[#16845B] bg-[#B7E4C7]/15" : "border-[#CBD5E1] bg-white"
        }`}
      >
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5F7FA] text-[#111C2D]">
              <UploadCloud className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#182333]">
                Drop PDF, DOCX, TXT, or CSV files here to ingest
              </p>
              <p className="text-xs text-[#64748B]">
                Simulated frontend parsing &amp; chunking pipeline (demo mode — no live embeddings)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input
              ref={inlineFileRef}
              type="file"
              multiple
              accept=".pdf,.docx,.txt,.csv"
              className="hidden"
              onChange={(e) => handleQuickDrop(e.target.files)}
            />
            <Button variant="outline" size="sm" onClick={() => inlineFileRef.current?.click()}>
              Select Files
            </Button>
            <Button size="sm" onClick={() => setUploadModalOpen(true)}>
              Configure &amp; Upload
            </Button>
          </div>
        </div>
        {dropProgress !== null && (
          <div className="mt-4 space-y-1.5">
            <div className="flex justify-between text-xs text-[#182333]">
              <span>Simulating text extraction &amp; chunking...</span>
              <span className="font-semibold tabular-nums">{dropProgress}%</span>
            </div>
            <Progress value={dropProgress} />
          </div>
        )}
      </Card>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <search className="relative lg:col-span-1">
            <label htmlFor="doc-search" className="visually-hidden">
              Search documents
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]"
              aria-hidden="true"
            />
            <Input
              id="doc-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search documents..."
              className="pl-8"
            />
          </search>

          <Select value={kbFilter} onValueChange={setKbFilter}>
            <SelectTrigger aria-label="Knowledge Base filter">
              <SelectValue placeholder="All Knowledge Bases" />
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

          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger aria-label="File Type filter">
              <SelectValue placeholder="All File Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All File Types</SelectItem>
              <SelectItem value="PDF">PDF</SelectItem>
              <SelectItem value="DOCX">DOCX</SelectItem>
              <SelectItem value="TXT">TXT</SelectItem>
              <SelectItem value="CSV">CSV</SelectItem>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger aria-label="Processing Status filter">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="Indexed">Indexed</SelectItem>
              <SelectItem value="Processing">Processing</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Failed">Failed</SelectItem>
            </SelectContent>
          </Select>

          <Select value={dateFilter} onValueChange={setDateFilter}>
            <SelectTrigger aria-label="Upload Date filter">
              <SelectValue placeholder="Any Date" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Time</SelectItem>
              <SelectItem value="7d">Last 7 Days</SelectItem>
              <SelectItem value="30d">Last 30 Days</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Main Split: Table + Detail Drawer */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Card className={`overflow-hidden ${activeDetail ? "lg:col-span-8" : "lg:col-span-12"}`}>
          <div tabIndex={0} role="region" aria-label="Documents Table" className="table-scroll-region">
            <table className="w-full text-left text-xs">
              <caption className="visually-hidden">
                Enterprise knowledge base documents and processing status
              </caption>
              <thead className="border-b border-[#E5EAF0] bg-[#F5F7FA] text-[#64748B]">
                <tr>
                  <th scope="col" className="px-5 py-3 font-medium">Document Name</th>
                  <th scope="col" className="px-3 py-3 font-medium">File Type</th>
                  <th scope="col" className="px-3 py-3 font-medium">Knowledge Base</th>
                  <th scope="col" className="px-3 py-3 font-medium">File Size</th>
                  <th scope="col" className="px-3 py-3 font-medium">Uploaded By</th>
                  <th scope="col" className="px-3 py-3 font-medium">Upload Date</th>
                  <th scope="col" className="px-3 py-3 font-medium">Processing Status</th>
                  <th scope="col" className="px-5 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF0]">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-5 py-12 text-center text-[#64748B]">
                      No documents match the selected filters.
                    </td>
                  </tr>
                ) : (
                  filtered.map((doc) => {
                    const isSelected = activeDetail?.id === doc.id;
                    return (
                      <tr
                        key={doc.id}
                        onClick={() => setSelectedDoc(doc)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? "bg-[#B7E4C7]/20" : "hover:bg-[#F5F7FA]/75"
                        }`}
                      >
                        <td className="px-5 py-3 font-medium text-[#182333]">
                          <div className="flex items-center gap-2">
                            <FileText className="h-3.5 w-3.5 shrink-0 text-[#111C2D]" aria-hidden="true" />
                            <span className="truncate max-w-[200px]">{doc.name}</span>
                          </div>
                        </td>
                        <td className="px-3 py-3">
                          <Badge variant="outline">{doc.fileType}</Badge>
                        </td>
                        <td className="px-3 py-3 text-[#64748B]">{doc.knowledgeBaseName}</td>
                        <td className="px-3 py-3 text-[#64748B] tabular-nums">{doc.fileSize}</td>
                        <td className="px-3 py-3 text-[#64748B]">{doc.uploadedBy}</td>
                        <td className="px-3 py-3 text-[#64748B] tabular-nums">{doc.uploadDate}</td>
                        <td className="px-3 py-3">
                          <StatusBadge status={doc.status} />
                        </td>
                        <td
                          className="px-5 py-3 text-right"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="inline-flex items-center gap-0.5">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                openDocumentPreview(doc.id, doc.pages[0]?.pageNumber ?? 1)
                              }
                              aria-label={`Preview ${doc.name}`}
                              title="Preview"
                            >
                              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setSelectedDoc(doc)}
                              aria-label={`View details for ${doc.name}`}
                              title="View Details"
                            >
                              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => reprocessDocument(doc.id)}
                              aria-label={`Reprocess ${doc.name}`}
                              title="Reprocess"
                            >
                              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => toast.success(`Prepared download for ${doc.name}`)}
                              aria-label={`Download ${doc.name}`}
                              title="Download"
                            >
                              <Download className="h-3.5 w-3.5" aria-hidden="true" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setDocToDelete(doc)}
                              aria-label={`Delete ${doc.name}`}
                              title="Delete"
                            >
                              <Trash2 className="h-3.5 w-3.5 text-[#DC5B5B]" aria-hidden="true" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Detail Panel */}
        {activeDetail && (
          <Card className="lg:col-span-4 p-5 space-y-4 self-start">
            <div className="flex items-start justify-between gap-2 border-b border-[#E5EAF0] pb-3">
              <div className="min-w-0">
                <h2 className="truncate text-sm font-semibold text-[#182333]">
                  {activeDetail.name}
                </h2>
                <p className="mt-0.5 text-xs text-[#64748B]">
                  {activeDetail.knowledgeBaseName} · {activeDetail.fileSize}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                className="rounded-md p-1 text-[#64748B] hover:bg-[#F5F7FA]"
                aria-label="Close document details"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-lg bg-[#F5F7FA] p-2.5">
                <div className="text-[#64748B]">Status</div>
                <div className="mt-1">
                  <StatusBadge status={activeDetail.status} />
                </div>
              </div>
              <div className="rounded-lg bg-[#F5F7FA] p-2.5">
                <div className="text-[#64748B]">Chunk Count</div>
                <div className="mt-1 text-sm font-semibold text-[#182333] tabular-nums">
                  {activeDetail.chunkCount} chunks
                </div>
              </div>
              <div className="col-span-2 rounded-lg bg-[#F5F7FA] p-2.5">
                <div className="text-[#64748B]">Embedding Status</div>
                <div className="mt-1 font-medium text-[#182333]">
                  {activeDetail.embeddingStatus}
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[#182333]">Processing Timeline</h3>
              <ul className="mt-2 space-y-2">
                {activeDetail.timeline.map((step, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs">
                    {step.state === "completed" ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16845B]" aria-hidden="true" />
                    ) : step.state === "error" ? (
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DC5B5B]" aria-hidden="true" />
                    ) : (
                      <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D69B35]" aria-hidden="true" />
                    )}
                    <div>
                      <div className="font-medium text-[#182333]">{step.label}</div>
                      <div className="text-[11px] text-[#64748B]">{step.timestamp}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[#182333]">Extracted Text Preview</h3>
              <div className="mt-2 rounded-lg border border-[#E5EAF0] bg-[#F5F7FA] p-3 text-xs leading-relaxed text-[#64748B]">
                {activeDetail.pages[0]?.content ?? activeDetail.summary}
              </div>
            </div>

            <div className="flex gap-2 pt-1">
              <Button
                className="flex-1"
                size="sm"
                onClick={() =>
                  openDocumentPreview(activeDetail.id, activeDetail.pages[0]?.pageNumber ?? 1)
                }
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                Open Page Preview
              </Button>
              {activeDetail.status !== "Indexed" && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => reprocessDocument(activeDetail.id)}
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  Retry
                </Button>
              )}
            </div>
          </Card>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(docToDelete)}
        onOpenChange={(open) => !open && setDocToDelete(null)}
        title={`Delete "${docToDelete?.name ?? ""}"?`}
        description="This removes the document and its simulated retrieval chunks from your workspace."
        onConfirm={() => {
          if (docToDelete) {
            if (activeDetail?.id === docToDelete.id) setSelectedDoc(null);
            deleteDocument(docToDelete.id);
          }
        }}
      />
    </div>
  );
}

