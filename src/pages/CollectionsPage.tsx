import { useState } from "react";
import { FolderKanban, Plus, Search, FileText, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input, Label, Textarea } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { useWorkspace } from "@/context/workspace-context";
import { type DocumentCollection } from "@/types/meridian";

export function CollectionsPage() {
  const { collections, documents, createCollection, deleteCollection, openDocumentPreview } =
    useWorkspace();
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [toDelete, setToDelete] = useState<DocumentCollection | null>(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [tagsInput, setTagsInput] = useState("Compliance, Operations");
  const [selectedDocIds, setSelectedDocIds] = useState<string[]>([]);
  const [error, setError] = useState("");

  const filtered = collections.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase()),
  );

  const toggleDoc = (id: string) => {
    setSelectedDocIds((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id],
    );
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Collection name is required.");
      return;
    }
    const tags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    createCollection({
      name,
      description: description || "Curated cross-workspace document bundle.",
      tags: tags.length > 0 ? tags : ["Curated"],
      documentIds: selectedDocIds.length > 0 ? selectedDocIds : documents.slice(0, 2).map((d) => d.id),
    });
    setName("");
    setDescription("");
    setSelectedDocIds([]);
    setError("");
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#182333]">Collections</h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Group cross-department documents into curated bundles for audits, onboarding, and AI
            scoping.
          </p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          New Collection
        </Button>
      </div>

      <Card className="p-4">
        <search className="relative max-w-sm">
          <label htmlFor="collection-search" className="visually-hidden">
            Search collections
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]"
            aria-hidden="true"
          />
          <Input
            id="collection-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search collections..."
            className="pl-8"
          />
        </search>
      </Card>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((col) => {
          const linkedDocs = documents.filter((d) => col.documentIds.includes(d.id));
          return (
            <Card key={col.id} className="flex flex-col justify-between p-5">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#111C2D] text-[#B7E4C7]">
                      <FolderKanban className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="text-sm font-semibold text-[#182333]">{col.name}</h2>
                      <p className="text-[11px] text-[#64748B]">
                        Owner: {col.owner} · Updated {col.lastUpdated}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setToDelete(col)}
                    aria-label={`Delete ${col.name}`}
                  >
                    <Trash2 className="h-3.5 w-3.5 text-[#DC5B5B]" aria-hidden="true" />
                  </Button>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#64748B]">{col.description}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {col.tags.map((tag) => (
                    <Badge key={tag} variant="mint">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="mt-4 space-y-1.5 border-t border-[#E5EAF0] pt-3">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Included Documents ({linkedDocs.length})
                  </div>
                  {linkedDocs.map((doc) => (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => openDocumentPreview(doc.id, doc.pages[0]?.pageNumber ?? 1)}
                      className="flex w-full items-center justify-between rounded-md bg-[#F5F7FA] px-2.5 py-1.5 text-left text-xs hover:bg-[#EBF0F5] cursor-pointer"
                    >
                      <span className="flex items-center gap-2 truncate font-medium text-[#182333]">
                        <FileText className="h-3.5 w-3.5 shrink-0 text-[#64748B]" aria-hidden="true" />
                        <span className="truncate">{doc.name}</span>
                      </span>
                      <span className="text-[11px] text-[#64748B]">{doc.fileType}</span>
                    </button>
                  ))}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Create Document Collection</DialogTitle>
            <DialogDescription>
              Bundle documents across knowledge bases into a shared collection.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="col-name">Collection Name</Label>
              <Input
                id="col-name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError("");
                }}
                placeholder="e.g., Q1 Security Audit Packet"
              />
              {error && <p className="text-xs text-[#DC5B5B]">{error}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="col-desc">Description</Label>
              <Textarea
                id="col-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Purpose of this curated collection..."
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="col-tags">Tags (comma-separated)</Label>
              <Input
                id="col-tags"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label>Select Documents</Label>
              <div className="max-h-36 space-y-1 overflow-y-auto rounded-lg border border-[#E5EAF0] p-2">
                {documents.slice(0, 8).map((doc) => (
                  <label
                    key={doc.id}
                    className="flex cursor-pointer items-center gap-2 rounded px-2 py-1 text-xs hover:bg-[#F5F7FA]"
                  >
                    <input
                      type="checkbox"
                      checked={selectedDocIds.includes(doc.id)}
                      onChange={() => toggleDoc(doc.id)}
                    />
                    <span className="truncate font-medium text-[#182333]">{doc.name}</span>
                  </label>
                ))}
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Create Collection</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(toDelete)}
        onOpenChange={(open) => !open && setToDelete(null)}
        title={`Delete "${toDelete?.name ?? ""}"?`}
        description="This deletes the collection bundle. Underlying documents remain in their knowledge bases."
        onConfirm={() => toDelete && deleteCollection(toDelete.id)}
      />
    </div>
  );
}

