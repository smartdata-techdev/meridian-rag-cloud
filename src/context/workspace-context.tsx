import React, { createContext, useContext, useEffect, useState } from "react";
import { toast } from "sonner";
import {
  INITIAL_COLLECTIONS,
  INITIAL_CONVERSATIONS,
  INITIAL_DOCUMENTS,
  INITIAL_EVALUATION_CASES,
  INITIAL_KNOWLEDGE_BASES,
  INITIAL_NOTIFICATIONS,
  INITIAL_SETTINGS,
  INITIAL_TEAM_MEMBERS,
  WORKSPACE_OPTIONS,
} from "@/data/mock-data";
import {
  type AccessVisibility,
  type ChatMessage,
  type CitationSource,
  type Conversation,
  type Department,
  type DocumentCollection,
  type DocumentRecord,
  type EvaluationCase,
  type FileType,
  type KnowledgeBase,
  type NotificationItem,
  type SearchMode,
  type TeamMember,
  type TeamRole,
  type WorkspaceSettings,
} from "@/types/meridian";

const STORAGE_KEY = "meridian_enterprise_state_v1";

interface PersistedState {
  workspaceId: string;
  knowledgeBases: KnowledgeBase[];
  documents: DocumentRecord[];
  collections: DocumentCollection[];
  conversations: Conversation[];
  activeConversationId: string;
  evaluationCases: EvaluationCase[];
  lastEvaluationRun: string;
  teamMembers: TeamMember[];
  notifications: NotificationItem[];
  settings: WorkspaceSettings;
  extraQueryCount: number;
}

function getDefaultState(): PersistedState {
  return {
    workspaceId: WORKSPACE_OPTIONS[0].id,
    knowledgeBases: INITIAL_KNOWLEDGE_BASES,
    documents: INITIAL_DOCUMENTS,
    collections: INITIAL_COLLECTIONS,
    conversations: INITIAL_CONVERSATIONS,
    activeConversationId: INITIAL_CONVERSATIONS[0].id,
    evaluationCases: INITIAL_EVALUATION_CASES,
    lastEvaluationRun: "Dec 11, 2026 at 09:42 UTC",
    teamMembers: INITIAL_TEAM_MEMBERS,
    notifications: INITIAL_NOTIFICATIONS,
    settings: INITIAL_SETTINGS,
    extraQueryCount: 0,
  };
}

function loadState(): PersistedState {
  if (typeof window === "undefined") return getDefaultState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const defaults = getDefaultState();
    return {
      ...defaults,
      ...parsed,
      settings: { ...defaults.settings, ...(parsed.settings ?? {}) },
    };
  } catch {
    return getDefaultState();
  }
}

