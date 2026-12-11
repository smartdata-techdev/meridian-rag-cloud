import {
  type Conversation,
  type DocumentCollection,
  type DocumentRecord,
  type EvaluationCase,
  type KnowledgeBase,
  type NotificationItem,
  type SearchChunkResult,
  type TeamMember,
  type WorkspaceSettings,
} from "@/types/meridian";

export const WORKSPACE_OPTIONS = [
  { id: "ws-acme", name: "Acme Technologies", tier: "Enterprise Workspace" },
  { id: "ws-legal", name: "Acme Legal & Risk", tier: "Compliance Vault" },
  { id: "ws-rnd", name: "Acme Core R&D", tier: "Engineering Sandbox" },
];

export const INITIAL_KNOWLEDGE_BASES: KnowledgeBase[] = [
  {
    id: "kb-hr",
    name: "Human Resources",
    description:
      "Employee handbooks, leave and benefits policies, onboarding checklists, and performance guidelines.",
    department: "HR",
    documentCount: 186,
    chunkCount: 8420,
    indexingStatus: "Healthy",
    lastUpdated: "18 mins ago",
    visibility: "Organization-Wide",
    allowedUsers: ["All Employees"],
  },
  {
    id: "kb-eng",
    name: "Engineering & Technology",
    description:
      "Production deployment runbooks, system architecture RFCs, API contracts, and incident postmortems.",
    department: "Engineering",
    documentCount: 342,
    chunkCount: 14280,
    indexingStatus: "Healthy",
    lastUpdated: "42 mins ago",
    visibility: "Department Only",
    allowedUsers: ["Engineering", "Platform SRE", "Security"],
  },
  {
    id: "kb-fin",
    name: "Finance & Compliance",
    description:
      "Procurement controls, reimbursement policies, SOC 2 audit evidence, and financial governance frameworks.",
    department: "Finance",
    documentCount: 215,
    chunkCount: 9650,
    indexingStatus: "Healthy",
    lastUpdated: "2 hours ago",
    visibility: "Restricted",
    allowedUsers: ["Finance", "Audit Committee", "Alex Morgan"],
  },
  {
    id: "kb-ops",
    name: "Operations & SOPs",
    description:
      "Customer onboarding SOPs, SLA escalation matrices, vendor management, and data handling procedures.",
    department: "Operations",
    documentCount: 298,
    chunkCount: 10420,
    indexingStatus: "Syncing",
    lastUpdated: "1 hour ago",
    visibility: "Organization-Wide",
    allowedUsers: ["All Employees"],
  },
  {
    id: "kb-prod",
    name: "Product Documentation",
    description:
      "Release guidelines, PRDs, roadmap specifications, customer feedback syntheses, and feature specs.",
    department: "Product",
    documentCount: 243,
    chunkCount: 5822,
    indexingStatus: "Healthy",
    lastUpdated: "3 hours ago",
    visibility: "Organization-Wide",
    allowedUsers: ["Product", "Engineering", "Design"],
  },
  {
    id: "kb-sec",
    name: "Information Security",
    description:
      "Zero-trust controls, encryption standards, incident response playbooks, and access review policies.",
    department: "Security",
    documentCount: 114,
    chunkCount: 4180,
    indexingStatus: "Healthy",
    lastUpdated: "5 hours ago",
    visibility: "Restricted",
    allowedUsers: ["Security", "Engineering Leads"],
  },
  {
    id: "kb-legal",
    name: "Legal & Privacy",
    description:
      "DPA templates, GDPR/CCPA deletion workflows, MSA playbooks, and intellectual property guidelines.",
    department: "Legal",
    documentCount: 92,
    chunkCount: 3410,
    indexingStatus: "Healthy",
    lastUpdated: "Yesterday",
    visibility: "Restricted",
    allowedUsers: ["Legal", "Compliance"],
  },
  {
    id: "kb-cs",
    name: "Customer Success",
    description:
      "Enterprise QBR playbooks, renewal workflows, technical account handoffs, and escalation guides.",
    department: "Customer Success",
    documentCount: 138,
    chunkCount: 4620,
    indexingStatus: "Healthy",
    lastUpdated: "Yesterday",
    visibility: "Department Only",
    allowedUsers: ["Customer Success", "Sales"],
  },
  {
    id: "kb-data",
    name: "Data Governance",
    description:
      "Warehouse lineage specs, PII classification tiers, retention schedules, and analytics definitions.",
    department: "Engineering",
    documentCount: 84,
    chunkCount: 3190,
    indexingStatus: "Needs Review",
    lastUpdated: "2 days ago",
    visibility: "Department Only",
    allowedUsers: ["Data Platform", "Security"],
  },
  {
    id: "kb-proc",
    name: "Vendor & Procurement",
    description:
      "Third-party risk questionnaires, vendor onboarding checklists, and annual contract renewal records.",
    department: "Finance",
    documentCount: 67,
    chunkCount: 2140,
    indexingStatus: "Healthy",
    lastUpdated: "3 days ago",
    visibility: "Department Only",
    allowedUsers: ["Finance", "Procurement"],
  },
  {
    id: "kb-infra",
    name: "Cloud Infrastructure",
    description:
      "Kubernetes cluster blueprints, multi-region failover plans, Terraform standards, and cost alerts.",
    department: "Engineering",
    documentCount: 156,
    chunkCount: 6280,
    indexingStatus: "Healthy",
    lastUpdated: "3 days ago",
    visibility: "Department Only",
    allowedUsers: ["Infrastructure", "SRE"],
  },
  {
    id: "kb-exec",
    name: "Executive Strategy",
    description:
      "Board briefings, quarterly OKR reviews, annual operating plans, and M&A integration playbooks.",
    department: "Operations",
    documentCount: 41,
    chunkCount: 1540,
    indexingStatus: "Healthy",
    lastUpdated: "4 days ago",
    visibility: "Restricted",
    allowedUsers: ["Executive Team", "Alex Morgan"],
  },
];

