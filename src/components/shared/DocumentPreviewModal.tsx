import { useEffect, useState } from "react";
import { FileText, ChevronLeft, ChevronRight, Download, Layers } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { useWorkspace } from "@/context/workspace-context";

export function DocumentPreviewModal() {
  const { documents, previewModal, closeDocumentPreview } = useWorkspace();
  const doc = previewModal ? documents.find((d) => d.id === previewModal.documentId) : null;
  const [selectedPageIdx, setSelectedPageIdx] = useState(0);

  useEffect(() => {
    if (!doc || !previewModal) return;
    if (previewModal.pageNumber) {
      const idx = doc.pages.findIndex((p) => p.pageNumber === previewModal.pageNumber);
      setSelectedPageIdx(idx >= 0 ? idx : 0);
    } else {
      setSelectedPageIdx(0);
    }
  }, [doc, previewModal]);

  if (!doc || !previewModal) return null;

  const activePage = doc.pages[selectedPageIdx] ?? doc.pages[0];

  const handleDownload = () => {
    toast.success(`Prepared demo download for ${doc.name}`);
  };

  return (
    <Dialog open={Boolean(previewModal)} onOpenChange={(open) => !open && closeDocumentPreview()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#111C2D] text-[#B7E4C7]">
              <FileText className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <DialogTitle className="truncate">{doc.name}</DialogTitle>
              <DialogDescription>
                {doc.knowledgeBaseName} · {doc.fileType} · {doc.fileSize} · Uploaded by {doc.uploadedBy}
              </DialogDescription>
            </div>
            <StatusBadge status={doc.status} />
          </div>
        </DialogHeader>

        <div className="rounded-lg border border-[#E5EAF0] bg-[#F5F7FA] p-3 text-xs text-[#64748B]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#182333]">
              <Layers className="h-3.5 w-3.5 text-[#16845B]" aria-hidden="true" />
              {doc.chunkCount} Indexed Chunks · {doc.pageCount} Total Pages
            </span>
            <span>Updated {doc.lastUpdated}</span>
          </div>
          <p className="mt-1.5 leading-relaxed">{doc.summary}</p>
        </div>

        {activePage && (
          <div className="mt-4 rounded-[10px] border border-[#E5EAF0] bg-white">
            <div className="flex items-center justify-between border-b border-[#E5EAF0] bg-[#F5F7FA]/60 px-4 py-2.5">
              <div className="flex items-center gap-2">
                <Badge variant="mint">Page {activePage.pageNumber}</Badge>
                <span className="text-xs font-semibold text-[#182333]">{activePage.title}</span>
              </div>
              {doc.pages.length > 1 && (
                <div className="flex items-center gap-1">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={selectedPageIdx === 0}
                    onClick={() => setSelectedPageIdx((i) => Math.max(0, i - 1))}
                    aria-label="Previous cited page"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                  <span className="px-1.5 text-xs text-[#64748B] tabular-nums">
                    {selectedPageIdx + 1} / {doc.pages.length}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={selectedPageIdx >= doc.pages.length - 1}
                    onClick={() => setSelectedPageIdx((i) => Math.min(doc.pages.length - 1, i + 1))}
                    aria-label="Next cited page"
                  >
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </div>
              )}
            </div>
            <div className="p-4 text-sm leading-relaxed text-[#182333]">
              <div className="rounded-md border-l-4 border-[#16845B] bg-[#B7E4C7]/20 p-3.5">
                {activePage.content}
              </div>
            </div>
          </div>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={handleDownload}>
            <Download className="h-4 w-4" aria-hidden="true" />
            Download Source
          </Button>
          <Button onClick={closeDocumentPreview}>Close Preview</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