function buildSimulatedAnswer(
  prompt: string,
  kbId: string,
  searchMode: SearchMode,
  documents: DocumentRecord[],
): { content: string; citations: CitationSource[]; chunks: number; latency: string } {
  const q = prompt.toLowerCase();

  if (q.includes("leave") || q.includes("pto") || q.includes("parental") || q.includes("vacation")) {
    return {
      content: `### Employee Leave & Paid Time Off Summary

Based on the **Employee Handbook 2026**, full-time employees at Acme Technologies receive structured PTO and caregiver leave [1].

- **Annual PTO Accrual:** **22 days** of Paid Time Off accrued per calendar year, supplemented by **12 company holidays** and **5 wellness days** [1].
- **Parental Leave:** Primary and secondary caregivers receive **16 weeks of 100% paid leave**, usable within 12 months of birth or adoption [1].
- **Approval & Notice:** Planned PTO exceeding 5 consecutive business days should be submitted in Workday at least 14 days in advance for manager coverage planning [1].`,
      citations: [
        {
          index: 1,
          documentId: "doc-emp-handbook",
          documentTitle: "Employee Handbook 2026.pdf",
          pageNumber: 14,
          relevance: 97,
          knowledgeBase: "Human Resources",
          excerpt:
            "Full-time employees accrue 22 days of Paid Time Off annually, plus 12 company holidays and 5 wellness days. Parental leave provides 16 weeks of 100% paid leave for primary and secondary caregivers within 12 months of birth or adoption.",
        },
      ],
      chunks: 5,
      latency: "1.3s",
    };
  }

  if (q.includes("deploy") || q.includes("production") || q.includes("canary") || q.includes("eks")) {
    return {
      content: `### Production Deployment Workflow

Production releases to Acme Technologies EKS clusters require automated CI verification and progressive traffic shifting [1].

- **Pre-Merge & CI Gates:** Two engineering peer approvals and green integration test suites are mandatory prior to release promotion [1].
- **Canary Rollout Stages:** Traffic ramps sequentially (**5% → 25% → 100%**) with 15-minute error-budget observation windows at each stage [1].
- **Gateway Compatibility:** Any new or modified API endpoints must preserve \`Idempotency-Key\` headers (24-hour TTL) and remain within the 2,000 req/min workspace quota [2].`,
      citations: [
        {
          index: 1,
          documentId: "doc-aws-deploy",
          documentTitle: "AWS Deployment Guidelines.docx",
          pageNumber: 9,
          relevance: 95,
          knowledgeBase: "Engineering & Technology",
          excerpt:
            "All production deployments require two peer approvals, green integration suites, and automated canary promotion (5% -> 25% -> 100% traffic) with error-budget monitoring over 15-minute observation windows.",
        },
        {
          index: 2,
          documentId: "doc-api-arch",
          documentTitle: "API Architecture Documentation.docx",
          pageNumber: 11,
          relevance: 86,
          knowledgeBase: "Engineering & Technology",
          excerpt:
            "Enterprise API clients default to 2,000 requests/minute per workspace token. All state-mutating POST endpoints require an Idempotency-Key header valid for 24 hours.",
        },
      ],
      chunks: 7,
      latency: "1.5s",
    };
  }

  if (q.includes("reimbursement") || q.includes("expense") || q.includes("per-diem") || q.includes("travel")) {
    return {
      content: `### FY2026 vs FY2025 Reimbursement Policy Comparison

The **Financial Compliance Framework** introduces three key updates for FY2026 expense submissions [1]:

- **Meal Per-Diem Limit:** Daily meal allowance in Tier-1 metro areas increased from **$65/day (FY2025)** to **$80/day (FY2026)** [1].
- **Receipt Verification Threshold:** Automated audit compliance now requires itemized receipts for expenses above **$25** (tightened from **$50** in FY2025) [1].
- **Home-Office Stipend:** Annual ergonomic workspace reimbursement rose to **$1,000/year** for eligible full-time employees [1].`,
      citations: [
        {
          index: 1,
          documentId: "doc-fin-comp",
          documentTitle: "Financial Compliance Framework.pdf",
          pageNumber: 21,
          relevance: 95,
          knowledgeBase: "Finance & Compliance",
          excerpt:
            "Compared to FY2025, daily meal per-diem increased from $65 to $80 in Tier-1 metros, receipt threshold dropped from $50 to $25 for automated audit compliance, and home-office ergonomic stipends increased to $1,000 annually.",
        },
      ],
      chunks: 6,
      latency: "1.4s",
    };
  }

  if (q.includes("security") || q.includes("retention") || q.includes("deletion") || q.includes("customer data")) {
    return {
      content: `### Customer Data Security & Retention Guidelines

Customer data handling is governed by the **Information Security Policy** and **Customer Data Handling SOP** [1], [2].

- **Retention Limits:** Customer records are retained only for active business and statutory legal obligations, with active tenant caches purged within **30 days** of contract termination [1], [3].
- **Deletion SLAs:** Verified Data Subject Requests (DSRs) are logged within **4 hours** and executed across primary databases, object storage, and search indices within **72 hours** [2].
- **Governance & Audit:** Deletions require dual approval (Data Steward + Legal Operations) and generate an immutable erasure certificate [1], [3].`,
      citations: [
        {
          index: 1,
          documentId: "doc-sec-policy",
          documentTitle: "Information Security Policy.pdf",
          pageNumber: 18,
          relevance: 96,
          knowledgeBase: "Information Security",
          excerpt:
            "According to the Information Security Policy, customer records must be retained only for the duration required by the applicable business and legal obligations. Automated purge jobs execute within 30 days of verified contract termination.",
        },
        {
          index: 2,
          documentId: "doc-cust-sop",
          documentTitle: "Customer Data Handling SOP.pdf",
          pageNumber: 12,
          relevance: 92,
          knowledgeBase: "Operations & SOPs",
          excerpt:
            "Upon receiving a verified DSR, Support Operations logs a Privacy Ticket within 4 hours and initiates the Data Erasure Pipeline within 72 hours.",
        },
        {
          index: 3,
          documentId: "doc-data-gov",
          documentTitle: "Data Governance Framework.docx",
          pageNumber: 7,
          relevance: 89,
          knowledgeBase: "Operations & SOPs",
          excerpt:
            "All deletion triggers require dual approval from the Data Steward and Legal Operations.",
        },
      ],
      chunks: 8,
      latency: searchMode === "Keyword Search" ? "0.9s" : "1.7s",
    };
  }

  // Fallback contextual retrieval matching documents in selected KB or all KBs
  const scopedDocs =
    kbId === "all"
      ? documents.filter((d) => d.status === "Indexed")
      : documents.filter((d) => d.knowledgeBaseId === kbId && d.status === "Indexed");
  const topDocs = (scopedDocs.length > 0 ? scopedDocs : documents.slice(0, 3)).slice(0, 3);
  const citations: CitationSource[] = topDocs.map((doc, idx) => {
    const page = doc.pages[0] ?? {
      pageNumber: 1,
      title: doc.name,
      content: doc.summary,
    };
    return {
      index: idx + 1,
      documentId: doc.id,
      documentTitle: doc.name,
      pageNumber: page.pageNumber,
      relevance: Math.max(82, 94 - idx * 4),
      knowledgeBase: doc.knowledgeBaseName,
      excerpt: page.content,
    };
  });

  return {
    content: `### Evidence Summary for "${prompt}"

Retrieved matching enterprise documentation using **${searchMode}** across ${kbId === "all" ? "all connected knowledge bases" : topDocs[0]?.knowledgeBaseName ?? "the selected workspace"} [1].

- **Primary Guidance:** ${topDocs[0]?.summary ?? "Relevant operational and governance controls were located in your indexed repository."} [1]
${topDocs[1] ? `- **Supporting Context:** ${topDocs[1].summary} [2]` : ""}
${topDocs[2] ? `- **Related Reference:** See *${topDocs[2].name}* for adjacent compliance and implementation details [3].` : ""}

Click any citation chip below to inspect the source document excerpt directly.`,
    citations,
    chunks: topDocs.length * 3,
    latency: searchMode === "Keyword Search" ? "0.8s" : "1.6s",
  };
}