export const INITIAL_DOCUMENTS: DocumentRecord[] = [
  {
    id: "doc-sec-policy",
    name: "Information Security Policy.pdf",
    fileType: "PDF",
    knowledgeBaseId: "kb-sec",
    knowledgeBaseName: "Information Security",
    department: "Security",
    fileSize: "4.2 MB",
    uploadedBy: "Priya Nair",
    uploadDate: "2026-12-08",
    lastUpdated: "2 hours ago",
    status: "Indexed",
    chunkCount: 142,
    pageCount: 26,
    embeddingStatus: "Completed (Demo vector index v3)",
    summary:
      "Defines enterprise-wide security controls covering identity management, encryption at rest and in transit, customer data retention, and incident escalation.",
    pages: [
      {
        pageNumber: 1,
        title: "Executive Summary & Scope",
        content:
          "This Information Security Policy governs all Acme Technologies production environments, corporate endpoints, and customer data repositories across global regions.",
      },
      {
        pageNumber: 18,
        title: "Section 7.4 — Customer Data Retention & Disposal",
        content:
          "According to the Information Security Policy, customer records must be retained only for the duration required by the applicable business and legal obligations. Access and deletion must follow the organization's data governance and retention procedures. Automated purge jobs execute within 30 days of verified contract termination or approved erasure request.",
      },
      {
        pageNumber: 22,
        title: "Section 9.1 — Cryptographic Erasure Verification",
        content:
          "All erasure certificates must be logged in the immutable compliance ledger with operator ID, ticket reference, and storage region verification.",
      },
    ],
    timeline: [
      { label: "Document uploaded", timestamp: "2026-12-08 09:14 UTC", state: "completed" },
      { label: "Text & structure extracted (26 pages)", timestamp: "2026-12-08 09:14 UTC", state: "completed" },
      { label: "Semantic chunking (142 chunks)", timestamp: "2026-12-08 09:15 UTC", state: "completed" },
      { label: "Indexed & available for retrieval", timestamp: "2026-12-08 09:16 UTC", state: "completed" },
    ],
  },
  {
    id: "doc-data-gov",
    name: "Data Governance Framework.docx",
    fileType: "DOCX",
    knowledgeBaseId: "kb-ops",
    knowledgeBaseName: "Operations & SOPs",
    department: "Operations",
    fileSize: "2.8 MB",
    uploadedBy: "Marcus Vance",
    uploadDate: "2026-12-07",
    lastUpdated: "4 hours ago",
    status: "Indexed",
    chunkCount: 96,
    pageCount: 19,
    embeddingStatus: "Completed (Demo vector index v3)",
    summary:
      "Establishes data stewardship roles, classification levels (Public, Internal, Confidential, Restricted), and lifecycle archival rules.",
    pages: [
      {
        pageNumber: 7,
        title: "Section 3.2 — Retention Schedules & Governance Workflow",
        content:
          "Customer transactional records are classified as Restricted. Retention windows are mapped by jurisdiction (7 years for financial audit artifacts; 30 days post-offboarding for active tenant caches). All deletion triggers require dual approval from the Data Steward and Legal Operations.",
      },
    ],
    timeline: [
      { label: "Document uploaded", timestamp: "2026-12-07 14:02 UTC", state: "completed" },
      { label: "Text & structure extracted (19 pages)", timestamp: "2026-12-07 14:02 UTC", state: "completed" },
      { label: "Semantic chunking (96 chunks)", timestamp: "2026-12-07 14:03 UTC", state: "completed" },
      { label: "Indexed & available for retrieval", timestamp: "2026-12-07 14:03 UTC", state: "completed" },
    ],
  },
  {
    id: "doc-cust-sop",
    name: "Customer Data Handling SOP.pdf",
    fileType: "PDF",
    knowledgeBaseId: "kb-ops",
    knowledgeBaseName: "Operations & SOPs",
    department: "Operations",
    fileSize: "1.9 MB",
    uploadedBy: "Elena Rostova",
    uploadDate: "2026-12-06",
    lastUpdated: "6 hours ago",
    status: "Indexed",
    chunkCount: 64,
    pageCount: 15,
    embeddingStatus: "Completed (Demo vector index v3)",
    summary:
      "Step-by-step operational procedures for verifying customer identity, executing GDPR/CCPA deletion requests, and updating downstream analytics.",
    pages: [
      {
        pageNumber: 12,
        title: "Procedure 4.1 — Executing Customer Deletion Requests",
        content:
          "Upon receiving a verified DSR (Data Subject Request), Support Operations logs a Privacy Ticket within 4 hours, places a hold on backup restoration overrides, and initiates the Data Erasure Pipeline across primary PostgreSQL, object storage, and search indices within 72 hours.",
      },
    ],
    timeline: [
      { label: "Document uploaded", timestamp: "2026-12-06 11:20 UTC", state: "completed" },
      { label: "Text & structure extracted (15 pages)", timestamp: "2026-12-06 11:20 UTC", state: "completed" },
      { label: "Semantic chunking (64 chunks)", timestamp: "2026-12-06 11:21 UTC", state: "completed" },
      { label: "Indexed & available for retrieval", timestamp: "2026-12-06 11:21 UTC", state: "completed" },
    ],
  },
  {
    id: "doc-emp-handbook",
    name: "Employee Handbook 2026.pdf",
    fileType: "PDF",
    knowledgeBaseId: "kb-hr",
    knowledgeBaseName: "Human Resources",
    department: "HR",
    fileSize: "5.6 MB",
    uploadedBy: "Hannah Cho",
    uploadDate: "2026-12-05",
    lastUpdated: "1 day ago",
    status: "Indexed",
    chunkCount: 214,
    pageCount: 44,
    embeddingStatus: "Completed (Demo vector index v3)",
    summary:
      "Comprehensive guide covering PTO, parental leave, hybrid work expectations, code of conduct, and annual learning stipends.",
    pages: [
      {
        pageNumber: 14,
        title: "Section 4 — Paid Time Off & Leave Policy",
        content:
          "Full-time employees accrue 22 days of Paid Time Off annually, plus 12 company holidays and 5 wellness days. Parental leave provides 16 weeks of 100% paid leave for primary and secondary caregivers within 12 months of birth or adoption.",
      },
    ],
    timeline: [
      { label: "Document uploaded", timestamp: "2026-12-05 16:10 UTC", state: "completed" },
      { label: "Text & structure extracted (44 pages)", timestamp: "2026-12-05 16:11 UTC", state: "completed" },
      { label: "Semantic chunking (214 chunks)", timestamp: "2026-12-05 16:12 UTC", state: "completed" },
      { label: "Indexed & available for retrieval", timestamp: "2026-12-05 16:12 UTC", state: "completed" },
    ],
  },
  {
    id: "doc-aws-deploy",
    name: "AWS Deployment Guidelines.docx",
    fileType: "DOCX",
    knowledgeBaseId: "kb-eng",
    knowledgeBaseName: "Engineering & Technology",
    department: "Engineering",
    fileSize: "3.1 MB",
    uploadedBy: "David Kim",
    uploadDate: "2026-12-09",
    lastUpdated: "35 mins ago",
    status: "Indexed",
    chunkCount: 118,
    pageCount: 24,
    embeddingStatus: "Completed (Demo vector index v3)",
    summary:
      "Standard operating rules for CI/CD promotions, canary rollouts on EKS, database migration gates, and automated rollback thresholds.",
    pages: [
      {
        pageNumber: 9,
        title: "Production Promotion & Canary Gates",
        content:
          "All production deployments require two peer approvals, green integration suites, and automated canary promotion (5% -> 25% -> 100% traffic) with error-budget monitoring over 15-minute observation windows.",
      },
    ],
    timeline: [
      { label: "Document uploaded", timestamp: "2026-12-09 08:40 UTC", state: "completed" },
      { label: "Text & structure extracted (24 pages)", timestamp: "2026-12-09 08:40 UTC", state: "completed" },
      { label: "Semantic chunking (118 chunks)", timestamp: "2026-12-09 08:41 UTC", state: "completed" },
      { label: "Indexed & available for retrieval", timestamp: "2026-12-09 08:42 UTC", state: "completed" },
    ],
  },
  {
    id: "doc-cust-onboard",
    name: "Customer Onboarding SOP.pdf",
    fileType: "PDF",
    knowledgeBaseId: "kb-ops",
    knowledgeBaseName: "Operations & SOPs",
    department: "Operations",
    fileSize: "2.3 MB",
    uploadedBy: "Elena Rostova",
    uploadDate: "2026-12-10",
    lastUpdated: "18 mins ago",
    status: "Processing",
    chunkCount: 52,
    pageCount: 18,
    embeddingStatus: "Chunking & Simulated Indexing (74%)",
    summary:
      "End-to-end enterprise tenant provisioning checklist, SSO setup milestones, and 30-60-90 day customer enablement plan.",
    pages: [
      {
        pageNumber: 3,
        title: "Day 1 — Tenant Provisioning & SAML SSO",
        content:
          "Solutions Architects configure tenant isolation namespaces, verify IdP metadata exchange (Okta / Azure AD), and validate SCIM group synchronization prior to kickoff.",
      },
    ],
    timeline: [
      { label: "Document uploaded", timestamp: "2026-12-10 10:15 UTC", state: "completed" },
      { label: "Text & structure extracted (18 pages)", timestamp: "2026-12-10 10:15 UTC", state: "completed" },
      { label: "Semantic chunking in progress", timestamp: "In progress", state: "active" },
      { label: "Index commit", timestamp: "Queued", state: "pending" },
    ],
  },
  {
    id: "doc-fin-comp",
    name: "Financial Compliance Framework.pdf",
    fileType: "PDF",
    knowledgeBaseId: "kb-fin",
    knowledgeBaseName: "Finance & Compliance",
    department: "Finance",
    fileSize: "6.4 MB",
    uploadedBy: "Rachel Sterling",
    uploadDate: "2026-12-04",
    lastUpdated: "2 days ago",
    status: "Indexed",
    chunkCount: 188,
    pageCount: 38,
    embeddingStatus: "Completed (Demo vector index v3)",
    summary:
      "Internal financial controls, SOX readiness checklists, quarterly close sign-offs, and travel/reimbursement policy updates for FY2026.",
    pages: [
      {
        pageNumber: 21,
        title: "2026 Reimbursement Policy Comparison",
        content:
          "Compared to FY2025, daily meal per-diem increased from $65 to $80 in Tier-1 metros, receipt threshold dropped from $50 to $25 for automated audit compliance, and home-office ergonomic stipends increased to $1,000 annually.",
      },
    ],
    timeline: [
      { label: "Document uploaded", timestamp: "2026-12-04 13:05 UTC", state: "completed" },
      { label: "Text & structure extracted (38 pages)", timestamp: "2026-12-04 13:06 UTC", state: "completed" },
      { label: "Semantic chunking (188 chunks)", timestamp: "2026-12-04 13:07 UTC", state: "completed" },
      { label: "Indexed & available for retrieval", timestamp: "2026-12-04 13:08 UTC", state: "completed" },
    ],
  },
  {
    id: "doc-api-arch",
    name: "API Architecture Documentation.docx",
    fileType: "DOCX",
    knowledgeBaseId: "kb-eng",
    knowledgeBaseName: "Engineering & Technology",
    department: "Engineering",
    fileSize: "4.9 MB",
    uploadedBy: "David Kim",
    uploadDate: "2026-12-03",
    lastUpdated: "3 days ago",
    status: "Indexed",
    chunkCount: 162,
    pageCount: 32,
    embeddingStatus: "Completed (Demo vector index v3)",
    summary:
      "REST and gRPC gateway patterns, rate-limiting tiers, OAuth2 token introspection, and idempotency key specifications.",
    pages: [
      {
        pageNumber: 11,
        title: "Gateway Rate Limits & Idempotency",
        content:
          "Enterprise API clients default to 2,000 requests/minute per workspace token. All state-mutating POST endpoints require an Idempotency-Key header valid for 24 hours.",
      },
    ],
    timeline: [
      { label: "Document uploaded", timestamp: "2026-12-03 15:40 UTC", state: "completed" },
      { label: "Text & structure extracted (32 pages)", timestamp: "2026-12-03 15:41 UTC", state: "completed" },
      { label: "Semantic chunking (162 chunks)", timestamp: "2026-12-03 15:42 UTC", state: "completed" },
      { label: "Indexed & available for retrieval", timestamp: "2026-12-03 15:42 UTC", state: "completed" },
    ],
  },
  {
    id: "doc-data-ret",
    name: "Data Retention Policy.pdf",
    fileType: "PDF",
    knowledgeBaseId: "kb-legal",
    knowledgeBaseName: "Legal & Privacy",
    department: "Legal",
    fileSize: "1.6 MB",
    uploadedBy: "Sofia Alvarez",
    uploadDate: "2026-12-02",
    lastUpdated: "4 days ago",
    status: "Indexed",
    chunkCount: 74,
    pageCount: 16,
    embeddingStatus: "Completed (Demo vector index v3)",
    summary:
      "Legal retention schedules across customer contracts, telemetry logs, HR records, and statutory litigation hold exemptions.",
    pages: [
      {
        pageNumber: 6,
        title: "Customer Record Retention Matrix",
        content:
          "Customer account metadata is purged 30 days post-contract expiration unless subject to an active legal hold. Billing invoices are retained for 7 years per statutory tax obligations.",
      },
    ],
    timeline: [
      { label: "Document uploaded", timestamp: "2026-12-02 10:00 UTC", state: "completed" },
      { label: "Text & structure extracted (16 pages)", timestamp: "2026-12-02 10:01 UTC", state: "completed" },
      { label: "Semantic chunking (74 chunks)", timestamp: "2026-12-02 10:01 UTC", state: "completed" },
      { label: "Indexed & available for retrieval", timestamp: "2026-12-02 10:02 UTC", state: "completed" },
    ],
  },
  {
    id: "doc-prod-rel",
    name: "Product Release Guidelines.pdf",
    fileType: "PDF",
    knowledgeBaseId: "kb-prod",
    knowledgeBaseName: "Product Documentation",
    department: "Product",
    fileSize: "2.1 MB",
    uploadedBy: "Liam O'Connor",
    uploadDate: "2026-12-01",
    lastUpdated: "5 days ago",
    status: "Indexed",
    chunkCount: 83,
    pageCount: 20,
    embeddingStatus: "Completed (Demo vector index v3)",
    summary:
      "Release tier checklist (Alpha, Private Beta, GA), feature flag rollout stages, customer changelog approvals, and support readiness.",
    pages: [
      {
        pageNumber: 8,
        title: "GA Readiness Gate Criteria",
        content:
          "General Availability requires 99.95% uptime over a 14-day beta window, completed security review, updated customer documentation, and Support escalation playbooks.",
      },
    ],
    timeline: [
      { label: "Document uploaded", timestamp: "2026-12-01 12:30 UTC", state: "completed" },
      { label: "Text & structure extracted (20 pages)", timestamp: "2026-12-01 12:31 UTC", state: "completed" },
      { label: "Semantic chunking (83 chunks)", timestamp: "2026-12-01 12:31 UTC", state: "completed" },
      { label: "Indexed & available for retrieval", timestamp: "2026-12-01 12:32 UTC", state: "completed" },
    ],
  },
  {
    id: "doc-q4-vendor",
    name: "Q4_Vendor_Risk_Matrix.csv",
    fileType: "CSV",
    knowledgeBaseId: "kb-fin",
    knowledgeBaseName: "Finance & Compliance",
    department: "Finance",
    fileSize: "640 KB",
    uploadedBy: "Rachel Sterling",
    uploadDate: "2026-12-10",
    lastUpdated: "48 mins ago",
    status: "Pending",
    chunkCount: 0,
    pageCount: 1,
    embeddingStatus: "Queued for parsing",
    summary:
      "Quarterly third-party subprocessor security ratings, SOC 2 expiry dates, and data-sharing tier classifications.",
    pages: [
      {
        pageNumber: 1,
        title: "CSV Table Preview",
        content:
          "Vendor,Tier,SOC2_Status,DPA_Signed,Next_Review | Snowflake,Tier-1,Verified,Yes,2027-02-01 | Datadog,Tier-1,Verified,Yes,2027-03-15",
      },
    ],
    timeline: [
      { label: "Document uploaded", timestamp: "2026-12-10 09:50 UTC", state: "completed" },
      { label: "Awaiting worker slot", timestamp: "Pending", state: "pending" },
    ],
  },
  {
    id: "doc-legacy-scan",
    name: "Legacy_SLA_Addendum_Scan.pdf",
    fileType: "PDF",
    knowledgeBaseId: "kb-legal",
    knowledgeBaseName: "Legal & Privacy",
    department: "Legal",
    fileSize: "18.4 MB",
    uploadedBy: "Sofia Alvarez",
    uploadDate: "2026-12-09",
    lastUpdated: "Yesterday",
    status: "Failed",
    chunkCount: 0,
    pageCount: 12,
    embeddingStatus: "Failed — OCR pass timed out on low-DPI scan",
    summary:
      "Scanned legacy customer SLA addendum requiring OCR reprocessing with enhanced contrast.",
    pages: [
      {
        pageNumber: 1,
        title: "Extraction Error Details",
        content:
          "Parser error: Embedded image stream exceeded OCR memory ceiling on page 4. Reprocess with High-Resolution OCR enabled.",
      },
    ],
    timeline: [
      { label: "Document uploaded", timestamp: "2026-12-09 17:10 UTC", state: "completed" },
      { label: "OCR extraction failed on page 4", timestamp: "2026-12-09 17:12 UTC", state: "error" },
    ],
  },
];

