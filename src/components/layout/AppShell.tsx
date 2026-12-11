import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { MessageSquareText } from "lucide-react";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopHeader } from "@/components/layout/TopHeader";
import { HelpModal } from "@/components/layout/HelpModal";
import { DocumentPreviewModal } from "@/components/shared/DocumentPreviewModal";
import { UploadDocumentsModal } from "@/components/shared/UploadDocumentsModal";
import { cn } from "@/lib/utils";

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "Dashboard | Meridian RAG Cloud — Enterprise Knowledge Cloud",
  "/assistant": "AI Assistant | Meridian RAG Cloud — Enterprise Knowledge Cloud",
  "/knowledge-bases": "Knowledge Bases | Meridian RAG Cloud — Enterprise Knowledge Cloud",
  "/documents": "Documents | Meridian RAG Cloud — Enterprise Knowledge Cloud",
  "/collections": "Collections | Meridian RAG Cloud — Enterprise Knowledge Cloud",
  "/search": "Search Explorer | Meridian RAG Cloud — Enterprise Knowledge Cloud",
  "/analytics": "RAG Analytics | Meridian RAG Cloud — Enterprise Knowledge Cloud",
  "/evaluation": "Evaluation Center | Meridian RAG Cloud — Enterprise Knowledge Cloud",
  "/team": "Team & Access | Meridian RAG Cloud — Enterprise Knowledge Cloud",
  "/settings": "Settings | Meridian RAG Cloud — Enterprise Knowledge Cloud",
};

export function AppShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = PAGE_TITLES[pathname] ?? "Meridian RAG Cloud — Enterprise Knowledge Cloud";
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182333]">
      <a href="#main-content" className="skip-link visually-hidden focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#111C2D] focus:px-3 focus:py-2 focus:text-xs focus:text-white">
        Skip to main content
      </a>

      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((c) => !c)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div
        className={cn(
          "flex min-h-screen flex-col transition-all duration-200",
          collapsed ? "lg:pl-[72px]" : "lg:pl-[260px]",
        )}
      >
        <TopHeader onOpenMobile={() => setMobileOpen(true)} />
        <main id="main-content" tabIndex={-1} className="flex-1 p-4 sm:p-6 lg:p-8 focus:outline-none">
          <div className="mx-auto max-w-[1440px]">{children}</div>
        </main>
      </div>

      <UploadDocumentsModal />
      <DocumentPreviewModal />
      <HelpModal />

      {pathname !== "/assistant" && (
        <Link
          to="/assistant"
          aria-label="Open Meridian RAG Cloud Assistant"
          title="Open Meridian RAG Cloud Assistant"
          className="fixed bottom-6 right-6 z-40 inline-flex h-12 items-center gap-2.5 rounded-full border border-[#1B2B40] bg-[#111C2D] px-4 text-white shadow-[0_8px_24px_rgba(17,28,45,0.22)] transition-all hover:bg-[#1B2B40] hover:shadow-[0_10px_28px_rgba(17,28,45,0.28)]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#B7E4C7] text-[#111C2D]">
            <MessageSquareText className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="hidden text-xs font-semibold tracking-tight sm:inline">
            Meridian RAG Cloud
          </span>
        </Link>
      )}
    </div>
  );
}

