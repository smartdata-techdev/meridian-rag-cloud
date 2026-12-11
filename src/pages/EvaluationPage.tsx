import { useState } from "react";
import { Play, HelpCircle, CheckCircle2, FileText } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  Progress,
} from "@/components/ui/controls";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { useWorkspace } from "@/context/workspace-context";

const METRIC_INFO = [
  {
    key: "recall",
    label: "Recall@5",
    baseValue: 94.2,
    description:
      "Percentage of queries where the expected ground-truth document appears within the top 5 retrieved chunks.",
  },
  {
    key: "precision",
    label: "Precision@5",
    baseValue: 88.6,
    description:
      "Proportion of the top 5 retrieved chunks that are genuinely relevant to the benchmark question.",
  },
  {
    key: "mrr",
    label: "Mean Reciprocal Rank (MRR)",
    baseValue: 0.91,
    isDecimal: true,
    description:
      "Measures how high the first relevant document ranks on average across all evaluation queries (1.0 = always #1).",
  },
  {
    key: "faithfulness",
    label: "Faithfulness",
    baseValue: 95.8,
    description:
      "Degree to which generated answer statements are directly supported by retrieved source passages without hallucination.",
  },
  {
    key: "relevancy",
    label: "Answer Relevancy",
    baseValue: 93.4,
    description:
      "Measures how completely and directly the generated answer addresses the user's original question.",
  },
  {
    key: "contextPrecision",
    label: "Context Precision",
    baseValue: 90.1,
    description:
      "Evaluates whether relevant context chunks are ranked ahead of less relevant chunks in the retrieval window.",
  },
];

export function EvaluationPage() {
  const { evaluationCases, lastEvaluationRun, updateEvaluationResults } = useWorkspace();
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [metricBoost, setMetricBoost] = useState(0);

  const handleRunEvaluation = () => {
    if (running) return;
    setRunning(true);
    setProgress(18);

    setTimeout(() => setProgress(52), 350);
    setTimeout(() => setProgress(84), 750);
    setTimeout(() => {
      setProgress(100);
      const updated = evaluationCases.map((item) => ({
        ...item,
        retrievalScore:
          item.status === "Review"
            ? 0.78
            : Math.min(0.99, Number((item.retrievalScore + 0.01).toFixed(2))),
        faithfulnessScore:
          item.status === "Review"
            ? 0.84
            : Math.min(0.99, Number((item.faithfulnessScore + 0.01).toFixed(2))),
      }));
      const stamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      updateEvaluationResults(updated, `Today at ${stamp} (Demo run)`);
      setMetricBoost((b) => (b === 0 ? 0.6 : 0.4));
      toast.success("Simulated RAG evaluation run completed across 6 benchmark cases");
      setTimeout(() => {
        setRunning(false);
        setProgress(0);
      }, 300);
    }, 1150);
  };

  return (
    <TooltipProvider>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-[#182333]">
              Evaluation Center
            </h1>
            <p className="mt-1 text-sm text-[#64748B]">
              Measure the quality and reliability of your RAG pipeline.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-[#64748B]">Last run: {lastEvaluationRun}</span>
            <Button onClick={handleRunEvaluation} disabled={running}>
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              {running ? "Running Suite..." : "Run Evaluation"}
            </Button>
          </div>
        </div>

        {running && (
          <Card className="p-4 space-y-2 border-[#16845B]/30 bg-[#B7E4C7]/15">
            <div className="flex items-center justify-between text-xs font-medium text-[#182333]">
              <span>Evaluating retrieval recall, reranking precision, and faithfulness...</span>
              <span className="tabular-nums font-semibold">{progress}%</span>
            </div>
            <Progress value={progress} />
          </Card>
        )}

        {/* Metric Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {METRIC_INFO.map((m) => {
            const displayVal = m.isDecimal
              ? Math.min(0.99, m.baseValue + metricBoost * 0.02).toFixed(2)
              : `${Math.min(99.5, m.baseValue + metricBoost).toFixed(1)}%`;
            return (
              <Card key={m.key} className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#64748B]">{m.label}</span>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        type="button"
                        className="rounded-full p-0.5 text-[#94A3B8] hover:text-[#182333] cursor-help"
                        aria-label={`About ${m.label}`}
                      >
                        <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>{m.description}</TooltipContent>
                  </Tooltip>
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-2xl font-semibold tracking-tight text-[#182333] tabular-nums">
                    {displayVal}
                  </span>
                  <Badge variant="success">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    Illustrative benchmark
                  </Badge>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Evaluation Dataset Table */}
        <Card className="overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5EAF0] px-5 py-4">
            <div>
              <h2 className="text-sm font-semibold text-[#182333]">Evaluation Test Dataset</h2>
              <p className="text-xs text-[#64748B]">
                Golden enterprise QA benchmark comparing expected vs retrieved documents
              </p>
            </div>
            <Badge variant="outline">{evaluationCases.length} benchmark cases</Badge>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-label="Evaluation Dataset Table"
            className="table-scroll-region"
          >
            <table className="w-full text-left text-xs">
              <caption className="visually-hidden">
                RAG evaluation test questions, expected documents, and scores
              </caption>
              <thead className="border-b border-[#E5EAF0] bg-[#F5F7FA] text-[#64748B]">
                <tr>
                  <th scope="col" className="px-5 py-3 font-medium">Test Question</th>
                  <th scope="col" className="px-4 py-3 font-medium">Expected Document</th>
                  <th scope="col" className="px-4 py-3 font-medium">Retrieved Documents</th>
                  <th scope="col" className="px-4 py-3 font-medium">Retrieval Score</th>
                  <th scope="col" className="px-4 py-3 font-medium">Faithfulness Score</th>
                  <th scope="col" className="px-5 py-3 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF0]">
                {evaluationCases.map((tc) => (
                  <tr key={tc.id} className="hover:bg-[#F5F7FA]/75">
                    <td className="px-5 py-3.5 max-w-[280px]">
                      <div className="font-medium text-[#182333]">{tc.question}</div>
                      <div className="mt-0.5 text-[11px] text-[#64748B]">{tc.notes}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#182333]">
                        <FileText className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                        {tc.expectedDocument}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-wrap gap-1">
                        {tc.retrievedDocuments.map((doc) => (
                          <Badge key={doc} variant="outline">
                            {doc}
                          </Badge>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-[#182333] tabular-nums">
                      {(tc.retrievalScore * 100).toFixed(0)}%
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-[#16845B] tabular-nums">
                      {(tc.faithfulnessScore * 100).toFixed(0)}%
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <StatusBadge status={tc.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </TooltipProvider>
  );
}

