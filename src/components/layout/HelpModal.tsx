import { BookOpen, Command, ShieldCheck, RefreshCw } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useWorkspace } from "@/context/workspace-context";

export function HelpModal() {
  const { helpModalOpen, setHelpModalOpen, resetDemoData } = useWorkspace();

  return (
    <Dialog open={helpModalOpen} onOpenChange={setHelpModalOpen}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Meridian RAG Cloud — Enterprise Knowledge Cloud</DialogTitle>
          <DialogDescription>
            Knowledge, connected. Reference guide for workspace navigation and demo capabilities.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 text-xs text-[#64748B]">
          <div className="flex items-start gap-3 rounded-lg border border-[#E5EAF0] bg-[#F5F7FA] p-3">
            <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[#111C2D]" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#182333]">Evidence-First RAG Architecture</p>
              <p className="mt-0.5 leading-relaxed">
                Ask questions in the AI Assistant or inspect raw chunk scoring in Search Explorer.
                Click any citation badge [1] to open the exact source page preview.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-lg border border-[#E5EAF0] bg-[#F5F7FA] p-3">
            <Command className="mt-0.5 h-4 w-4 shrink-0 text-[#111C2D]" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#182333]">Global Search & Shortcuts</p>
              <p className="mt-0.5 leading-relaxed">
                Press <kbd className="rounded border bg-white px-1.5 py-0.5 font-mono text-[11px]">Ctrl/Cmd + K</kbd>{" "}
                anywhere to focus the top search bar and jump directly to matching documents or
                knowledge bases.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-lg border border-[#E5EAF0] bg-[#F5F7FA] p-3">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#16845B]" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#182333]">Persistent Local Demo State</p>
              <p className="mt-0.5 leading-relaxed">
                Created knowledge bases, uploaded documents, team invitations, and settings persist
                in your browser via localStorage with illustrative enterprise metrics.
              </p>
            </div>
          </div>
        </div>

        <DialogFooter className="justify-between sm:justify-between">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              resetDemoData();
              setHelpModalOpen(false);
            }}
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Demo Data
          </Button>
          <Button onClick={() => setHelpModalOpen(false)}>Got it</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