interface WorkspaceContextValue extends PersistedState {
  setWorkspaceId: (id: string) => void;
  // Modals
  uploadModalOpen: boolean;
  setUploadModalOpen: (open: boolean) => void;
  helpModalOpen: boolean;
  setHelpModalOpen: (open: boolean) => void;
  previewModal: { documentId: string; pageNumber?: number } | null;
  openDocumentPreview: (documentId: string, pageNumber?: number) => void;
  closeDocumentPreview: () => void;
  // KB actions
  createKnowledgeBase: (input: {
    name: string;
    description: string;
    department: Department;
    visibility: AccessVisibility;
    allowedUsers: string[];
  }) => void;
  updateKnowledgeBase: (id: string, updates: Partial<KnowledgeBase>) => void;
  deleteKnowledgeBase: (id: string) => void;
  // Document actions
  simulateDocumentUpload: (files: { name: string; fileType: FileType; size: string }[], kbId: string) => void;
  reprocessDocument: (id: string) => void;
  deleteDocument: (id: string) => void;
  // Collection actions
  createCollection: (input: { name: string; description: string; tags: string[]; documentIds: string[] }) => void;
  deleteCollection: (id: string) => void;
  // Assistant actions
  setActiveConversationId: (id: string) => void;
  createNewConversation: (kbId?: string, searchMode?: SearchMode) => string;
  updateConversationConfig: (id: string, updates: { knowledgeBaseId?: string; searchMode?: SearchMode }) => void;
  sendMessage: (conversationId: string, content: string) => void;
  regenerateLastResponse: (conversationId: string) => void;
  setMessageFeedback: (conversationId: string, messageId: string, feedback: "up" | "down") => void;
  // Evaluation actions
  updateEvaluationResults: (cases: EvaluationCase[], timestamp: string) => void;
  // Team actions
  inviteMember: (input: { name: string; email: string; department: Department; role: TeamRole }) => void;
  updateMemberRole: (id: string, role: TeamRole) => void;
  removeMember: (id: string) => void;
  // Notifications & settings
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  saveSettings: (settings: WorkspaceSettings) => void;
  resetDemoData: () => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(() => loadState());
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [helpModalOpen, setHelpModalOpen] = useState(false);
  const [previewModal, setPreviewModal] = useState<{ documentId: string; pageNumber?: number } | null>(
    null,
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [state]);

