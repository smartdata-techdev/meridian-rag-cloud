import { useState } from "react";
import { Save, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch, Slider } from "@/components/ui/controls";
import { INITIAL_SETTINGS } from "@/data/mock-data";
import { useWorkspace } from "@/context/workspace-context";
import { type AccessVisibility, type SearchMode, type WorkspaceSettings } from "@/types/meridian";

export function SettingsPage() {
  const { settings, saveSettings } = useWorkspace();
  const [draft, setDraft] = useState<WorkspaceSettings>(settings);

  const updateField = <K extends keyof WorkspaceSettings>(key: K, value: WorkspaceSettings[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = (sectionName: string) => {
    saveSettings(draft);
    void sectionName;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#182333]">Settings</h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Configure workspace governance, document ingestion, retrieval tuning, and security.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => {
              setDraft(INITIAL_SETTINGS);
              saveSettings(INITIAL_SETTINGS);
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Defaults
          </Button>
          <Button onClick={() => saveSettings(draft)}>
            <Save className="h-3.5 w-3.5" aria-hidden="true" />
            Save All Settings
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* 1. General Workspace Settings */}
        <Card>
          <CardHeader>
            <CardTitle>General Workspace Settings</CardTitle>
            <CardDescription>Organization identity, tenant slug, and audit retention</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="set-ws-name">Workspace Name</Label>
              <Input
                id="set-ws-name"
                value={draft.workspaceName}
                onChange={(e) => updateField("workspaceName", e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="set-ws-slug">Workspace Slug</Label>
                <Input
                  id="set-ws-slug"
                  value={draft.workspaceSlug}
                  onChange={(e) => updateField("workspaceSlug", e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="set-domain">Primary Domain</Label>
                <Input
                  id="set-domain"
                  value={draft.primaryDomain}
                  onChange={(e) => updateField("primaryDomain", e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="set-retention">Query Log Retention (Days)</Label>
              <Input
                id="set-retention"
                type="number"
                value={draft.retentionDays}
                onChange={(e) => updateField("retentionDays", Number(e.target.value) || 365)}
              />
            </div>
            <div className="flex justify-end pt-1">
              <Button size="sm" variant="outline" onClick={() => handleSave("General")}>
                Save General
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* 2. Knowledge Base Defaults */}
        <Card>
          <CardHeader>
            <CardTitle>Knowledge Base Defaults</CardTitle>
            <CardDescription>Default visibility and ingestion automation for new spaces</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="set-vis">Default Access Visibility</Label>
              <Select
                value={draft.defaultVisibility}
                onValueChange={(v) => updateField("defaultVisibility", v as AccessVisibility)}
              >
                <SelectTrigger id="set-vis">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Organization-Wide">Organization-Wide</SelectItem>
                  <SelectItem value="Department Only">Department Only</SelectItem>
                  <SelectItem value="Restricted">Restricted</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-[#E5EAF0] bg-[#F5F7FA]/60 p-3">
              <div>
                <div className="text-xs font-semibold text-[#182333]">Auto-Index New Uploads</div>
                <div className="text-[11px] text-[#64748B]">
                  Automatically trigger parsing and chunking when files are uploaded
                </div>
              </div>
              <Switch
                checked={draft.autoIndexNewUploads}
                onCheckedChange={(v) => updateField("autoIndexNewUploads", v)}
                aria-label="Auto-Index New Uploads"
              />
            </div>

            <div className="flex justify-end pt-1">
              <Button size="sm" variant="outline" onClick={() => handleSave("Knowledge Base")}>
                Save KB Defaults
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* 3. Document Processing Preferences */}
        <Card>
          <CardHeader>
            <CardTitle>Document Processing Preferences</CardTitle>
            <CardDescription>Chunk sizing, overlap window, and OCR extraction controls</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="set-chunk-size">Target Chunk Size (tokens)</Label>
                <Input
                  id="set-chunk-size"
                  type="number"
                  value={draft.chunkSize}
                  onChange={(e) => updateField("chunkSize", Number(e.target.value) || 512)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="set-overlap">Chunk Overlap (tokens)</Label>
                <Input
                  id="set-overlap"
                  type="number"
                  value={draft.chunkOverlap}
                  onChange={(e) => updateField("chunkOverlap", Number(e.target.value) || 64)}
                />
              </div>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-[#E5EAF0] bg-[#F5F7FA]/60 p-3">
              <div>
                <div className="text-xs font-semibold text-[#182333]">High-Resolution OCR</div>
                <div className="text-[11px] text-[#64748B]">
                  Extract text from scanned PDFs and embedded diagrams
                </div>
              </div>
              <Switch
                checked={draft.ocrEnabled}
                onCheckedChange={(v) => updateField("ocrEnabled", v)}
                aria-label="High-Resolution OCR"
              />
            </div>

            <div className="flex justify-end pt-1">
              <Button size="sm" variant="outline" onClick={() => handleSave("Processing")}>
                Save Processing
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* 4. Retrieval Configuration */}
        <Card>
          <CardHeader>
            <CardTitle>Retrieval Configuration</CardTitle>
            <CardDescription>Default search algorithm, Top-K window, and reranking</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="set-search-mode">Default Search Mode</Label>
                <Select
                  value={draft.defaultSearchMode}
                  onValueChange={(v) => updateField("defaultSearchMode", v as SearchMode)}
                >
                  <SelectTrigger id="set-search-mode">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Hybrid Search">Hybrid Search</SelectItem>
                    <SelectItem value="Semantic Search">Semantic Search</SelectItem>
                    <SelectItem value="Keyword Search">Keyword Search</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="set-topk">Default Top K Chunks</Label>
                <Input
                  id="set-topk"
                  type="number"
                  value={draft.topKDefault}
                  onChange={(e) => updateField("topKDefault", Number(e.target.value) || 8)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <Label>Minimum Relevance Threshold</Label>
                <span className="text-xs font-semibold tabular-nums">
                  {draft.minRelevanceScore.toFixed(2)}
                </span>
              </div>
              <Slider
                value={[draft.minRelevanceScore]}
                min={0.4}
                max={0.95}
                step={0.02}
                onValueChange={([v]) => updateField("minRelevanceScore", v)}
                aria-label="Minimum relevance threshold"
              />
            </div>

            <div className="flex items-center justify-between rounded-lg border border-[#E5EAF0] bg-[#F5F7FA]/60 p-3">
              <div>
                <div className="text-xs font-semibold text-[#182333]">Cross-Encoder Reranking</div>
                <div className="text-[11px] text-[#64748B]">
                  Re-score candidate chunks before answer synthesis
                </div>
              </div>
              <Switch
                checked={draft.rerankingEnabled}
                onCheckedChange={(v) => updateField("rerankingEnabled", v)}
                aria-label="Cross-Encoder Reranking"
              />
            </div>

            <div className="flex justify-end pt-1">
              <Button size="sm" variant="outline" onClick={() => handleSave("Retrieval")}>
                Save Retrieval
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* 5. AI Generation Settings */}
        <Card>
          <CardHeader>
            <CardTitle>AI Generation Settings</CardTitle>
            <CardDescription>Synthesis model profile, temperature, and citation strictness</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="set-model">Enterprise Model Profile (Demo)</Label>
              <Select
                value={draft.aiModel}
                onValueChange={(v) => updateField("aiModel", v)}
              >
                <SelectTrigger id="set-model">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Meridian-Enterprise-v3.2">Meridian-Enterprise-v3.2 (Balanced)</SelectItem>
                  <SelectItem value="Meridian-Strict-Compliance">Meridian-Strict-Compliance</SelectItem>
                  <SelectItem value="Meridian-Fast-Search">Meridian-Fast-Search</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <Label>Response Temperature</Label>
                <span className="text-xs font-semibold tabular-nums">
                  {draft.temperature.toFixed(2)}
                </span>
              </div>
              <Slider
                value={[draft.temperature]}
                min={0}
                max={0.8}
                step={0.05}
                onValueChange={([v]) => updateField("temperature", v)}
                aria-label="Response temperature"
              />
            </div>

            <div className="flex items-center justify-between rounded-lg border border-[#E5EAF0] bg-[#F5F7FA]/60 p-3">
              <div>
                <div className="text-xs font-semibold text-[#182333]">Enforce Grounded Citations</div>
                <div className="text-[11px] text-[#64748B]">
                  Require inline source citations for every factual claim
                </div>
              </div>
              <Switch
                checked={draft.strictCitations}
                onCheckedChange={(v) => updateField("strictCitations", v)}
                aria-label="Enforce Grounded Citations"
              />
            </div>

            <div className="flex justify-end pt-1">
              <Button size="sm" variant="outline" onClick={() => handleSave("AI Generation")}>
                Save AI Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* 6. Security & Access */}
        <Card>
          <CardHeader>
            <CardTitle>Security &amp; Access</CardTitle>
            <CardDescription>Enterprise SSO enforcement, audit trails, and PII protection</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between rounded-lg border border-[#E5EAF0] bg-[#F5F7FA]/60 p-3">
              <div>
                <div className="text-xs font-semibold text-[#182333]">Require SAML 2.0 SSO</div>
                <div className="text-[11px] text-[#64748B]">
                  Enforce Okta / Azure AD authentication across workspace members
                </div>
              </div>
              <Switch
                checked={draft.ssoRequired}
                onCheckedChange={(v) => updateField("ssoRequired", v)}
                aria-label="Require SAML 2.0 SSO"
              />
            </div>

            <div className="flex items-center justify-between rounded-lg border border-[#E5EAF0] bg-[#F5F7FA]/60 p-3">
              <div>
                <div className="text-xs font-semibold text-[#182333]">Immutable Audit Logging</div>
                <div className="text-[11px] text-[#64748B]">
                  Record all queries, document reads, and permission modifications
                </div>
              </div>
              <Switch
                checked={draft.auditLoggingEnabled}
                onCheckedChange={(v) => updateField("auditLoggingEnabled", v)}
                aria-label="Immutable Audit Logging"
              />
            </div>

            <div className="flex items-center justify-between rounded-lg border border-[#E5EAF0] bg-[#F5F7FA]/60 p-3">
              <div>
                <div className="text-xs font-semibold text-[#182333]">Automatic PII Redaction</div>
                <div className="text-[11px] text-[#64748B]">
                  Mask SSNs, payment tokens, and personal phone numbers during indexing
                </div>
              </div>
              <Switch
                checked={draft.piiRedactionEnabled}
                onCheckedChange={(v) => updateField("piiRedactionEnabled", v)}
                aria-label="Automatic PII Redaction"
              />
            </div>

            <div className="flex justify-end pt-2">
              <Button size="sm" variant="outline" onClick={() => handleSave("Security")}>
                Save Security
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

