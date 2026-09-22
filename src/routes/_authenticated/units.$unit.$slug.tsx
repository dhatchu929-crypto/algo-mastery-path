import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import {
  fetchCompletedTopicIds,
  fetchTopicRows,
  markTopicComplete,
} from "@/lib/api";
import { getTopic, getUnit, topicsByUnit } from "@/content";

export const Route = createFileRoute("/_authenticated/units/$unit/$slug")({
  head: () => ({
    meta: [
      { title: "Topic — DESIGN AND ANALYSIS OF ALGORITHMS" },
      {
        name: "description",
        content: "Definition, algorithm, worked dry run, complexity and common mistakes.",
      },
      { property: "og:title", content: "Topic — DESIGN AND ANALYSIS OF ALGORITHMS" },
      {
        property: "og:description",
        content: "Detailed notes for one topic of the course.",
      },
    ],
  }),
  component: TopicPage,
});

function TopicPage() {
  const { unit, slug } = Route.useParams();
  const unitId = Number(unit);
  const topic = getTopic(unitId, slug);
  const info = getUnit(unitId);
  const list = topicsByUnit[unitId] ?? [];
  const idx = list.findIndex((t) => t.slug === slug);
  const prev = idx > 0 ? list[idx - 1] : undefined;
  const next = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : undefined;

  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [saving, setSaving] = useState(false);

  const { data: rows = [] } = useQuery({
    queryKey: ["topicRows", unitId],
    queryFn: () => fetchTopicRows(unitId),
  });
  const { data: done = [] } = useQuery({
    queryKey: ["topicsDone"],
    queryFn: fetchCompletedTopicIds,
  });

  if (!topic || !info) return <p className="text-sm text-destructive">Topic not found.</p>;

  const row = rows.find((r) => r.slug === slug);
  const complete = row ? done.includes(row.id) : false;

  async function markDone() {
    if (!row || !user) return;
    setSaving(true);
    try {
      await markTopicComplete(row.id, user.id);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["topicsDone"] }),
        queryClient.invalidateQueries({ queryKey: ["progress"] }),
      ]);
      toast.success("Marked as studied");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save");
    } finally {
      setSaving(false);
    }
  }

  return (
    <article className="mx-auto max-w-3xl">
      <Link
        to="/units/$unit"
        params={{ unit: String(unitId) }}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-brand"
      >
        <ArrowLeft className="size-4" /> Unit {unitId}: {info.short}
      </Link>

      <h1 className="mt-4 text-3xl font-bold leading-tight">{topic.title}</h1>
      <p className="mt-3 text-base text-subtle">{topic.intro}</p>

      <Section title="Definition">
        <p className="text-sm leading-relaxed">{topic.definition}</p>
      </Section>

      <Section title="Explanation">
        <div className="grid gap-3">
          {topic.explanation.map((para, i) => (
            <p key={i} className="text-sm leading-relaxed">
              {para}
            </p>
          ))}
        </div>
      </Section>

      <Section title="Key concepts">
        <ul className="grid gap-2">
          {topic.keyConcepts.map((k) => (
            <li key={k} className="flex gap-2 text-sm">
              <span className="dot mt-1.5 shrink-0 bg-brand" />
              {k}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Algorithm steps">
        <ol className="grid gap-2">
          {topic.steps.map((s, i) => (
            <li key={i} className="flex gap-3 text-sm">
              <span className="font-display text-xs font-bold text-brand">{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
      </Section>

      {topic.pseudocode && (
        <Section title="Pseudocode">
          <pre className="overflow-x-auto rounded-2xl bg-ink p-4 text-xs leading-relaxed text-brand-foreground">
            <code>{topic.pseudocode}</code>
          </pre>
        </Section>
      )}

      <Section title={`Worked example — ${topic.example.title}`}>
        <ol className="grid gap-2">
          {topic.example.dryRun.map((line, i) => (
            <li key={i} className="flex gap-3 text-sm">
              <span className="text-faint">{i + 1}.</span>
              {line}
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Complexity">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-hairline bg-card p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-faint">Time</p>
            <p className="mt-1 text-sm">{topic.time}</p>
          </div>
          <div className="rounded-2xl border border-hairline bg-card p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-faint">Space</p>
            <p className="mt-1 text-sm">{topic.space}</p>
          </div>
        </div>
      </Section>

      <Section title="Important points">
        <ul className="grid gap-2">
          {topic.important.map((p) => (
            <li key={p} className="flex gap-2 text-sm">
              <span className="dot mt-1.5 shrink-0 bg-cyan-accent" />
              {p}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Common mistakes">
        <ul className="grid gap-2">
          {topic.mistakes.map((p) => (
            <li key={p} className="flex gap-2 text-sm">
              <span className="dot mt-1.5 shrink-0 bg-warning" />
              {p}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Practice questions">
        <ol className="grid gap-2">
          {topic.practice.map((p, i) => (
            <li key={p} className="flex gap-3 text-sm">
              <span className="text-faint">{i + 1}.</span>
              {p}
            </li>
          ))}
        </ol>
      </Section>

      <div className="surface mt-8 flex flex-wrap items-center justify-between gap-3 p-5">
        {complete ? (
          <span className="flex items-center gap-2 text-sm font-semibold text-success">
            <CheckCircle2 className="size-4" /> Studied
          </span>
        ) : (
          <Button onClick={() => void markDone()} disabled={saving} className="rounded-xl">
            {saving && <Loader2 className="size-4 animate-spin" />} Mark as studied
          </Button>
        )}
        <div className="flex flex-wrap gap-2">
          {prev && (
            <Link to="/units/$unit/$slug" params={{ unit: String(unitId), slug: prev.slug }}>
              <Button variant="outline" className="rounded-xl">
                <ArrowLeft className="size-4" /> Previous
              </Button>
            </Link>
          )}
          {next ? (
            <Link to="/units/$unit/$slug" params={{ unit: String(unitId), slug: next.slug }}>
              <Button variant="outline" className="rounded-xl">
                Next <ArrowRight className="size-4" />
              </Button>
            </Link>
          ) : (
            <Link to="/test/$unit" params={{ unit: String(unitId) }}>
              <Button className="rounded-xl">
                Take unit test <ArrowRight className="size-4" />
              </Button>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="surface mt-6 p-6">
      <h2 className="text-base font-semibold">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}
