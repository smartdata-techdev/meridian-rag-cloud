# Meridian RAG Cloud (`meridian-rag-cloud`) — Enterprise Knowledge Cloud

**Tagline:** *Knowledge, connected.*

An enterprise AI knowledge intelligence platform powered by Retrieval-Augmented Generation (RAG). Organizations organize internal knowledge bases, ingest corporate documents, inspect chunk retrieval, and query an evidence-cited AI assistant.

> **Demo Note:** This frontend prototype uses curated enterprise mock data and `localStorage` persistence so every interaction works out of the box without a backend or external API keys.

## Key Pages & Capabilities

- **Dashboard (`/dashboard`):** Workspace KPIs, 7/30/90-day query activity chart, document processing breakdown, recent documents table, employee AI activity feed, and department distribution.
- **AI Assistant (`/assistant`):** Three-pane RAG chat workspace with conversation history, knowledge base & search mode selectors (Hybrid / Semantic / Keyword), inline clickable numbered citations `[1]`, source preview modal, feedback toggles, and illustrative demo retrieval metrics.
- **Knowledge Bases (`/knowledge-bases`):** Card and table views with search, department filters, and create/edit/delete workspace dialogs.
- **Documents (`/documents`):** Drag-and-drop upload simulation (PDF, DOCX, TXT, CSV), multi-facet filters, document detail drawer with processing timeline and extracted text preview, reprocess/delete actions.
- **Collections (`/collections`):** Cross-knowledge-base curated document bundles.
- **Search Explorer (`/search`):** Retrieval inspector with Top-K, minimum relevance score slider, search mode switcher, metadata filters, chunk similarity scoring, and page previews.
- **RAG Analytics (`/analytics`):** Query volume, retrieval method share, latency histogram, KB usage, and positive/negative feedback charts.
- **Evaluation Center (`/evaluation`):** Benchmark metrics (`Recall@5`, `Precision@5`, `MRR`, `Faithfulness`, `Answer Relevancy`, `Context Precision`) with tooltips, golden QA dataset table, and simulated `"Run Evaluation"` runner.
- **Team & Access (`/team`) & Settings (`/settings`):** RBAC member management (`Admin`, `Knowledge Manager`, `Editor`, `Viewer`) and 6-section workspace configuration.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