export const INITIAL_COLLECTIONS: DocumentCollection[] = [
  {
    id: "col-soc2",
    name: "SOC 2 Type II Audit Readiness",
    description:
      "Core security policies, data retention schedules, and financial compliance controls required for annual auditor review.",
    owner: "Alex Morgan",
    documentIds: ["doc-sec-policy", "doc-data-gov", "doc-fin-comp", "doc-data-ret"],
    tags: ["Compliance", "Audit", "Security"],
    lastUpdated: "2 hours ago",
  },
  {
    id: "col-onboarding",
    name: "New Hire & Engineering Onboarding",
    description:
      "Essential handbooks, deployment guidelines, and API architecture docs for incoming engineers.",
    owner: "Hannah Cho",
    documentIds: ["doc-emp-handbook", "doc-aws-deploy", "doc-api-arch"],
    tags: ["Onboarding", "HR", "Engineering"],
    lastUpdated: "1 day ago",
  },
  {
    id: "col-privacy",
    name: "Customer Privacy & DSR Playbook",
    description:
      "Standard operating procedures and retention policies governing customer data deletion and privacy requests.",
    owner: "Sofia Alvarez",
    documentIds: ["doc-sec-policy", "doc-cust-sop", "doc-data-ret"],
    tags: ["Privacy", "GDPR", "Operations"],
    lastUpdated: "4 hours ago",
  },
  {
    id: "col-launch",
    name: "Enterprise Launch & Operations Kit",
    description:
      "Product release checklists and customer onboarding workflows for enterprise account rollouts.",
    owner: "Liam O'Connor",
    documentIds: ["doc-prod-rel", "doc-cust-onboard", "doc-api-arch"],
    tags: ["Product", "Launch"],
    lastUpdated: "3 days ago",
  },
];

