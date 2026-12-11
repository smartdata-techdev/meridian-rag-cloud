import { useRef, useState } from "react";
import { UploadCloud, FileText, X, CheckCircle2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/controls";
import { useWorkspace } from "@/context/workspace-context";
import { type FileType } from "@/types/meridian";

function inferFileType(filename: string): FileType {
  const lower = filename.toLowerCase();
  if (lower.endsWith(".docx") || lower.endsWith(".doc")) return "DOCX";
  if (lower.endsWith(".csv")) return "CSV";
  if (lower.endsWith(".txt")) return "TXT";
  return "PDF";
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function UploadDocumentsModal() {
  const { uploadModalOpen, setUploadModalOpen, knowledgeBases, simulateDocumentUpload } =
    useWorkspace();
  const [selectedKbId, setSelectedKbId] = useState(knowledgeBases[0]?.id ?? "kb-hr");
  const [queuedFiles, setQueuedFiles] = useState<{ name: string; fileType: FileType; size: string }[]>(
    [],
  );
  const [isDragging, setIsDragging] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [stageLabel, setStageLabel] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const addNativeFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const next = Array.from(fileList).map((f) => ({
      name: f.name,
      fileType: inferFileType(f.name),
      size: formatBytes(f.size || 1240000),
    }));
    setQueuedFiles((prev) => [...prev, ...next]);
  };

  const addSampleEnterpriseFile = () => {
    const samples: { name: string; fileType: FileType; size: string }[] = [
      { name: "Q4_Zero_Trust_Audit_Summary.pdf", fileType: "PDF", size: "2.4 MB" },
      { name: "Incident_Response_Playbook_v4.docx", fileType: "DOCX", size: "1.7 MB" },
    ];
    setQueuedFiles((prev) => [...prev, ...samples]);
  };

  const handleStartUpload = () => {
    if (queuedFiles.length === 0 || progress !== null) return;
    setProgress(15);
    setStageLabel("Uploading files to workspace staging...");

    setTimeout(() => {
      setProgress(48);
      setStageLabel("Extracting text & page boundaries...");
    }, 350);

    setTimeout(() => {
      setProgress(82);
      setStageLabel("Simulating semantic chunking & index metadata...");
    }, 750);

    setTimeout(() => {
      setProgress(100);
      setStageLabel("Simulated processing complete");
      simulateDocumentUpload(queuedFiles, selectedKbId);
      setTimeout(() => {
        setProgress(null);
        setStageLabel("");
        setQueuedFiles([]);
        setUploadModalOpen(false);
      }, 350);
    }, 1150);
  };

  return (
    <Dialog
      open={uploadModalOpen}
      onOpenChange={(open) => {
        if (progress === null) setUploadModalOpen(open);
      }}
    >
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Upload Enterprise Documents</DialogTitle>
          <DialogDescription>
            Supports PDF, DOCX, TXT, and CSV files. Uploads simulate local parsing and chunking in
            this frontend prototype.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="upload-kb-select">Target Knowledge Base</Label>
            <Select value={selectedKbId} onValueChange={setSelectedKbId}>
              <SelectTrigger id="upload-kb-select">
                <SelectValue placeholder="Select knowledge base" />
              </SelectTrigger>
              <SelectContent>
                {knowledgeBases.map((kb) => (
                  <SelectItem key={kb.id} value={kb.id}>
                    {kb.name} ({kb.department})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              addNativeFiles(e.dataTransfer.files);
            }}
            className={`rounded-[10px] border-2 border-dashed p-6 text-center transition-colors ${
              isDragging
                ? "border-[#16845B] bg-[#B7E4C7]/15"
                : "border-[#CBD5E1] bg-[#F5F7FA]/60 hover:border-[#94A3B8]"
            }`}
          >
            <UploadCloud className="mx-auto h-8 w-8 text-[#64748B]" aria-hidden="true" />
            <p className="mt-2 text-sm font-medium text-[#182333]">
              Drag and drop documents here
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              PDF, DOCX, TXT, or CSV up to 50 MB per file
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".pdf,.docx,.txt,.csv"
                className="hidden"
                onChange={(e) => addNativeFiles(e.target.files)}
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                disabled={progress !== null}
              >
                Browse Files
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={addSampleEnterpriseFile}
                disabled={progress !== null}
              >
                Load Sample Enterprise Docs
              </Button>
            </div>
          </div>

          {queuedFiles.length > 0 && (
            <div className="space-y-2 rounded-lg border border-[#E5EAF0] bg-white p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#182333]">
                  Ready to Process ({queuedFiles.length})
                </span>
                {progress === null && (
                  <button
                    type="button"
                    onClick={() => setQueuedFiles([])}
                    className="text-xs text-[#64748B] hover:text-[#182333]"
                  >
                    Clear all
                  </button>
                )}
              </div>
              <ul className="max-h-36 space-y-1.5 overflow-y-auto">
                {queuedFiles.map((file, i) => (
                  <li
                    key={`${file.name}-${i}`}
                    className="flex items-center justify-between rounded-md bg-[#F5F7FA] px-2.5 py-1.5 text-xs"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <FileText className="h-3.5 w-3.5 shrink-0 text-[#111C2D]" aria-hidden="true" />
                      <span className="truncate font-medium text-[#182333]">{file.name}</span>
                      <span className="text-[#64748B]">({file.size})</span>
                    </div>
                    {progress === null && (
                      <button
                        type="button"
                        onClick={() =>
                          setQueuedFiles((prev) => prev.filter((_, idx) => idx !== i))
                        }
                        className="rounded p-0.5 text-[#64748B] hover:text-[#DC5B5B]"
                        aria-label={`Remove ${file.name}`}
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {progress !== null && (
            <div className="space-y-2 rounded-lg border border-[#E5EAF0] bg-[#F5F7FA] p-3">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#182333]">
                  {progress === 100 && (
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#16845B]" aria-hidden="true" />
                  )}
                  {stageLabel}
                </span>
                <span className="font-semibold tabular-nums text-[#182333]">{progress}%</span>
              </div>
              <Progress value={progress} />
            </div>
          )}
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => setUploadModalOpen(false)}
            disabled={progress !== null}
          >
            Cancel
          </Button>
          <Button
            onClick={handleStartUpload}
            disabled={queuedFiles.length === 0 || progress !== null}
          >
            {progress !== null ? "Processing..." : `Process ${queuedFiles.length || ""} Documents`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

