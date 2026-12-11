import { useState } from "react";
import {
  Plus,
  Send,
  Paperclip,
  Copy,
  ThumbsUp,
  ThumbsDown,
  RotateCcw,
  PanelLeft,
  PanelRight,
  FileText,
  Sparkles,
  Check,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SUGGESTED_QUESTIONS } from "@/data/mock-data";
import { useWorkspace } from "@/context/workspace-context";
import { type CitationSource, type SearchMode } from "@/types/meridian";

function renderFormattedContent(
  text: string,
  citations: CitationSource[] | undefined,
  onCiteClick: (cite: CitationSource) => void,
) {
  const lines = text.split("\n");

  const renderInline = (line: string) => {
    const parts = line.split(/(\[\d+\]|\*\*[^*]+\*\*|`[^`]+`)/g);
    return parts.map((part, idx) => {
      const citeMatch = part.match(/^\[(\d+)\]$/);
      if (citeMatch) {
        const num = Number(citeMatch[1]);
        const found = citations?.find((c) => c.index === num);
        return (
          <button
            key={idx}
            type="button"
            onClick={() => found && onCiteClick(found)}
            className="mx-0.5 inline-flex h-5 items-center rounded bg-[#B7E4C7]/60 px-1.5 text-[11px] font-semibold text-[#111C2D] hover:bg-[#B7E4C7] cursor-pointer align-baseline"
            title={found ? `${found.documentTitle} (Page ${found.pageNumber})` : `Citation ${num}`}
          >
            [{num}]
          </button>
        );
      }
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={idx} className="font-semibold text-[#182333]">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith("`") && part.endsWith("`")) {
        return (
          <code key={idx} className="rounded bg-[#F5F7FA] px-1 py-0.5 font-mono text-xs text-[#111C2D]">
            {part.slice(1, -1)}
          </code>
        );
      }
      return <span key={idx}>{part}</span>;
    });
  };

  return (
    <div className="space-y-2.5 text-sm leading-relaxed text-[#182333]">
      {lines.map((line, i) => {
        if (line.startsWith("### ")) {
          return (
            <h3 key={i} className="pt-1 text-sm font-semibold text-[#111C2D]">
              {line.slice(4)}
            </h3>
          );
        }
        if (line.startsWith("- ")) {
          return (
            <div key={i} className="flex items-start gap-2 pl-1">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#16845B]" />
              <div className="flex-1">{renderInline(line.slice(2))}</div>
            </div>
          );
        }
        if (!line.trim()) return <div key={i} className="h-1" />;
        return <p key={i}>{renderInline(line)}</p>;
      })}
    </div>
  );
}

export function AssistantPage() {
  const {
    conversations,
    activeConversationId,
    setActiveConversationId,
    createNewConversation,
    updateConversationConfig,
    sendMessage,
    regenerateLastResponse,
    setMessageFeedback,
    knowledgeBases,
    openDocumentPreview,
  } = useWorkspace();

  const [showHistory, setShowHistory] = useState(true);
  const [showSources, setShowSources] = useState(true);
  const [input, setInput] = useState("");
  const [attachedFile, setAttachedFile] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeConv =
    conversations.find((c) => c.id === activeConversationId) ?? conversations[0];

  const latestAssistantCitations =
    [...(activeConv?.messages ?? [])]
      .reverse()
      .find((m) => m.role === "assistant" && m.citations && m.citations.length > 0)?.citations ?? [];

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || !activeConv) return;
    const payload = attachedFile ? `${input.trim()} [Attached context: ${attachedFile}]` : input.trim();
    sendMessage(activeConv.id, payload);
    setInput("");
    setAttachedFile(null);
  };

  const handleCopy = (msgId: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(msgId);
    toast.success("Response copied to clipboard");
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="flex h-[calc(100vh-8.5rem)] min-h-[620px] flex-col gap-4">
      {/* Header & Controls */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#182333]">
            Meridian RAG Cloud Assistant
          </h1>
          <p className="mt-0.5 text-sm text-[#64748B]">
            Ask questions across your organization&apos;s knowledge.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowHistory((v) => !v)}
            aria-label="Toggle conversation history"
          >
            <PanelLeft className="h-3.5 w-3.5" aria-hidden="true" />
            History
          </Button>

          <Select
            value={activeConv?.knowledgeBaseId ?? "all"}
            onValueChange={(val) =>
              activeConv && updateConversationConfig(activeConv.id, { knowledgeBaseId: val })
            }
          >
            <SelectTrigger className="h-8 w-[195px] text-xs" aria-label="Knowledge Base Scope">
              <SelectValue placeholder="Knowledge Base" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Knowledge Bases</SelectItem>
              {knowledgeBases.map((kb) => (
                <SelectItem key={kb.id} value={kb.id}>
                  {kb.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={activeConv?.searchMode ?? "Hybrid Search"}
            onValueChange={(val) =>
              activeConv &&
              updateConversationConfig(activeConv.id, { searchMode: val as SearchMode })
            }
          >
            <SelectTrigger className="h-8 w-[160px] text-xs" aria-label="Search Mode">
              <SelectValue placeholder="Search Mode" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Hybrid Search">Hybrid Search</SelectItem>
              <SelectItem value="Semantic Search">Semantic Search</SelectItem>
              <SelectItem value="Keyword Search">Keyword Search</SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowSources((v) => !v)}
            aria-label="Toggle sources panel"
          >
            <PanelRight className="h-3.5 w-3.5" aria-hidden="true" />
            Sources ({latestAssistantCitations.length})
          </Button>

          <Button
            size="sm"
            onClick={() => createNewConversation(activeConv?.knowledgeBaseId ?? "all", activeConv?.searchMode ?? "Hybrid Search")}
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            New Conversation
          </Button>
        </div>
      </div>

      {/* Main 3-Pane Workspace */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left Conversation History */}
        {showHistory && (
          <Card className="hidden lg:flex lg:col-span-3 flex-col overflow-hidden">
            <div className="border-b border-[#E5EAF0] px-4 py-3 text-xs font-semibold text-[#182333]">
              Conversation History
            </div>
            <div className="flex-1 space-y-1 overflow-y-auto p-2">
              {conversations.map((conv) => {
                const isActive = conv.id === activeConv?.id;
                return (
                  <button
                    key={conv.id}
                    type="button"
                    onClick={() => setActiveConversationId(conv.id)}
                    className={`w-full rounded-lg px-3 py-2.5 text-left transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#111C2D] text-white"
                        : "text-[#182333] hover:bg-[#F5F7FA]"
                    }`}
                  >
                    <div className="truncate text-xs font-medium">{conv.title}</div>
                    <div
                      className={`mt-1 flex items-center justify-between text-[11px] ${
                        isActive ? "text-[#B7E4C7]" : "text-[#64748B]"
                      }`}
                    >
                      <span>{conv.searchMode}</span>
                      <span>{conv.updatedAt}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>
        )}

        {/* Center Chat Area */}
        <Card
          className={`flex min-h-0 flex-col overflow-hidden ${
            showHistory && showSources
              ? "lg:col-span-6"
              : showHistory || showSources
                ? "lg:col-span-9"
                : "lg:col-span-12"
          }`}
        >
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {activeConv?.messages.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#111C2D] text-[#B7E4C7]">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-base font-semibold text-[#182333]">
                  Start an evidence-backed query
                </h2>
                <p className="mt-1 max-w-md text-xs text-[#64748B]">
                  Every answer includes verified document citations and page references from your
                  indexed enterprise workspace.
                </p>
                <div className="mt-6 grid w-full max-w-xl grid-cols-1 gap-2 sm:grid-cols-2">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => activeConv && sendMessage(activeConv.id, q)}
                      className="rounded-lg border border-[#E5EAF0] bg-[#F5F7FA]/60 p-3 text-left text-xs font-medium text-[#182333] transition-colors hover:border-[#111C2D]/40 hover:bg-[#F5F7FA] cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              activeConv?.messages.map((msg, idx) => (
                <div key={msg.id} className="space-y-3">
                  {msg.role === "user" ? (
                    <div className="flex justify-end">
                      <div className="max-w-[85%] rounded-[10px] bg-[#111C2D] px-4 py-3 text-sm text-white">
                        <p>{msg.content}</p>
                        <div className="mt-1.5 text-right text-[10px] text-[#B7E4C7]/80">
                          Alex Morgan · {msg.timestamp}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-[10px] border border-[#E5EAF0] bg-white p-5">
                      <div className="mb-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#111C2D] text-[10px] font-bold text-[#B7E4C7]">
                            M
                          </span>
                          <span className="text-xs font-semibold text-[#182333]">
                            Meridian RAG Cloud Intelligence
                          </span>
                          <Badge variant="mint">Verified Citations</Badge>
                        </div>
                        <span className="text-[11px] text-[#64748B]">{msg.timestamp}</span>
                      </div>

                      {renderFormattedContent(msg.content, msg.citations, (cite) =>
                        openDocumentPreview(cite.documentId, cite.pageNumber),
                      )}

                      {/* Inline Source Cards */}
                      {msg.citations && msg.citations.length > 0 && (
                        <div className="mt-4 border-t border-[#E5EAF0] pt-4">
                          <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                            Cited Sources
                          </div>
                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                            {msg.citations.map((cite) => (
                              <button
                                key={`${msg.id}-${cite.index}`}
                                type="button"
                                onClick={() =>
                                  openDocumentPreview(cite.documentId, cite.pageNumber)
                                }
                                className="rounded-lg border border-[#E5EAF0] bg-[#F5F7FA]/70 p-2.5 text-left transition-colors hover:border-[#111C2D]/40 hover:bg-[#F5F7FA] cursor-pointer"
                              >
                                <div className="flex items-center justify-between gap-1">
                                  <span className="rounded bg-[#B7E4C7]/60 px-1.5 py-0.5 text-[10px] font-semibold text-[#111C2D]">
                                    [{cite.index}]
                                  </span>
                                  <span className="text-[10px] font-semibold text-[#16845B]">
                                    {cite.relevance}% relevance
                                  </span>
                                </div>
                                <div className="mt-1.5 truncate text-xs font-medium text-[#182333]">
                                  {cite.documentTitle}
                                </div>
                                <div className="mt-0.5 text-[11px] text-[#64748B]">
                                  Page {cite.pageNumber}
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Metadata & Actions */}
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5EAF0] pt-3">
                        {msg.metadata && (
                          <div
                            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#64748B]"
                            title="Illustrative demo retrieval metrics"
                          >
                            <span>
                              Retrieval Mode:{" "}
                              <strong className="font-medium text-[#182333]">
                                {msg.metadata.retrievalMode}
                              </strong>
                            </span>
                            <span>·</span>
                            <span>
                              Retrieved Chunks:{" "}
                              <strong className="font-medium text-[#182333]">
                                {msg.metadata.retrievedChunks}
                              </strong>
                            </span>
                            <span>·</span>
                            <span>
                              Reranking:{" "}
                              <strong className="font-medium text-[#182333]">
                                {msg.metadata.reranking}
                              </strong>
                            </span>
                            <span>·</span>
                            <span>
                              Response Time:{" "}
                              <strong className="font-medium text-[#182333]">
                                {msg.metadata.responseTime}
                              </strong>
                            </span>
                            <span className="rounded bg-[#F5F7FA] px-1.5 py-0.5 text-[10px]">
                              Demo metrics
                            </span>
                          </div>
                        )}

                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleCopy(msg.id, msg.content)}
                            aria-label="Copy response"
                          >
                            {copiedId === msg.id ? (
                              <Check className="h-3.5 w-3.5 text-[#16845B]" aria-hidden="true" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            Copy
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              activeConv && setMessageFeedback(activeConv.id, msg.id, "up")
                            }
                            aria-label="Mark response helpful"
                            aria-pressed={msg.feedback === "up"}
                            className={msg.feedback === "up" ? "text-[#16845B]" : ""}
                          >
                            <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              activeConv && setMessageFeedback(activeConv.id, msg.id, "down")
                            }
                            aria-label="Mark response unhelpful"
                            aria-pressed={msg.feedback === "down"}
                            className={msg.feedback === "down" ? "text-[#DC5B5B]" : ""}
                          >
                            <ThumbsDown className="h-3.5 w-3.5" aria-hidden="true" />
                          </Button>
                          {idx === (activeConv?.messages.length ?? 0) - 1 && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => activeConv && regenerateLastResponse(activeConv.id)}
                            >
                              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                              Regenerate
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Quick Follow-ups + Composer */}
          <div className="border-t border-[#E5EAF0] bg-[#F5F7FA]/60 p-3.5">
            {activeConv && activeConv.messages.length > 0 && (
              <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-medium text-[#64748B]">Suggested:</span>
                {SUGGESTED_QUESTIONS.slice(0, 3).map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(activeConv.id, q)}
                    className="rounded-full border border-[#E5EAF0] bg-white px-2.5 py-1 text-[11px] text-[#182333] hover:border-[#111C2D]/40 cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {attachedFile && (
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-md border border-[#E5EAF0] bg-white px-2.5 py-1 text-xs">
                <FileText className="h-3.5 w-3.5 text-[#16845B]" aria-hidden="true" />
                <span>{attachedFile}</span>
                <button
                  type="button"
                  onClick={() => setAttachedFile(null)}
                  aria-label="Remove attachment"
                >
                  <X className="h-3 w-3 text-[#64748B]" aria-hidden="true" />
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex items-end gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => {
                  setAttachedFile("Vendor_Compliance_Checklist_Q4.pdf");
                  toast.info("Attached Vendor_Compliance_Checklist_Q4.pdf to query context");
                }}
                aria-label="Attach context document"
              >
                <Paperclip className="h-4 w-4" aria-hidden="true" />
              </Button>
              <label htmlFor="assistant-chat-input" className="visually-hidden">
                Ask Meridian RAG Cloud Assistant
              </label>
              <textarea
                id="assistant-chat-input"
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    handleSubmit();
                  }
                }}
                placeholder="Ask a question across your organization's documents..."
                className="min-h-[38px] max-h-28 flex-1 resize-none rounded-lg border border-[#E5EAF0] bg-white px-3 py-2 text-sm text-[#182333] placeholder:text-[#94A3B8] focus:border-[#111C2D]"
              />
              <Button type="submit" disabled={!input.trim()}>
                <Send className="h-4 w-4" aria-hidden="true" />
                Send
              </Button>
            </form>
          </div>
        </Card>

        {/* Right Sources Panel */}
        {showSources && (
          <Card className="hidden lg:flex lg:col-span-3 flex-col overflow-hidden">
            <div className="border-b border-[#E5EAF0] px-4 py-3">
              <div className="text-xs font-semibold text-[#182333]">Evidence Sources</div>
              <div className="text-[11px] text-[#64748B]">
                Click any source to inspect page context
              </div>
            </div>
            <div className="flex-1 space-y-2.5 overflow-y-auto p-3">
              {latestAssistantCitations.length === 0 ? (
                <div className="rounded-lg border border-dashed border-[#E5EAF0] p-4 text-center text-xs text-[#64748B]">
                  Retrieved document chunks and citations will appear here once you ask a question.
                </div>
              ) : (
                latestAssistantCitations.map((cite) => (
                  <button
                    key={`panel-${cite.index}`}
                    type="button"
                    onClick={() => openDocumentPreview(cite.documentId, cite.pageNumber)}
                    className="w-full rounded-lg border border-[#E5EAF0] bg-white p-3 text-left transition-colors hover:border-[#111C2D]/40 hover:bg-[#F5F7FA] cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="mint">Source [{cite.index}]</Badge>
                      <span className="text-[11px] font-semibold text-[#16845B] tabular-nums">
                        {cite.relevance}% match
                      </span>
                    </div>
                    <div className="mt-2 flex items-start gap-2">
                      <FileText
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#111C2D]"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[#182333]">
                          {cite.documentTitle}
                        </p>
                        <p className="text-[11px] text-[#64748B]">
                          {cite.knowledgeBase} · Page {cite.pageNumber}
                        </p>
                      </div>
                    </div>
                    <p className="mt-2 line-clamp-3 text-[11px] leading-relaxed text-[#64748B]">
                      &ldquo;{cite.excerpt}&rdquo;
                    </p>
                  </button>
                ))
              )}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