export const DASHBOARD_QUERY_SERIES = {
  "7d": [
    { day: "Dec 5", queries: 284, cited: 271 },
    { day: "Dec 6", queries: 245, cited: 233 },
    { day: "Dec 7", queries: 198, cited: 190 },
    { day: "Dec 8", queries: 342, cited: 329 },
    { day: "Dec 9", queries: 386, cited: 374 },
    { day: "Dec 10", queries: 412, cited: 398 },
    { day: "Dec 11", queries: 368, cited: 356 },
  ],
  "30d": [
    { day: "Nov 12", queries: 210, cited: 197 },
    { day: "Nov 15", queries: 248, cited: 235 },
    { day: "Nov 18", queries: 274, cited: 261 },
    { day: "Nov 21", queries: 260, cited: 248 },
    { day: "Nov 24", queries: 232, cited: 221 },
    { day: "Nov 27", queries: 289, cited: 276 },
    { day: "Nov 30", queries: 318, cited: 305 },
    { day: "Dec 3", queries: 334, cited: 321 },
    { day: "Dec 6", queries: 295, cited: 284 },
    { day: "Dec 9", queries: 386, cited: 374 },
    { day: "Dec 11", queries: 412, cited: 398 },
  ],
  "90d": [
    { day: "Sep W2", queries: 1320, cited: 1230 },
    { day: "Sep W4", queries: 1490, cited: 1402 },
    { day: "Oct W2", queries: 1680, cited: 1591 },
    { day: "Oct W4", queries: 1840, cited: 1756 },
    { day: "Nov W2", queries: 2010, cited: 1924 },
    { day: "Nov W4", queries: 2240, cited: 2158 },
    { day: "Dec W1", queries: 2490, cited: 2405 },
  ],
};