  const setWorkspaceId = (id: string) => {
    const ws = WORKSPACE_OPTIONS.find((w) => w.id === id);
    setState((prev) => ({ ...prev, workspaceId: id }));
    if (ws) toast.success(`Switched to ${ws.name}`);
  };

  const openDocumentPreview = (documentId: string, pageNumber?: number) => {
    setPreviewModal({ documentId, pageNumber });
  };

  const closeDocumentPreview = () => setPreviewModal(null);

  const createKnowledgeBase: WorkspaceContextValue["createKnowledgeBase"] = (input) => {
    const newKb: KnowledgeBase = {
      id: `kb-${Date.now()}`,
      name: input.name.trim(),
      description: input.description.trim(),
      department: input.department,
      documentCount: 0,
      chunkCount: 0,
      indexingStatus: "Healthy",
      lastUpdated: "Just now",
      visibility: input.visibility,
      allowedUsers: input.allowedUsers.length > 0 ? input.allowedUsers : ["All Employees"],
    };
    setState((prev) => ({ ...prev, knowledgeBases: [newKb, ...prev.knowledgeBases] }));
    toast.success(`Knowledge base "${newKb.name}" created`);
  };

  const updateKnowledgeBase: WorkspaceContextValue["updateKnowledgeBase"] = (id, updates) => {
    setState((prev) => ({
      ...prev,
      knowledgeBases: prev.knowledgeBases.map((kb) =>
        kb.id === id ? { ...kb, ...updates, lastUpdated: "Just now" } : kb,
      ),
    }));
    toast.success("Knowledge base updated");
  };

  const deleteKnowledgeBase = (id: string) => {
    const target = state.knowledgeBases.find((kb) => kb.id === id);
    setState((prev) => ({
      ...prev,
      knowledgeBases: prev.knowledgeBases.filter((kb) => kb.id !== id),
    }));
    toast.success(`Deleted "${target?.name ?? "knowledge base"}"`);
  };

  const simulateDocumentUpload: WorkspaceContextValue["simulateDocumentUpload"] = (files, kbId) => {
    const kb = state.knowledgeBases.find((k) => k.id === kbId) ?? state.knowledgeBases[0];
    const now = new Date().toISOString().slice(0, 10);
    const createdDocs: DocumentRecord[] = files.map((file, idx) => {
      const id = `doc-${Date.now()}-${idx}`;
      const chunkCount = 48 + idx * 14;
      return {
        id,
        name: file.name,
        fileType: file.fileType,
        knowledgeBaseId: kb.id,
        knowledgeBaseName: kb.name,
        department: kb.department,
        fileSize: file.size,
        uploadedBy: "Alex Morgan",
        uploadDate: now,
        lastUpdated: "Just now",
        status: "Indexed",
        chunkCount,
        pageCount: 12 + idx * 3,
        embeddingStatus: "Simulated index ready (Demo mode)",
        summary: `Uploaded enterprise document "${file.name}" assigned to ${kb.name}. Parsed into ${chunkCount} semantic chunks for demo retrieval.`,
        pages: [
          {
            pageNumber: 1,
            title: `${file.name} — Extracted Content`,
            content: `Simulated extraction preview for ${file.name}. This document was added to ${kb.name} (${kb.department}) and segmented into ${chunkCount} demo retrieval chunks.`,
          },
        ],
        timeline: [
          { label: "Document uploaded", timestamp: "Just now", state: "completed" },
          { label: "Text & structure extracted", timestamp: "Just now", state: "completed" },
          { label: `Simulated chunking (${chunkCount} chunks)`, timestamp: "Just now", state: "completed" },
          { label: "Available in demo workspace", timestamp: "Just now", state: "completed" },
        ],
      };
    });

    const addedChunks = createdDocs.reduce((acc, d) => acc + d.chunkCount, 0);
    setState((prev) => ({
      ...prev,
      documents: [...createdDocs, ...prev.documents],
      knowledgeBases: prev.knowledgeBases.map((k) =>
        k.id === kb.id
          ? {
              ...k,
              documentCount: k.documentCount + createdDocs.length,
              chunkCount: k.chunkCount + addedChunks,
              lastUpdated: "Just now",
            }
          : k,
      ),
      notifications: [
        {
          id: `n-${Date.now()}`,
          title: `${createdDocs.length} document${createdDocs.length > 1 ? "s" : ""} processed`,
          detail: `Added to ${kb.name} (${addedChunks} simulated chunks).`,
          time: "Just now",
          read: false,
          type: "success",
        },
        ...prev.notifications,
      ],
    }));
    toast.success(`${createdDocs.length} document${createdDocs.length > 1 ? "s" : ""} added to ${kb.name}`);
  };

