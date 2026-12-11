import { useState } from "react";
import { UserPlus, Search, Shield, Trash2, Pencil } from "lucide-react";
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
import { type Department, type TeamMember, type TeamRole } from "@/types/meridian";

const ROLES: TeamRole[] = ["Admin", "Knowledge Manager", "Editor", "Viewer"];
const DEPARTMENTS: Department[] = [
  "Operations",
  "Engineering",
  "Security",
  "Finance",
  "HR",
  "Legal",
  "Product",
  "Customer Success",
];

export function TeamPage() {
  const { teamMembers, inviteMember, updateMemberRole, removeMember } = useWorkspace();

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteName, setInviteName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteDept, setInviteDept] = useState<Department>("Engineering");
  const [inviteRole, setInviteRole] = useState<TeamRole>("Editor");
  const [inviteError, setInviteError] = useState("");

  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [nextRole, setNextRole] = useState<TeamRole>("Editor");
  const [removingMember, setRemovingMember] = useState<TeamMember | null>(null);

  const filtered = teamMembers.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase()) ||
      m.department.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === "all" || m.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim() || !inviteEmail.includes("@")) {
      setInviteError("Please enter a valid full name and corporate email address.");
      return;
    }
    inviteMember({
      name: inviteName,
      email: inviteEmail,
      department: inviteDept,
      role: inviteRole,
    });
    setInviteName("");
    setInviteEmail("");
    setInviteError("");
    setInviteOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#182333]">Team &amp; Access</h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Manage workspace members, RBAC roles, and department permissions.
          </p>
        </div>
        <Button onClick={() => setInviteOpen(true)}>
          <UserPlus className="h-4 w-4" aria-hidden="true" />
          Invite Member
        </Button>
      </div>

      <Card className="p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 flex-wrap items-center gap-3">
            <search className="relative flex-1 min-w-[220px] max-w-sm">
              <label htmlFor="team-search" className="visually-hidden">
                Search team members
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]"
                aria-hidden="true"
              />
              <Input
                id="team-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, email, or department..."
                className="pl-8"
              />
            </search>

            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-[180px]" aria-label="Filter by role">
                <SelectValue placeholder="All Roles" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                {ROLES.map((r) => (
                  <SelectItem key={r} value={r}>
                    {r}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <span className="text-xs text-[#64748B]">{filtered.length} members</span>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div tabIndex={0} role="region" aria-label="Team Members Table" className="table-scroll-region">
          <table className="w-full text-left text-xs">
            <caption className="visually-hidden">
              Workspace team members, roles, departments, and status
            </caption>
            <thead className="border-b border-[#E5EAF0] bg-[#F5F7FA] text-[#64748B]">
              <tr>
                <th scope="col" className="px-5 py-3 font-medium">Name</th>
                <th scope="col" className="px-4 py-3 font-medium">Email</th>
                <th scope="col" className="px-4 py-3 font-medium">Department</th>
                <th scope="col" className="px-4 py-3 font-medium">Role</th>
                <th scope="col" className="px-4 py-3 font-medium">Status</th>
                <th scope="col" className="px-4 py-3 font-medium">Last Active</th>
                <th scope="col" className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5EAF0]">
              {filtered.map((member) => (
                <tr key={member.id} className="hover:bg-[#F5F7FA]/75">
                  <td className="px-5 py-3 font-semibold text-[#182333]">{member.name}</td>
                  <td className="px-4 py-3 text-[#64748B]">{member.email}</td>
                  <td className="px-4 py-3">
                    <Badge variant="outline">{member.department}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={member.role === "Admin" ? "navy" : "default"}>
                      <Shield className="h-3 w-3" aria-hidden="true" />
                      {member.role}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={member.status} />
                  </td>
                  <td className="px-4 py-3 text-[#64748B]">{member.lastActive}</td>
                  <td className="px-5 py-3 text-right">
                    <div className="inline-flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setEditingMember(member);
                          setNextRole(member.role);
                        }}
                        aria-label={`Edit role for ${member.name}`}
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        Edit Role
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        disabled={member.email === "alex.morgan@acmetech.io"}
                        onClick={() => setRemovingMember(member)}
                        aria-label={`Remove ${member.name}`}
                      >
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

      {/* Invite Modal */}
      <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Invite Team Member</DialogTitle>
            <DialogDescription>
              Grant access to Acme Technologies Enterprise Workspace.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleInviteSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="invite-name">Full Name</Label>
              <Input
                id="invite-name"
                value={inviteName}
                onChange={(e) => {
                  setInviteName(e.target.value);
                  if (inviteError) setInviteError("");
                }}
                placeholder="e.g., Maya Lin"
                autoComplete="name"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="invite-email">Corporate Email</Label>
              <Input
                id="invite-email"
                type="email"
                value={inviteEmail}
                onChange={(e) => {
                  setInviteEmail(e.target.value);
                  if (inviteError) setInviteError("");
                }}
                placeholder="maya.lin@acmetech.io"
                autoComplete="email"
              />
              {inviteError && <p className="text-xs text-[#DC5B5B]">{inviteError}</p>}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="invite-dept">Department</Label>
                <Select value={inviteDept} onValueChange={(v) => setInviteDept(v as Department)}>
                  <SelectTrigger id="invite-dept">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {DEPARTMENTS.map((d) => (
                      <SelectItem key={d} value={d}>
                        {d}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="invite-role">Role</Label>
                <Select value={inviteRole} onValueChange={(v) => setInviteRole(v as TeamRole)}>
                  <SelectTrigger id="invite-role">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ROLES.map((r) => (
                      <SelectItem key={r} value={r}>
                        {r}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setInviteOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Send Invitation</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Role Dialog */}
      <Dialog open={Boolean(editingMember)} onOpenChange={(open) => !open && setEditingMember(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Edit Member Role</DialogTitle>
            <DialogDescription>
              Update permissions for {editingMember?.name} ({editingMember?.email}).
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor="edit-member-role">Assigned Role</Label>
            <Select value={nextRole} onValueChange={(v) => setNextRole(v as TeamRole)}>
              <SelectTrigger id="edit-member-role">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ROLES.map((r) => (
                  <SelectItem key={r} value={r}>
                    {r}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingMember(null)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (editingMember) updateMemberRole(editingMember.id, nextRole);
                setEditingMember(null);
              }}
            >
              Update Role
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(removingMember)}
        onOpenChange={(open) => !open && setRemovingMember(null)}
        title={`Remove ${removingMember?.name ?? ""}?`}
        description="This member will immediately lose access to all enterprise knowledge bases."
        confirmLabel="Remove Member"
        onConfirm={() => removingMember && removeMember(removingMember.id)}
      />
    </div>
  );
}