export const RECENT_AI_ACTIVITY = [
  {
    id: "act-1",
    question: "What is the company's data retention policy for customer records?",
    user: "Alex Morgan",
    knowledgeBase: "Information Security",
    timestamp: "14 mins ago",
  },
  {
    id: "act-2",
    question: "Explain our production deployment canary rollout gates on EKS.",
    user: "David Kim",
    knowledgeBase: "Engineering & Technology",
    timestamp: "38 mins ago",
  },
  {
    id: "act-3",
    question: "Compare the FY2026 and FY2025 travel meal reimbursement limits.",
    user: "Rachel Sterling",
    knowledgeBase: "Finance & Compliance",
    timestamp: "1 hour ago",
  },
  {
    id: "act-4",
    question: "What is our primary caregiver parental leave duration?",
    user: "Hannah Cho",
    knowledgeBase: "Human Resources",
    timestamp: "3 hours ago",
  },
];

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: "conv-retention",
    title: "Customer Data Retention Policy",
    knowledgeBaseId: "all",
    searchMode: "Hybrid Search",
    updatedAt: "14 mins ago",
    messages: [
      {
        id: "msg-u-1",
        role: "user",
        content: "What is the company's data retention policy for customer records?",
        timestamp: "10:22 AM",
      },
      {
        id: "msg-a-1",
        role: "assistant",
        timestamp: "10:22 AM",
        content: `### Summary Policy

According to the Information Security Policy, customer records must be retained only for the duration required by the applicable business and legal obligations. Access and deletion must follow the organization's data governance and retention procedures [1].

### Retention & Disposal Rules

- **Active & Post-Contract Retention:** Customer account metadata and active tenant caches are purged within **30 days** of verified contract termination or approved erasure request [1], [2].
- **Statutory Financial Records:** Billing invoices and transaction audit logs are retained for **7 years** to satisfy tax and financial compliance mandates [2].
- **Deletion Approval Workflow:** Erasure requests require dual approval from the Data Steward and Legal Operations before execution across primary databases, object storage, and search indices [2], [3].
- **SLA & Audit Trail:** Verified Data Subject Requests (DSRs) are triaged within **4 hours**, processed within **72 hours**, and recorded with a cryptographic erasure certificate [1], [3].`,
        citations: [
          {
            index: 1,
            documentId: "doc-sec-policy",
            documentTitle: "Information Security Policy.pdf",
            pageNumber: 18,
            relevance: 96,
            knowledgeBase: "Information Security",
            excerpt:
              "Customer records must be retained only for the duration required by the applicable business and legal obligations. Access and deletion must follow the organization's data governance and retention procedures.",
          },
          {
            index: 2,
            documentId: "doc-data-gov",
            documentTitle: "Data Governance Framework.docx",
            pageNumber: 7,
            relevance: 91,
            knowledgeBase: "Operations & SOPs",
            excerpt:
              "Retention windows are mapped by jurisdiction (7 years for financial audit artifacts; 30 days post-offboarding for active tenant caches). All deletion triggers require dual approval from the Data Steward and Legal Operations.",
          },
          {
            index: 3,
            documentId: "doc-cust-sop",
            documentTitle: "Customer Data Handling SOP.pdf",
            pageNumber: 12,
            relevance: 88,
            knowledgeBase: "Operations & SOPs",
            excerpt:
              "Support Operations logs a Privacy Ticket within 4 hours, places a hold on backup restoration overrides, and initiates the Data Erasure Pipeline within 72 hours.",
          },
        ],
        feedback: null,
        metadata: {
          retrievalMode: "Hybrid Search",
          retrievedChunks: 8,
          reranking: "Enabled",
          responseTime: "1.8s",
        },
      },
    ],
  },
  {
    id: "conv-deploy",
    title: "Production EKS Deployment Process",
    knowledgeBaseId: "kb-eng",
    searchMode: "Hybrid Search",
    updatedAt: "Yesterday",
    messages: [
      {
        id: "msg-u-2",
        role: "user",
        content: "Explain our production deployment process.",
        timestamp: "Yesterday, 4:15 PM",
      },
      {
        id: "msg-a-2",
        role: "assistant",
        timestamp: "Yesterday, 4:15 PM",
        content: `### Production Promotion Checklist

All releases into Acme Technologies production EKS clusters follow a gated promotion workflow [1].

- **Peer Review & CI Gates:** Two engineering approvals and passing integration test suites are required prior to merge [1].
- **Canary Rollout Stages:** Traffic shifts incrementally (**5% → 25% → 100%**) with 15-minute automated error-budget checks between stages [1].
- **API Backward Compatibility:** Public gateway endpoints must retain Idempotency-Key support and pass contract checks before rollout [2].`,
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
              "All state-mutating POST endpoints require an Idempotency-Key header valid for 24 hours.",
          },
        ],
        feedback: "up",
        metadata: {
          retrievalMode: "Hybrid Search",
          retrievedChunks: 6,
          reranking: "Enabled",
          responseTime: "1.4s",
        },
      },
    ],
  },
];

