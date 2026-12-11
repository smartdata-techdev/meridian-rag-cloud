export type DocumentStatus = "Indexed" | "Processing" | "Pending" | "Failed";
export type FileType = "PDF" | "DOCX" | "TXT" | "CSV";
export type SearchMode = "Hybrid Search" | "Semantic Search" | "Keyword Search";
export type Department =
  | "HR"
  | "Engineering"
  | "Finance"
  | "Operations"
  | "Product"
  | "Legal"
  | "Security"
  | "Customer Success";

export type AccessVisibility = "Organization-Wide" | "Department Only" | "Restricted";
export type TeamRole = "Admin" | "Knowledge Manager" | "Editor" | "Viewer";
export type MemberStatus = "Active" | "Invited" | "Suspended";

export interface KnowledgeBase {
  id: string;
  name: string;
  description: string;
  department: Department;
  documentCount: number;
  chunkCount: number;
  indexingStatus: "Healthy" | "Syncing" | "Needs Review";
  lastUpdated: string;
  visibility: AccessVisibility;
  allowedUsers: string[];
}

export interface DocumentRecord {
  id: string;
  name: string;
  fileType: FileType;
  knowledgeBaseId: string;
  knowledgeBaseName: string;
  department: Department;
  fileSize: string;
  uploadedBy: string;
  uploadDate: string;
  lastUpdated: string;
  status: DocumentStatus;
  chunkCount: number;
  pageCount: number;
  embeddingStatus: string;
  summary: string;
  pages: { pageNumber: number; title: string; content: string }[];
  timeline: { label: string; timestamp: string; state: "completed" | "active" | "error" | "pending" }[];
}

export interface DocumentCollection {
  id: string;
  name: string;
  description: string;
  owner: string;
  documentIds: string[];
  tags: string[];
  lastUpdated: string;
}

export interface CitationSource {
  index: number;
  documentId: string;
  documentTitle: string;
  pageNumber: number;
  relevance: number;
  excerpt: string;
  knowledgeBase: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  citations?: CitationSource[];
  feedback?: "up" | "down" | null;
  metadata?: {
    retrievalMode: SearchMode;
    retrievedChunks: number;
    reranking: "Enabled" | "Disabled";
    responseTime: string;
  };
}

export interface Conversation {
  id: string;
  title: string;
  knowledgeBaseId: string;
  searchMode: SearchMode;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface SearchChunkResult {
  chunkId: string;
  documentId: string;
  documentTitle: string;
  pageNumber: number;
  similarityScore: number;
  keywordScore: number;
  knowledgeBaseId: string;
  knowledgeBaseName: string;
  department: Department;
  fileType: FileType;
  snippet: string;
  metadata: {
    section: string;
    author: string;
    updated: string;
  };
}

export interface EvaluationCase {
  id: string;
  question: string;
  expectedDocument: string;
  retrievedDocuments: string[];
  retrievalScore: number;
  faithfulnessScore: number;
  status: "Passed" | "Review" | "Failed";
  notes: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  department: Department;
  role: TeamRole;
  status: MemberStatus;
  lastActive: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  read: boolean;
  type: "success" | "warning" | "info";
}

export interface WorkspaceSettings {
  workspaceName: string;
  workspaceSlug: string;
  primaryDomain: string;
  retentionDays: number;
  defaultVisibility: AccessVisibility;
  autoIndexNewUploads: boolean;
  chunkSize: number;
  chunkOverlap: number;
  ocrEnabled: boolean;
  defaultSearchMode: SearchMode;
  topKDefault: number;
  minRelevanceScore: number;
  rerankingEnabled: boolean;
  aiModel: string;
  temperature: number;
  strictCitations: boolean;
  ssoRequired: boolean;
  auditLoggingEnabled: boolean;
  piiRedactionEnabled: boolean;
}

