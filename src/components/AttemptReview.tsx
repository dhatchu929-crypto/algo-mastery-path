import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { Check, X } from "lucide-react";

import { PageHeading } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { fetchReview } from "@/lib/api";
import { cn } from "@/lib/utils";

export function AttemptReview({
  attemptId,
  isFinal,
}: {
  attemptId: string;
  isFinal: boolean;
}) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["review", attemptId, isFinal],
    queryFn: () => fetchReview(attemptId, isFinal),
  });

  const correct = (data ?? []).filter((r) => r.is_correct).length;

  return (
    <>
      <PageHeading
        eyebrow={isFinal ? "Final assessment" : "Unit test"}
        title="Answer review"
        {...(data
          ? { description: `You answered ${correct} of ${data.length} questions correctly.` }
          : {})}
        actions={
          <Link to="/results">
            <Button variant="outline" className="rounded-xl">
              All results
            </Button>
          </Link>
        }
      />

      {isLoading && <p className="text-sm text-subtle">Loading your answers…</p>}
      {error && (
        <p className="text-sm text-destructive">
          {error instanceof Error ? error.message : "Could not load this attempt."}
        </p>
      )}

      <div className="grid gap-4">
        {(data ?? []).map((row, i) => (
          <div key={i} className="surface p-6">
            <div className="flex items-start gap-3">
              <span
                className={cn(
                  "grid size-7 shrink-0 place-items-center rounded-lg",
                  row.is_correct ? "bg-success-soft text-success" : "bg-muted text-destructive",
                )}
              >
                {row.is_correct ? <Check className="size-4" /> : <X className="size-4" />}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-faint">
                  Question {i + 1}
                </p>
                <p className="mt-1 text-sm font-semibold leading-snug">{row.stem}</p>
              </div>
            </div>

            <div className="mt-4 grid gap-2">
              {row.options.map((opt) => {
                const isCorrect = opt === row.correct_answer;
                const isChosen = opt === row.selected_answer;
                return (
                  <div
                    key={opt}
                    className={cn(
                      "rounded-2xl border px-4 py-2.5 text-sm",
                      isCorrect && "border-success bg-success-soft font-medium",
                      !isCorrect && isChosen && "border-destructive bg-muted",
                      !isCorrect && !isChosen && "border-hairline bg-card text-subtle",
                    )}
                  >
                    {opt}
                    {isChosen && !isCorrect && (
                      <span className="ml-2 text-xs font-semibold text-destructive">
                        your answer
                      </span>
                    )}
                    {isCorrect && (
                      <span className="ml-2 text-xs font-semibold text-success">
                        correct answer
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {!row.selected_answer && (
              <p className="mt-3 text-xs font-medium text-warning">You left this unanswered.</p>
            )}
            {row.explanation && (
              <p className="mt-4 rounded-2xl bg-accent px-4 py-3 text-sm text-subtle">
                {row.explanation}
              </p>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