export const SUGGESTED_QUESTIONS = [
  "What is our employee leave policy?",
  "Explain our production deployment process.",
  "What are the latest customer data security guidelines?",
  "Compare the current and previous reimbursement policies.",
];

export const SEARCH_CORPUS_CHUNKS: SearchChunkResult[] = [
  {
    chunkId: "chk_9f1a_042",
    documentId: "doc-cust-sop",
    documentTitle: "Customer Data Handling SOP.pdf",
    pageNumber: 12,
    similarityScore: 0.96,
    keywordScore: 0.92,
    knowledgeBaseId: "kb-ops",
    knowledgeBaseName: "Operations & SOPs",
    department: "Operations",
    fileType: "PDF",
    snippet:
      "Upon receiving a verified DSR (Data Subject Request), Support Operations logs a Privacy Ticket within 4 hours, places a hold on backup restoration overrides, and initiates the Data Erasure Pipeline across primary PostgreSQL, object storage, and search indices within 72 hours.",
    metadata: { section: "Procedure 4.1", author: "Elena Rostova", updated: "2026-12-06" },
  },
  {
    chunkId: "chk_4d2b_018",
    documentId: "doc-sec-policy",
    documentTitle: "Information Security Policy.pdf",
    pageNumber: 18,
    similarityScore: 0.94,
    keywordScore: 0.89,
    knowledgeBaseId: "kb-sec",
    knowledgeBaseName: "Information Security",
    department: "Security",
    fileType: "PDF",
    snippet:
      "Customer records must be retained only for the duration required by the applicable business and legal obligations. Access and deletion must follow the organization's data governance and retention procedures. Automated purge jobs execute within 30 days of verified contract termination.",
    metadata: { section: "Section 7.4", author: "Priya Nair", updated: "2026-12-08" },
  },
  {
    chunkId: "chk_2c8e_007",
    documentId: "doc-data-gov",
    documentTitle: "Data Governance Framework.docx",
    pageNumber: 7,
    similarityScore: 0.91,
    keywordScore: 0.85,
    knowledgeBaseId: "kb-ops",
    knowledgeBaseName: "Operations & SOPs",
    department: "Operations",
    fileType: "DOCX",
    snippet:
      "Customer transactional records are classified as Restricted. Retention windows are mapped by jurisdiction (7 years for financial audit artifacts; 30 days post-offboarding for active tenant caches). All deletion triggers require dual approval from the Data Steward and Legal Operations.",
    metadata: { section: "Section 3.2", author: "Marcus Vance", updated: "2026-12-07" },
  },
  {
    chunkId: "chk_7a1c_022",
    documentId: "doc-sec-policy",
    documentTitle: "Information Security Policy.pdf",
    pageNumber: 22,
    similarityScore: 0.87,
    keywordScore: 0.81,
    knowledgeBaseId: "kb-sec",
    knowledgeBaseName: "Information Security",
    department: "Security",
    fileType: "PDF",
    snippet:
      "All erasure certificates must be logged in the immutable compliance ledger with operator ID, ticket reference, and storage region verification.",
    metadata: { section: "Section 9.1", author: "Priya Nair", updated: "2026-12-08" },
  },
  {
    chunkId: "chk_5b3f_006",
    documentId: "doc-data-ret",
    documentTitle: "Data Retention Policy.pdf",
    pageNumber: 6,
    similarityScore: 0.85,
    keywordScore: 0.88,
    knowledgeBaseId: "kb-legal",
    knowledgeBaseName: "Legal & Privacy",
    department: "Legal",
    fileType: "PDF",
    snippet:
      "Customer account metadata is purged 30 days post-contract expiration unless subject to an active legal hold. Billing invoices are retained for 7 years per statutory tax obligations.",
    metadata: { section: "Matrix 2.1", author: "Sofia Alvarez", updated: "2026-12-02" },
  },
  {
    chunkId: "chk_8e0d_014",
    documentId: "doc-emp-handbook",
    documentTitle: "Employee Handbook 2026.pdf",
    pageNumber: 14,
    similarityScore: 0.72,
    keywordScore: 0.54,
    knowledgeBaseId: "kb-hr",
    knowledgeBaseName: "Human Resources",
    department: "HR",
    fileType: "PDF",
    snippet:
      "Full-time employees accrue 22 days of Paid Time Off annually, plus 12 company holidays and 5 wellness days. Parental leave provides 16 weeks of 100% paid leave for primary and secondary caregivers.",
    metadata: { section: "Section 4", author: "Hannah Cho", updated: "2026-12-05" },
  },
  {
    chunkId: "chk_1a9c_009",
    documentId: "doc-aws-deploy",
    documentTitle: "AWS Deployment Guidelines.docx",
    pageNumber: 9,
    similarityScore: 0.69,
    keywordScore: 0.49,
    knowledgeBaseId: "kb-eng",
    knowledgeBaseName: "Engineering & Technology",
    department: "Engineering",
    fileType: "DOCX",
    snippet:
      "All production deployments require two peer approvals, green integration suites, and automated canary promotion (5% -> 25% -> 100% traffic) with error-budget monitoring over 15-minute observation windows.",
    metadata: { section: "Deployment Gates", author: "David Kim", updated: "2026-12-09" },
  },
  {
    chunkId: "chk_6c4e_021",
    documentId: "doc-fin-comp",
    documentTitle: "Financial Compliance Framework.pdf",
    pageNumber: 21,
    similarityScore: 0.66,
    keywordScore: 0.51,
    knowledgeBaseId: "kb-fin",
    knowledgeBaseName: "Finance & Compliance",
    department: "Finance",
    fileType: "PDF",
    snippet:
      "Compared to FY2025, daily meal per-diem increased from $65 to $80 in Tier-1 metros, receipt threshold dropped from $50 to $25 for automated audit compliance, and home-office ergonomic stipends increased to $1,000 annually.",
    metadata: { section: "FY2026 Policy Delta", author: "Rachel Sterling", updated: "2026-12-04" },
  },
];

