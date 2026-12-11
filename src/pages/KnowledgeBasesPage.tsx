import { useState } from "react";
import {
  Plus,
  Search,
  Database,
  LayoutGrid,
  List,
  Pencil,
  Trash2,
  Lock,
  Globe,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input, Label, Textarea } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { useWorkspace } from "@/context/workspace-context";
import { formatNumber } from "@/lib/utils";
import {
  type AccessVisibility,
  type Department,
  type KnowledgeBase,
} from "@/types/meridian";

const DEPARTMENTS: Department[] = [
  "HR",
  "Engineering",
  "Finance",
  "Operations",
  "Product",
  "Security",
  "Legal",
  "Customer Success",
];

const VISIBILITY_OPTIONS: AccessVisibility[] = [
  "Organization-Wide",
  "Department Only",
  "Restricted",
];

function VisibilityIcon({ visibility }: { visibility: AccessVisibility }) {
  if (visibility === "Organization-Wide")
    return <Globe className="h-3 w-3 text-[#16845B]" aria-hidden="true" />;
  if (visibility === "Department Only")
    return <Building2 className="h-3 w-3 text-[#64748B]" aria-hidden="true" />;
  return <Lock className="h-3 w-3 text-[#D69B35]" aria-hidden="true" />;
}

export function KnowledgeBasesPage() {
  const { knowledgeBases, createKnowledgeBase, updateKnowledgeBase, deleteKnowledgeBase } =
    useWorkspace();

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");

  const [formOpen, setFormOpen] = useState(false);
  const [editingKb, setEditingKb] = useState<KnowledgeBase | null>(null);
  const [deletingKb, setDeletingKb] = useState<KnowledgeBase | null>(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [department, setDepartment] = useState<Department>("Engineering");
  const [visibility, setVisibility] = useState<AccessVisibility>("Department Only");
  const [allowedUsersInput, setAllowedUsersInput] = useState("All Department Members");
  const [formError, setFormError] = useState("");

  const openCreate = () => {
    setEditingKb(null);
    setName("");
    setDescription("");
    setDepartment("Engineering");
    setVisibility("Department Only");
    setAllowedUsersInput("Engineering, Platform SRE");
    setFormError("");
    setFormOpen(true);
  };

  const openEdit = (kb: KnowledgeBase) => {
    setEditingKb(kb);
    setName(kb.name);
    setDescription(kb.description);
    setDepartment(kb.department);
    setVisibility(kb.visibility);
    setAllowedUsersInput(kb.allowedUsers.join(", "));
    setFormError("");
    setFormOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setFormError("Knowledge base name is required.");
      return;
    }
    const allowedUsers = allowedUsersInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (editingKb) {
      updateKnowledgeBase(editingKb.id, {
        name: name.trim(),
        description: description.trim(),
        department,
        visibility,
        allowedUsers,
      });
    } else {
      createKnowledgeBase({
        name,
        description: description || `${department} operational knowledge repository.`,
        department,
        visibility,
        allowedUsers,
      });
    }
    setFormOpen(false);
  };

  const filtered = knowledgeBases.filter((kb) => {
    const matchesSearch =
      kb.name.toLowerCase().includes(search.toLowerCase()) ||
      kb.description.toLowerCase().includes(search.toLowerCase());
    const matchesDept = departmentFilter === "all" || kb.department === departmentFilter;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#182333]">Knowledge Bases</h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Organize your organization&apos;s knowledge into searchable workspaces.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Create Knowledge Base
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-1 flex-wrap items-center gap-3">
            <search className="relative flex-1 min-w-[220px] max-w-sm">
              <label htmlFor="kb-search-input" className="visually-hidden">
                Search knowledge bases
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]"
                aria-hidden="true"
              />
              <Input
                id="kb-search-input"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search knowledge bases..."
                className="pl-8"
              />
            </search>

            <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
              <SelectTrigger className="w-[180px]" aria-label="Filter by department">
                <SelectValue placeholder="All Departments" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {DEPARTMENTS.map((dept) => (
                  <SelectItem key={dept} value={dept}>
                    {dept}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-[#64748B]">{filtered.length} workspaces</span>
            <div className="inline-flex rounded-lg border border-[#E5EAF0] bg-[#F5F7FA] p-0.5">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`rounded-md p-1.5 cursor-pointer ${
                  viewMode === "grid" ? "bg-white text-[#182333] shadow-xs" : "text-[#64748B]"
                }`}
                aria-label="Card grid view"
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`rounded-md p-1.5 cursor-pointer ${
                  viewMode === "table" ? "bg-white text-[#182333] shadow-xs" : "text-[#64748B]"
                }`}
                aria-label="Table view"
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </Card>

      {/* Content */}
      {filtered.length === 0 ? (
        <Card className="p-12 text-center">
          <Database className="mx-auto h-8 w-8 text-[#94A3B8]" aria-hidden="true" />
          <h2 className="mt-3 text-sm font-semibold text-[#182333]">No knowledge bases match</h2>
          <p className="mt-1 text-xs text-[#64748B]">
            Try clearing your department filter or create a new knowledge base.
          </p>
        </Card>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((kb) => (
            <Card key={kb.id} className="flex flex-col justify-between p-5 transition-colors hover:border-[#CBD5E1]">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#111C2D] text-[#B7E4C7]">
                      <Database className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="text-sm font-semibold text-[#182333]">{kb.name}</h2>
                      <span className="text-[11px] font-medium text-[#64748B]">
                        Department: {kb.department}
                      </span>
                    </div>
                  </div>
                  <StatusBadge status={kb.indexingStatus} />
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#64748B] line-clamp-2">
                  {kb.description}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2 rounded-lg border border-[#E5EAF0] bg-[#F5F7FA]/70 p-3">
                  <div>
                    <div className="text-[11px] text-[#64748B]">Documents</div>
                    <div className="mt-0.5 text-sm font-semibold text-[#182333] tabular-nums">
                      {formatNumber(kb.documentCount)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#64748B]">Indexed Chunks</div>
                    <div className="mt-0.5 text-sm font-semibold text-[#182333] tabular-nums">
                      {formatNumber(kb.chunkCount)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#E5EAF0] pt-3">
                <div className="flex items-center gap-1.5 text-[11px] text-[#64748B]">
                  <VisibilityIcon visibility={kb.visibility} />
                  <span>{kb.visibility}</span>
                  <span>·</span>
                  <span>{kb.lastUpdated}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openEdit(kb)}
                    aria-label={`Edit ${kb.name}`}
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setDeletingKb(kb)}
                    aria-label={`Delete ${kb.name}`}
                    className="hover:text-[#DC5B5B]"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="overflow-hidden">
          <div tabIndex={0} role="region" aria-label="Knowledge Bases Table" className="table-scroll-region">
            <table className="w-full text-left text-xs">
              <caption className="visually-hidden">Enterprise knowledge bases directory</caption>
              <thead className="border-b border-[#E5EAF0] bg-[#F5F7FA] text-[#64748B]">
                <tr>
                  <th scope="col" className="px-5 py-3 font-medium">Knowledge Base</th>
                  <th scope="col" className="px-4 py-3 font-medium">Department</th>
                  <th scope="col" className="px-4 py-3 font-medium">Documents</th>
                  <th scope="col" className="px-4 py-3 font-medium">Chunks</th>
                  <th scope="col" className="px-4 py-3 font-medium">Permissions</th>
                  <th scope="col" className="px-4 py-3 font-medium">Status</th>
                  <th scope="col" className="px-4 py-3 font-medium">Updated</th>
                  <th scope="col" className="px-5 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF0]">
                {filtered.map((kb) => (
                  <tr key={kb.id} className="hover:bg-[#F5F7FA]/70">
                    <td className="px-5 py-3 font-semibold text-[#182333]">{kb.name}</td>
                    <td className="px-4 py-3"><Badge variant="outline">{kb.department}</Badge></td>
                    <td className="px-4 py-3 tabular-nums">{formatNumber(kb.documentCount)}</td>
                    <td className="px-4 py-3 tabular-nums">{formatNumber(kb.chunkCount)}</td>
                    <td className="px-4 py-3 text-[#64748B]">{kb.visibility}</td>
                    <td className="px-4 py-3"><StatusBadge status={kb.indexingStatus} /></td>
                    <td className="px-4 py-3 text-[#64748B]">{kb.lastUpdated}</td>
                    <td className="px-5 py-3 text-right">
                      <div className="inline-flex items-center gap-1">
                        <Button variant="ghost" size="sm" onClick={() => openEdit(kb)} aria-label={`Edit ${kb.name}`}>
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => setDeletingKb(kb)} aria-label={`Delete ${kb.name}`}>
                          <Trash2 className="h-3.5 w-3.5 text-[#DC5B5B]" aria-hidden="true" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Create / Edit Modal */}
      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingKb ? "Edit Knowledge Base" : "Create Knowledge Base"}
            </DialogTitle>
            <DialogDescription>
              Configure repository metadata, department ownership, and access permissions.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="kb-name">Name</Label>
              <Input
                id="kb-name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (formError) setFormError("");
                }}
                placeholder="e.g., Platform Reliability & SRE"
                aria-invalid={Boolean(formError)}
                aria-describedby={formError ? "kb-name-error" : undefined}
              />
              {formError && (
                <p id="kb-name-error" className="text-xs text-[#DC5B5B]">
                  {formError}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="kb-desc">Description</Label>
              <Textarea
                id="kb-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what documents and teams belong in this knowledge base..."
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="kb-dept">Department</Label>
                <Select value={department} onValueChange={(v) => setDepartment(v as Department)}>
                  <SelectTrigger id="kb-dept">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {DEPARTMENTS.map((dept) => (
                      <SelectItem key={dept} value={dept}>
                        {dept}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="kb-visibility">Access visibility</Label>
                <Select
                  value={visibility}
                  onValueChange={(v) => setVisibility(v as AccessVisibility)}
                >
                  <SelectTrigger id="kb-visibility">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {VISIBILITY_OPTIONS.map((v) => (
                      <SelectItem key={v} value={v}>
                        {v}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="kb-allowed">Allowed users or groups (comma-separated)</Label>
              <Input
                id="kb-allowed"
                value={allowedUsersInput}
                onChange={(e) => setAllowedUsersInput(e.target.value)}
                placeholder="Engineering, Security, Alex Morgan"
              />
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setFormOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                {editingKb ? "Save Changes" : "Create Knowledge Base"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deletingKb)}
        onOpenChange={(open) => !open && setDeletingKb(null)}
        title={`Delete "${deletingKb?.name ?? ""}"?`}
        description="This removes the knowledge base configuration from your local workspace view. Indexed documents can be reassigned."
        onConfirm={() => deletingKb && deleteKnowledgeBase(deletingKb.id)}
      />
    </div>
  );
}