  const reprocessDocument = (id: string) => {
    setState((prev) => ({
      ...prev,
      documents: prev.documents.map((doc) =>
        doc.id === id
          ? {
              ...doc,
              status: "Indexed",
              chunkCount: doc.chunkCount > 0 ? doc.chunkCount : 68,
              lastUpdated: "Just now",
              embeddingStatus: "Reprocessed cleanly (Demo index v3)",
              timeline: [
                ...doc.timeline.filter((t) => t.state !== "error" && t.state !== "pending"),
                { label: "OCR & parser retry completed", timestamp: "Just now", state: "completed" },
                { label: "Indexed & available for retrieval", timestamp: "Just now", state: "completed" },
              ],
            }
          : doc,
      ),
    }));
    toast.success("Document reprocessed and marked Indexed");
  };

  const deleteDocument = (id: string) => {
    const target = state.documents.find((d) => d.id === id);
    setState((prev) => ({
      ...prev,
      documents: prev.documents.filter((d) => d.id !== id),
    }));
    toast.success(`Removed "${target?.name ?? "document"}"`);
  };

  const createCollection: WorkspaceContextValue["createCollection"] = (input) => {
    const newCol: DocumentCollection = {
      id: `col-${Date.now()}`,
      name: input.name.trim(),
      description: input.description.trim(),
      owner: "Alex Morgan",
      documentIds: input.documentIds,
      tags: input.tags,
      lastUpdated: "Just now",
    };
    setState((prev) => ({ ...prev, collections: [newCol, ...prev.collections] }));
    toast.success(`Collection "${newCol.name}" created`);
  };

  const deleteCollection = (id: string) => {
    setState((prev) => ({
      ...prev,
      collections: prev.collections.filter((c) => c.id !== id),
    }));
    toast.success("Collection removed");
  };

  const setActiveConversationId = (id: string) => {
    setState((prev) => ({ ...prev, activeConversationId: id }));
  };

  const createNewConversation = (kbId = "all", searchMode: SearchMode = "Hybrid Search") => {
    const id = `conv-${Date.now()}`;
    const newConv: Conversation = {
      id,
      title: "New Knowledge Session",
      knowledgeBaseId: kbId,
      searchMode,
      updatedAt: "Just now",
      messages: [],
    };
    setState((prev) => ({
      ...prev,
      conversations: [newConv, ...prev.conversations],
      activeConversationId: id,
    }));
    return id;
  };

  const updateConversationConfig = (
    id: string,
    updates: { knowledgeBaseId?: string; searchMode?: SearchMode },
  ) => {
    setState((prev) => ({
      ...prev,
      conversations: prev.conversations.map((c) => (c.id === id ? { ...c, ...updates } : c)),
    }));
  };