export const ANALYTICS_DATA = {
  "7d": {
    totalQueries: "2,235",
    avgLatency: "1.64s",
    avgChunks: "7.8",
    satisfaction: "94.6%",
    volume: [
      { date: "Dec 5", queries: 284, successful: 274 },
      { date: "Dec 6", queries: 245, successful: 236 },
      { date: "Dec 7", queries: 198, successful: 191 },
      { date: "Dec 8", queries: 342, successful: 332 },
      { date: "Dec 9", queries: 386, successful: 375 },
      { date: "Dec 10", queries: 412, successful: 401 },
      { date: "Dec 11", queries: 368, successful: 358 },
    ],
  },
  "30d": {
    totalQueries: "8,642",
    avgLatency: "1.72s",
    avgChunks: "8.1",
    satisfaction: "93.8%",
    volume: [
      { date: "Nov 12", queries: 210, successful: 198 },
      { date: "Nov 16", queries: 256, successful: 243 },
      { date: "Nov 20", queries: 284, successful: 271 },
      { date: "Nov 24", queries: 248, successful: 236 },
      { date: "Nov 28", queries: 304, successful: 291 },
      { date: "Dec 2", queries: 338, successful: 325 },
      { date: "Dec 6", queries: 312, successful: 301 },
      { date: "Dec 10", queries: 412, successful: 401 },
    ],
  },
  "90d": {
    totalQueries: "24,180",
    avgLatency: "1.79s",
    avgChunks: "8.3",
    satisfaction: "92.9%",
    volume: [
      { date: "Sep W2", queries: 1320, successful: 1235 },
      { date: "Sep W4", queries: 1490, successful: 1405 },
      { date: "Oct W2", queries: 1680, successful: 1595 },
      { date: "Oct W4", queries: 1840, successful: 1758 },
      { date: "Nov W2", queries: 2010, successful: 1922 },
      { date: "Nov W4", queries: 2240, successful: 2154 },
      { date: "Dec W1", queries: 2490, successful: 2408 },
    ],
  },
};

export const RETRIEVAL_METHOD_DIST = [
  { method: "Hybrid Search", count: 5531, share: 64 },
  { method: "Semantic Search", count: 2160, share: 25 },
  { method: "Keyword Search", count: 951, share: 11 },
];

export const LATENCY_DIST = [
  { bucket: "< 1.0s", queries: 1640 },
  { bucket: "1.0–1.5s", queries: 2980 },
  { bucket: "1.5–2.0s", queries: 2490 },
  { bucket: "2.0–2.5s", queries: 1120 },
  { bucket: "> 2.5s", queries: 412 },
];

export const FEEDBACK_SERIES = [
  { period: "W1", positive: 412, negative: 28 },
  { period: "W2", positive: 468, negative: 24 },
  { period: "W3", positive: 519, negative: 22 },
  { period: "W4", positive: 584, negative: 19 },
];

