import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Search,
  Bell,
  HelpCircle,
  Menu,
  ChevronRight,
  FileText,
  Database,
  CheckCheck,
  Settings,
  Users,
  LogOut,
} from "lucide-react";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useWorkspace } from "@/context/workspace-context";
import { WORKSPACE_OPTIONS } from "@/data/mock-data";

const ROUTE_TITLES: Record<string, { section: string; page: string }> = {
  "/dashboard": { section: "Overview", page: "Dashboard" },
  "/assistant": { section: "Overview", page: "AI Assistant" },
  "/knowledge-bases": { section: "Knowledge Management", page: "Knowledge Bases" },
  "/documents": { section: "Knowledge Management", page: "Documents" },
  "/collections": { section: "Knowledge Management", page: "Collections" },
  "/search": { section: "Intelligence", page: "Search Explorer" },
  "/analytics": { section: "Intelligence", page: "RAG Analytics" },
  "/evaluation": { section: "Intelligence", page: "Evaluation Center" },
  "/team": { section: "Administration", page: "Team & Access" },
  "/settings": { section: "Administration", page: "Settings" },
};

export function TopHeader({ onOpenMobile }: { onOpenMobile: () => void }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const {
    workspaceId,
    documents,
    knowledgeBases,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    setHelpModalOpen,
    openDocumentPreview,
  } = useWorkspace();

  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const activeWs = WORKSPACE_OPTIONS.find((w) => w.id === workspaceId) ?? WORKSPACE_OPTIONS[0];
  const crumb = ROUTE_TITLES[pathname] ?? { section: "Workspace", page: "Dashboard" };
  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const qLower = query.trim().toLowerCase();
  const matchedDocs = qLower
    ? documents.filter((d) => d.name.toLowerCase().includes(qLower)).slice(0, 4)
    : [];
  const matchedKbs = qLower
    ? knowledgeBases.filter((kb) => kb.name.toLowerCase().includes(qLower)).slice(0, 3)
    : [];

  const handleGlobalSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setSearchFocused(false);
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-[#E5EAF0] bg-white px-4 lg:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobile}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5EAF0] text-[#182333] hover:bg-[#F5F7FA] lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-1.5 text-xs">
          <Link to="/dashboard" className="font-medium text-[#64748B] hover:text-[#182333]">
            {activeWs.name}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
          <span className="text-[#64748B]">{crumb.section}</span>
          <ChevronRight className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
          <span className="font-semibold text-[#182333]">{crumb.page}</span>
        </nav>
      </div>

      <div className="flex flex-1 items-center justify-end gap-2.5 sm:max-w-xl">
        {/* Global Search */}
        <search className="relative flex-1 max-w-sm">
          <form onSubmit={handleGlobalSearchSubmit}>
            <label htmlFor="global-enterprise-search" className="visually-hidden">
              Search documents, knowledge bases, and policies
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              id="global-enterprise-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
              placeholder="Search knowledge... (Ctrl+K)"
              className="h-9 w-full rounded-lg border border-[#E5EAF0] bg-[#F5F7FA] pl-8 pr-3 text-xs text-[#182333] placeholder:text-[#64748B] focus:border-[#111C2D] focus:bg-white"
            />
          </form>

          {searchFocused && qLower.length > 0 && (
            <div className="absolute left-0 right-0 top-11 z-50 rounded-[10px] border border-[#E5EAF0] bg-white p-2 shadow-lg">
              {matchedDocs.length === 0 && matchedKbs.length === 0 ? (
                <div className="p-3 text-center text-xs text-[#64748B]">
                  Press <span className="font-medium text-[#182333]">Enter</span> to run semantic
                  search in Search Explorer
                </div>
              ) : (
                <div className="space-y-2">
                  {matchedDocs.length > 0 && (
                    <div>
                      <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                        Documents
                      </div>
                      {matchedDocs.map((doc) => (
                        <button
                          key={doc.id}
                          type="button"
                          onMouseDown={() => {
                            openDocumentPreview(doc.id, doc.pages[0]?.pageNumber ?? 1);
                            setQuery("");
                          }}
                          className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs hover:bg-[#F5F7FA]"
                        >
                          <FileText className="h-3.5 w-3.5 shrink-0 text-[#111C2D]" aria-hidden="true" />
                          <span className="flex-1 truncate font-medium text-[#182333]">
                            {doc.name}
                          </span>
                          <span className="text-[11px] text-[#64748B]">{doc.knowledgeBaseName}</span>
                        </button>
                      ))}
                    </div>
                  )}
                  {matchedKbs.length > 0 && (
                    <div>
                      <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                        Knowledge Bases
                      </div>
                      {matchedKbs.map((kb) => (
                        <button
                          key={kb.id}
                          type="button"
                          onMouseDown={() => {
                            navigate("/knowledge-bases");
                            setQuery("");
                          }}
                          className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs hover:bg-[#F5F7FA]"
                        >
                          <Database className="h-3.5 w-3.5 shrink-0 text-[#16845B]" aria-hidden="true" />
                          <span className="flex-1 truncate font-medium text-[#182333]">
                            {kb.name}
                          </span>
                          <span className="text-[11px] text-[#64748B]">
                            {kb.documentCount} docs
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </search>

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5EAF0] bg-white text-[#64748B] hover:bg-[#F5F7FA] hover:text-[#182333] cursor-pointer"
              aria-label={`Notifications (${unreadCount} unread)`}
            >
              <Bell className="h-4 w-4" aria-hidden="true" />
              {unreadCount > 0 && (
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#16845B]" />
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 p-0">
            <div className="flex items-center justify-between border-b border-[#E5EAF0] px-3 py-2.5">
              <span className="text-xs font-semibold text-[#182333]">
                Notifications ({unreadCount})
              </span>
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllNotificationsRead}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#16845B] hover:underline"
                >
                  <CheckCheck className="h-3 w-3" aria-hidden="true" />
                  Mark all read
                </button>
              )}
            </div>
            <div className="max-h-72 divide-y divide-[#E5EAF0] overflow-y-auto">
              {notifications.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => markNotificationRead(n.id)}
                  className="flex w-full items-start gap-2.5 px-3 py-2.5 text-left hover:bg-[#F5F7FA]"
                >
                  <span
                    className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                      n.read
                        ? "bg-transparent"
                        : n.type === "warning"
                          ? "bg-[#D69B35]"
                          : "bg-[#16845B]"
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-[#182333]">{n.title}</p>
                    <p className="mt-0.5 text-[11px] text-[#64748B]">{n.detail}</p>
                    <p className="mt-1 text-[10px] text-[#94A3B8]">{n.time}</p>
                  </div>
                </button>
              ))}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Help Button */}
        <button
          type="button"
          onClick={() => setHelpModalOpen(true)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5EAF0] bg-white text-[#64748B] hover:bg-[#F5F7FA] hover:text-[#182333] cursor-pointer"
          aria-label="Help and documentation"
        >
          <HelpCircle className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Profile Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex h-9 items-center gap-2 rounded-lg border border-[#E5EAF0] bg-white px-2.5 text-xs font-medium text-[#182333] hover:bg-[#F5F7FA] cursor-pointer"
              aria-label="Account menu"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#111C2D] text-[10px] font-semibold text-[#B7E4C7]">
                AM
              </span>
              <span className="hidden md:inline">Alex Morgan</span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="font-semibold text-[#182333]">Alex Morgan</div>
              <div className="text-[11px] font-normal text-[#64748B]">
                alex.morgan@acmetech.io
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => navigate("/settings")}>
              <Settings className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
              Workspace Settings
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => navigate("/team")}>
              <Users className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
              Team & Access
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => toast.info("Signed in as Alex Morgan (Demo Enterprise Session)")}
            >
              <LogOut className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

