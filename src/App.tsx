import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";
import { WorkspaceProvider } from "@/context/workspace-context";
import { AppShell } from "@/components/layout/AppShell";
import { DashboardPage } from "@/pages/DashboardPage";
import { AssistantPage } from "@/pages/AssistantPage";
import { KnowledgeBasesPage } from "@/pages/KnowledgeBasesPage";
import { DocumentsPage } from "@/pages/DocumentsPage";
import { CollectionsPage } from "@/pages/CollectionsPage";
import { SearchExplorerPage } from "@/pages/SearchExplorerPage";
import { AnalyticsPage } from "@/pages/AnalyticsPage";
import { EvaluationPage } from "@/pages/EvaluationPage";
import { TeamPage } from "@/pages/TeamPage";
import { SettingsPage } from "@/pages/SettingsPage";

export function App() {
  return (
    <BrowserRouter>
      <WorkspaceProvider>
        <AppShell>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/assistant" element={<AssistantPage />} />
            <Route path="/knowledge-bases" element={<KnowledgeBasesPage />} />
            <Route path="/documents" element={<DocumentsPage />} />
            <Route path="/collections" element={<CollectionsPage />} />
            <Route path="/search" element={<SearchExplorerPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/evaluation" element={<EvaluationPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </AppShell>
        <Toaster richColors position="top-right" />
      </WorkspaceProvider>
    </BrowserRouter>
  );
}

export default App;