  const sendMessage = (conversationId: string, content: string) => {
    const trimmed = content.trim();
    if (!trimmed) return;
    const conv = state.conversations.find((c) => c.id === conversationId);
    const kbId = conv?.knowledgeBaseId ?? "all";
    const mode = conv?.searchMode ?? "Hybrid Search";
    const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const userMsg: ChatMessage = {
      id: `msg-u-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: nowStr,
    };

    const answer = buildSimulatedAnswer(trimmed, kbId, mode, state.documents);
    const aiMsg: ChatMessage = {
      id: `msg-a-${Date.now() + 1}`,
      role: "assistant",
      content: answer.content,
      timestamp: nowStr,
      citations: answer.citations,
      feedback: null,
      metadata: {
        retrievalMode: mode,
        retrievedChunks: answer.chunks,
        reranking: state.settings.rerankingEnabled ? "Enabled" : "Disabled",
        responseTime: answer.latency,
      },
    };

    setState((prev) => ({
      ...prev,
      extraQueryCount: prev.extraQueryCount + 1,
      conversations: prev.conversations.map((c) => {
        if (c.id !== conversationId) return c;
        const nextTitle =
          c.messages.length === 0
            ? trimmed.length > 42
              ? `${trimmed.slice(0, 42)}...`
              : trimmed
            : c.title;
        return {
          ...c,
          title: nextTitle,
          updatedAt: "Just now",
          messages: [...c.messages, userMsg, aiMsg],
        };
      }),
    }));
  };

  const regenerateLastResponse = (conversationId: string) => {
    const conv = state.conversations.find((c) => c.id === conversationId);
    if (!conv) return;
    const lastUser = [...conv.messages].reverse().find((m) => m.role === "user");
    if (!lastUser) return;

    const answer = buildSimulatedAnswer(
      lastUser.content,
      conv.knowledgeBaseId,
      conv.searchMode,
      state.documents,
    );
    const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    setState((prev) => ({
      ...prev,
      conversations: prev.conversations.map((c) => {
        if (c.id !== conversationId) return c;
        const lastIdx = c.messages.length - 1;
        if (lastIdx < 0) return c;
        const updated = [...c.messages];
        if (updated[lastIdx].role === "assistant") {
          updated[lastIdx] = {
            ...updated[lastIdx],
            timestamp: nowStr,
            content: answer.content,
            citations: answer.citations,
            feedback: null,
            metadata: {
              retrievalMode: c.searchMode,
              retrievedChunks: answer.chunks,
              reranking: prev.settings.rerankingEnabled ? "Enabled" : "Disabled",
              responseTime: answer.latency,
            },
          };
        }
        return { ...c, updatedAt: "Just now", messages: updated };
      }),
    }));
    toast.success("Response regenerated from latest index");
  };

  const setMessageFeedback = (conversationId: string, messageId: string, feedback: "up" | "down") => {
    setState((prev) => ({
      ...prev,
      conversations: prev.conversations.map((c) =>
        c.id === conversationId
          ? {
              ...c,
              messages: c.messages.map((m) =>
                m.id === messageId
                  ? { ...m, feedback: m.feedback === feedback ? null : feedback }
                  : m,
              ),
            }
          : c,
      ),
    }));
    toast.success("Feedback recorded for evaluation tuning");
  };

  const updateEvaluationResults = (cases: EvaluationCase[], timestamp: string) => {
    setState((prev) => ({
      ...prev,
      evaluationCases: cases,
      lastEvaluationRun: timestamp,
    }));
  };

  const inviteMember: WorkspaceContextValue["inviteMember"] = (input) => {
    const newMember: TeamMember = {
      id: `tm-${Date.now()}`,
      name: input.name.trim(),
      email: input.email.trim(),
      department: input.department,
      role: input.role,
      status: "Invited",
      lastActive: "Pending invite",
    };
    setState((prev) => ({ ...prev, teamMembers: [newMember, ...prev.teamMembers] }));
    toast.success(`Invitation sent to ${newMember.email}`);
  };

  const updateMemberRole = (id: string, role: TeamRole) => {
    setState((prev) => ({
      ...prev,
      teamMembers: prev.teamMembers.map((m) => (m.id === id ? { ...m, role } : m)),
    }));
    toast.success(`Role updated to ${role}`);
  };

  const removeMember = (id: string) => {
    const target = state.teamMembers.find((m) => m.id === id);
    setState((prev) => ({
      ...prev,
      teamMembers: prev.teamMembers.filter((m) => m.id !== id),
    }));
    toast.success(`Removed ${target?.name ?? "member"} from workspace`);
  };

  const markNotificationRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
    toast.success("All notifications marked as read");
  };

  const saveSettings = (settings: WorkspaceSettings) => {
    setState((prev) => ({ ...prev, settings }));
    toast.success("Workspace settings saved");
  };

  const resetDemoData = () => {
    const defaults = getDefaultState();
    setState(defaults);
    toast.success("Demo workspace data reset to defaults");
  };

  return (
    <WorkspaceContext.Provider
      value={{
        ...state,
        setWorkspaceId,
        uploadModalOpen,
        setUploadModalOpen,
        helpModalOpen,
        setHelpModalOpen,
        previewModal,
        openDocumentPreview,
        closeDocumentPreview,
        createKnowledgeBase,
        updateKnowledgeBase,
        deleteKnowledgeBase,
        simulateDocumentUpload,
        reprocessDocument,
        deleteDocument,
        createCollection,
        deleteCollection,
        setActiveConversationId,
        createNewConversation,
        updateConversationConfig,
        sendMessage,
        regenerateLastResponse,
        setMessageFeedback,
        updateEvaluationResults,
        inviteMember,
        updateMemberRole,
        removeMember,
        markNotificationRead,
        markAllNotificationsRead,
        saveSettings,
        resetDemoData,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error("useWorkspace must be used inside WorkspaceProvider");
  return ctx;
}

