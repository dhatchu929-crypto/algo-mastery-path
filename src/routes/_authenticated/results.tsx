import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";

import { PageHeading } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { fetchAttempts, fetchProgress } from "@/lib/api";
import { getUnit } from "@/content";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/results")({
  head: () => ({
    meta: [
      { title: "Results — DESIGN AND ANALYSIS OF ALGORITHMS" },
      {
        name: "description",
        content: "Every unit test and final assessment attempt you have made, with scores.",
      },
      { property: "og:title", content: "Results — DESIGN AND ANALYSIS OF ALGORITHMS" },
      { property: "og:description", content: "Your full attempt history and scores." },
    ],
  }),
  component: Results,
});

function Results() {
  const { data: progress } = useQuery({ queryKey: ["progress"], queryFn: fetchProgress });
  const { data, isLoading } = useQuery({ queryKey: ["attempts"], queryFn: fetchAttempts });

  return (
    <>
      <PageHeading
        eyebrow="Assessment history"
        title="Your results"
        description="Open any attempt to review the questions, your answers and the correct answers."
      />

      {isLoading && <p className="text-sm text-subtle">Loading your attempts…</p>}

      {data && (
        <div className="grid gap-6">
          <section className="surface overflow-hidden">
            <h2 className="border-b border-hairline/70 px-6 py-4 text-base font-semibold">
              Unit tests
            </h2>
            {data.unitAttempts.length === 0 ? (
              <p className="px-6 py-6 text-sm text-subtle">No unit test attempts yet.</p>
            ) : (
              <ul>
                {data.unitAttempts.map((a) => (
                  <li
                    key={a.id}
                    className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline/50 px-6 py-4 last:border-0"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold">
                        Unit {a.unit_id} — {getUnit(a.unit_id)?.short ?? ""}
                      </p>
                      <p className="mt-0.5 text-xs text-subtle">
                        {new Date(a.created_at).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span
                        className={cn(
                          "rounded-xl px-3 py-1 text-xs font-semibold",
                          a.passed
                            ? "bg-success-soft text-success"
                            : "bg-muted text-warning",
                        )}
                      >
                        {a.score} / {a.total} · {a.passed ? "Passed" : "Not passed"}
                      </span>
                      <Link to="/review/unit/$attempt" params={{ attempt: a.id }}>
                        <Button variant="outline" size="sm" className="rounded-xl">
                          Review
                        </Button>
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="surface overflow-hidden">
            <h2 className="border-b border-hairline/70 px-6 py-4 text-base font-semibold">
              Final assessment
            </h2>
            {data.finalAttempts.length === 0 ? (
              <p className="px-6 py-6 text-sm text-subtle">
                No final assessment attempts yet
                {progress && !progress.final_unlocked
                  ? " — pass all five unit tests to unlock it."
                  : "."}
              </p>
            ) : (
              <ul>
                {data.finalAttempts.map((a) => (
                  <li
                    key={a.id}
                    className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline/50 px-6 py-4 last:border-0"
                  >
                    <div>
                      <p className="text-sm font-semibold">Final assessment</p>
                      <p className="mt-0.5 text-xs text-subtle">
                        {new Date(a.created_at).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span
                        className={cn(
                          "rounded-xl px-3 py-1 text-xs font-semibold",
                          a.passed ? "bg-success-soft text-success" : "bg-muted text-warning",
                        )}
                      >
                        {a.score} / {a.total} · {a.passed ? "Passed" : "Not passed"}
                      </span>
                      <Link to="/review/final/$attempt" params={{ attempt: a.id }}>
                        <Button variant="outline" size="sm" className="rounded-xl">
                          Review
                        </Button>
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </>
  );
}