export const INITIAL_EVALUATION_CASES: EvaluationCase[] = [
  {
    id: "eval-01",
    question: "What is the company's data retention policy for customer records?",
    expectedDocument: "Information Security Policy.pdf",
    retrievedDocuments: [
      "Information Security Policy.pdf",
      "Data Governance Framework.docx",
      "Customer Data Handling SOP.pdf",
    ],
    retrievalScore: 0.96,
    faithfulnessScore: 0.98,
    status: "Passed",
    notes: "Top-1 hit on Section 7.4; zero unsupported claims detected.",
  },
  {
    id: "eval-02",
    question: "How many weeks of paid parental leave do caregivers receive?",
    expectedDocument: "Employee Handbook 2026.pdf",
    retrievedDocuments: ["Employee Handbook 2026.pdf"],
    retrievalScore: 0.95,
    faithfulnessScore: 0.97,
    status: "Passed",
    notes: "Exact match on Section 4 (16 weeks paid leave).",
  },
  {
    id: "eval-03",
    question: "What canary traffic steps are required for production EKS rollouts?",
    expectedDocument: "AWS Deployment Guidelines.docx",
    retrievedDocuments: ["AWS Deployment Guidelines.docx", "API Architecture Documentation.docx"],
    retrievalScore: 0.93,
    faithfulnessScore: 0.95,
    status: "Passed",
    notes: "Retrieved 5% -> 25% -> 100% gate sequence accurately.",
  },
  {
    id: "eval-04",
    question: "What changed in the 2026 travel meal per-diem and receipt rules?",
    expectedDocument: "Financial Compliance Framework.pdf",
    retrievedDocuments: ["Financial Compliance Framework.pdf"],
    retrievalScore: 0.91,
    faithfulnessScore: 0.94,
    status: "Passed",
    notes: "Extracted both FY2025 ($65) and FY2026 ($80) figures.",
  },
  {
    id: "eval-05",
    question: "How quickly must Support Operations acknowledge a verified DSR?",
    expectedDocument: "Customer Data Handling SOP.pdf",
    retrievedDocuments: ["Customer Data Handling SOP.pdf", "Data Retention Policy.pdf"],
    retrievalScore: 0.89,
    faithfulnessScore: 0.92,
    status: "Passed",
    notes: "4-hour triage SLA and 72-hour erasure pipeline verified.",
  },
  {
    id: "eval-06",
    question: "What is the legacy SLA escalation path for Tier-0 outages?",
    expectedDocument: "Legacy_SLA_Addendum_Scan.pdf",
    retrievedDocuments: ["Customer Onboarding SOP.pdf"],
    retrievalScore: 0.61,
    faithfulnessScore: 0.74,
    status: "Review",
    notes: "Expected document failed OCR indexing; fallback hit generic SOP.",
  },
];

export const INITIAL_TEAM_MEMBERS: TeamMember[] = [
  {
    id: "tm-1",
    name: "Alex Morgan",
    email: "alex.morgan@acmetech.io",
    department: "Operations",
    role: "Admin",
    status: "Active",
    lastActive: "Online now",
  },
  {
    id: "tm-2",
    name: "Priya Nair",
    email: "priya.nair@acmetech.io",
    department: "Security",
    role: "Knowledge Manager",
    status: "Active",
    lastActive: "12 mins ago",
  },
  {
    id: "tm-3",
    name: "David Kim",
    email: "david.kim@acmetech.io",
    department: "Engineering",
    role: "Editor",
    status: "Active",
    lastActive: "28 mins ago",
  },
  {
    id: "tm-4",
    name: "Rachel Sterling",
    email: "rachel.sterling@acmetech.io",
    department: "Finance",
    role: "Knowledge Manager",
    status: "Active",
    lastActive: "1 hour ago",
  },
  {
    id: "tm-5",
    name: "Hannah Cho",
    email: "hannah.cho@acmetech.io",
    department: "HR",
    role: "Editor",
    status: "Active",
    lastActive: "2 hours ago",
  },
  {
    id: "tm-6",
    name: "Sofia Alvarez",
    email: "sofia.alvarez@acmetech.io",
    department: "Legal",
    role: "Knowledge Manager",
    status: "Active",
    lastActive: "Yesterday",
  },
  {
    id: "tm-7",
    name: "Liam O'Connor",
    email: "liam.oconnor@acmetech.io",
    department: "Product",
    role: "Editor",
    status: "Active",
    lastActive: "Yesterday",
  },
  {
    id: "tm-8",
    name: "Jordan Blake",
    email: "jordan.blake@acmetech.io",
    department: "Customer Success",
    role: "Viewer",
    status: "Invited",
    lastActive: "Pending invite",
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n-1",
    title: "AWS Deployment Guidelines.docx indexed",
    detail: "118 chunks added to Engineering & Technology.",
    time: "35 mins ago",
    read: false,
    type: "success",
  },
  {
    id: "n-2",
    title: "OCR failed on Legacy_SLA_Addendum_Scan.pdf",
    detail: "Page 4 image stream exceeded OCR memory limit.",
    time: "2 hours ago",
    read: false,
    type: "warning",
  },
  {
    id: "n-3",
    title: "Evaluation suite completed",
    detail: "Recall@5 reached 94.2% across 6 benchmark prompts.",
    time: "Yesterday",
    read: true,
    type: "info",
  },
];

export const INITIAL_SETTINGS: WorkspaceSettings = {
  workspaceName: "Acme Technologies",
  workspaceSlug: "acme-enterprise",
  primaryDomain: "acmetech.io",
  retentionDays: 365,
  defaultVisibility: "Department Only",
  autoIndexNewUploads: true,
  chunkSize: 512,
  chunkOverlap: 64,
  ocrEnabled: true,
  defaultSearchMode: "Hybrid Search",
  topKDefault: 8,
  minRelevanceScore: 0.72,
  rerankingEnabled: true,
  aiModel: "Meridian-Enterprise-v3.2",
  temperature: 0.15,
  strictCitations: true,
  ssoRequired: true,
  auditLoggingEnabled: true,
  piiRedactionEnabled: true,
};

