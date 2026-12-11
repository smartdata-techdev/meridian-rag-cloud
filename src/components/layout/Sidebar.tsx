import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  MessageSquareText,
  Database,
  FileText,
  FolderKanban,
  Search,
  BarChart3,
  CheckSquare,
  Users,
  Settings,
  HelpCircle,
  ChevronsUpDown,
  ChevronLeft,
  Check,
  X,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { WORKSPACE_OPTIONS } from "@/data/mock-data";
import { useWorkspace } from "@/context/workspace-context";
import { cn } from "@/lib/utils";

const NAV_GROUPS = [
  {
    label: "OVERVIEW",
    items: [
      { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { to: "/assistant", label: "AI Assistant", icon: MessageSquareText },
    ],
  },
  {
    label: "KNOWLEDGE MANAGEMENT",
    items: [
      { to: "/knowledge-bases", label: "Knowledge Bases", icon: Database },
      { to: "/documents", label: "Documents", icon: FileText },
      { to: "/collections", label: "Collections", icon: FolderKanban },
    ],
  },
  {
    label: "INTELLIGENCE",
    items: [
      { to: "/search", label: "Search Explorer", icon: Search },
      { to: "/analytics", label: "RAG Analytics", icon: BarChart3 },
      { to: "/evaluation", label: "Evaluation Center", icon: CheckSquare },
    ],
  },
  {
    label: "ADMINISTRATION",
    items: [
      { to: "/team", label: "Team & Access", icon: Users },
      { to: "/settings", label: "Settings", icon: Settings },
    ],
  },
] as const;

function MeridianLogoIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M12 3L3 7.5L12 12L21 7.5L12 3Z" fill="#B7E4C7" />
      <path
        d="M3 12L12 16.5L21 12"
        stroke="#B7E4C7"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
      <path
        d="M3 16.5L12 21L21 16.5"
        stroke="#B7E4C7"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.55"
      />
    </svg>
  );
}

export function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}) {
  const { pathname } = useLocation();
  const { workspaceId, setWorkspaceId, setHelpModalOpen } = useWorkspace();
  const activeWs = WORKSPACE_OPTIONS.find((w) => w.id === workspaceId) ?? WORKSPACE_OPTIONS[0];

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#111C2D]/50 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Primary Sidebar"
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col bg-[#111C2D] text-white transition-all duration-200 border-r border-[#1B2B40]",
          collapsed ? "lg:w-[72px]" : "lg:w-[260px]",
          "w-[260px]",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between border-b border-[#1B2B40] px-4">
          <Link
            to="/dashboard"
            onClick={onCloseMobile}
            className="flex min-w-0 items-center gap-3 rounded-md focus-visible:outline-white"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1B2B40] border border-white/10">
              <MeridianLogoIcon />
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <div className="truncate text-xs font-bold tracking-[0.06em] text-white">MERIDIAN RAG CLOUD</div>
                <div className="truncate text-[9px] font-medium tracking-[0.12em] text-[#B7E4C7]/90">
                  ENTERPRISE KNOWLEDGE CLOUD
                </div>
              </div>
            )}
          </Link>

          <button
            type="button"
            onClick={onToggleCollapse}
            className="hidden h-7 w-7 items-center justify-center rounded-md text-[#94A3B8] hover:bg-[#1B2B40] hover:text-white lg:flex cursor-pointer"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <ChevronLeft
              className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            className="flex h-7 w-7 items-center justify-center rounded-md text-[#94A3B8] hover:bg-[#1B2B40] hover:text-white lg:hidden"
            aria-label="Close navigation drawer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Workspace Selector */}
        {!collapsed && (
          <div className="border-b border-[#1B2B40] px-3 py-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#1B2B40] px-3 py-2 text-left transition-colors hover:border-[#B7E4C7]/40 cursor-pointer"
                  aria-label="Select workspace"
                >
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold text-white">{activeWs.name}</div>
                    <div className="truncate text-[11px] text-[#94A3B8]">{activeWs.tier}</div>
                  </div>
                  <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" aria-hidden="true" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-[232px]">
                <DropdownMenuLabel>Switch Workspace</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {WORKSPACE_OPTIONS.map((ws) => (
                  <DropdownMenuItem
                    key={ws.id}
                    onClick={() => setWorkspaceId(ws.id)}
                    className="justify-between"
                  >
                    <div>
                      <div className="font-medium text-[#182333]">{ws.name}</div>
                      <div className="text-[11px] text-[#64748B]">{ws.tier}</div>
                    </div>
                    {ws.id === workspaceId && (
                      <Check className="h-3.5 w-3.5 text-[#16845B]" aria-hidden="true" />
                    )}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}

        {/* Navigation Groups */}
        <nav aria-label="Main Navigation" className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              {!collapsed && (
                <div className="mb-1.5 px-2.5 text-[10px] font-semibold tracking-[0.12em] text-[#64748B]">
                  {group.label}
                </div>
              )}
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
                  const Icon = item.icon;
                  return (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        onClick={onCloseMobile}
                        title={collapsed ? item.label : undefined}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "group relative flex items-center gap-3 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors",
                          collapsed && "justify-center px-0",
                          active
                            ? "bg-[#1B2B40] text-white"
                            : "text-[#CBD5E1]/80 hover:bg-[#1B2B40]/60 hover:text-white",
                        )}
                      >
                        {active && (
                          <span
                            className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r bg-[#B7E4C7]"
                            aria-hidden="true"
                          />
                        )}
                        <Icon
                          className={cn(
                            "h-4 w-4 shrink-0",
                            active ? "text-[#B7E4C7]" : "text-[#94A3B8] group-hover:text-white",
                          )}
                          aria-hidden="true"
                        />
                        {!collapsed && <span className="truncate">{item.label}</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-[#1B2B40] p-3 space-y-2">
          <button
            type="button"
            onClick={() => setHelpModalOpen(true)}
            title={collapsed ? "Help & Support" : undefined}
            className={cn(
              "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-[#CBD5E1]/85 hover:bg-[#1B2B40] hover:text-white transition-colors cursor-pointer",
              collapsed && "justify-center px-0",
            )}
          >
            <HelpCircle className="h-4 w-4 shrink-0 text-[#94A3B8]" aria-hidden="true" />
            {!collapsed && <span>Help & Support</span>}
          </button>

          <div
            className={cn(
              "flex items-center gap-2.5 rounded-lg bg-[#1B2B40]/70 p-2",
              collapsed && "justify-center",
            )}
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#B7E4C7] text-xs font-semibold text-[#111C2D]">
              AM
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <div className="truncate text-xs font-semibold text-white">Alex Morgan</div>
                <div className="truncate text-[11px] text-[#94A3B8]">Workspace Administrator</div>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}

