import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle2, Clock, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { QuizQuestion, SubmitResult } from "@/lib/api";

export function QuizRunner({
  title,
  subtitle,
  questions,
  minutes,
  passMark,
  onSubmit,
  reviewTo,
}: {
  title: string;
  subtitle: string;
  questions: QuizQuestion[];
  minutes: number;
  passMark: number;
  onSubmit: (answers: { question_id: string; answer: string | null }[]) => Promise<SubmitResult>;
  reviewTo: (attemptId: string) => { to: string; params: Record<string, string> };
}) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [index, setIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(minutes * 60);

  const answeredCount = Object.keys(answers).length;
  const current = questions[index];

  const submit = useMemo(
    () => async () => {
      setBusy(true);
      try {
        const payload = questions.map((q) => ({
          question_id: q.id,
          answer: answers[q.id] ?? null,
        }));
        setResult(await onSubmit(payload));
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Could not submit the test");
      } finally {
        setBusy(false);
      }
    },
    [answers, questions, onSubmit],
  );

  useEffect(() => {
    if (result) return;
    const id = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [result]);

  useEffect(() => {
    if (!result && secondsLeft === 0 && !busy) void submit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, result]);

  if (result) {
    const link = reviewTo(result.attempt_id);
    return (
      <div className="surface mx-auto max-w-xl p-8 text-center">
        <span
          className={cn(
            "mx-auto grid size-14 place-items-center rounded-2xl",
            result.passed ? "bg-success-soft text-success" : "bg-muted text-warning",
          )}
        >
          {result.passed ? (
            <CheckCircle2 className="size-7" />
          ) : (
            <AlertTriangle className="size-7" />
          )}
        </span>
        <h2 className="mt-5 text-2xl font-bold">
          {result.passed ? "Passed" : "Not passed yet"}
        </h2>
        <p className="mt-2 text-sm text-subtle">
          You scored{" "}
          <span className="font-semibold text-ink">
            {result.score} / {result.total}
          </span>{" "}
          and the pass mark is {result.pass_mark}.
        </p>
        {result.certificate_id && (
          <p className="mt-3 text-sm text-subtle">
            Certificate <span className="font-semibold text-ink">{result.certificate_id}</span> is
            ready.
          </p>
        )}
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to={link.to} params={link.params}>
            <Button className="rounded-xl">Review answers</Button>
          </Link>
          <Link to="/dashboard">
            <Button variant="outline" className="rounded-xl">
              Back to dashboard
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (!current) return null;

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_16rem]">
      <div className="surface p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">{title}</p>
            <p className="mt-1 text-sm text-subtle">{subtitle}</p>
          </div>
          <span
            className={cn(
              "flex items-center gap-2 rounded-xl border border-hairline px-3 py-1.5 text-sm font-semibold",
              secondsLeft < 120 ? "text-destructive" : "text-subtle",
            )}
          >
            <Clock className="size-4" /> {mm}:{ss}
          </span>
        </div>

        <Progress value={((index + 1) / questions.length) * 100} className="mt-5 h-1.5" />

        <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-faint">
          Question {index + 1} of {questions.length}
          {current.unit_id ? ` · Unit ${current.unit_id}` : ""}
        </p>
        <h2 className="mt-2 text-lg font-semibold leading-snug">{current.stem}</h2>

        <div className="mt-5 grid gap-2.5">
          {current.options.map((opt) => {
            const selected = answers[current.id] === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setAnswers((a) => ({ ...a, [current.id]: opt }))}
                className={cn(
                  "rounded-2xl border px-4 py-3 text-left text-sm transition",
                  selected
                    ? "border-brand bg-accent font-medium text-brand"
                    : "border-hairline bg-card hover:border-brand-soft",
                )}
              >
                {opt}
              </button>
            );
          })}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
          <Button
            variant="outline"
            className="rounded-xl"
            disabled={index === 0}
            onClick={() => setIndex((i) => i - 1)}
          >
            Previous
          </Button>
          {index < questions.length - 1 ? (
            <Button className="rounded-xl" onClick={() => setIndex((i) => i + 1)}>
              Next question
            </Button>
          ) : (
            <Button className="rounded-xl" disabled={busy} onClick={() => void submit()}>
              {busy && <Loader2 className="size-4 animate-spin" />} Submit test
            </Button>
          )}
        </div>
      </div>

      <aside className="surface h-fit p-5">
        <p className="text-sm font-semibold">Answer sheet</p>
        <p className="mt-1 text-xs text-subtle">
          {answeredCount} of {questions.length} answered · pass mark {passMark}
        </p>
        <div className="mt-4 grid grid-cols-5 gap-2">
          {questions.map((q, i) => (
            <button
              key={q.id}
              type="button"
              onClick={() => setIndex(i)}
              className={cn(
                "grid aspect-square place-items-center rounded-lg border text-xs font-semibold transition",
                i === index && "ring-2 ring-brand",
                answers[q.id]
                  ? "border-brand bg-accent text-brand"
                  : "border-hairline bg-card text-faint",
              )}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <Button
          className="mt-5 w-full rounded-xl"
          disabled={busy}
          onClick={() => void submit()}
philosophy        >
          {busy && <Loader2 className="size-4 animate-spin" />} Submit test
        </Button>
      </aside>
    </div>
  );
}
