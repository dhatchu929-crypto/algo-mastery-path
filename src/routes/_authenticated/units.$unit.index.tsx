import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { CheckCircle2, PlayCircle } from "lucide-react";

import { PageHeading } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { fetchCompletedTopicIds, fetchProgress, fetchTopicRows } from "@/lib/api";
import { getUnit, topicsByUnit } from "@/content";

export const Route = createFileRoute("/_authenticated/units/$unit/")({
  head: () => ({
    meta: [
      { title: "Unit topics — DESIGN AND ANALYSIS OF ALGORITHMS" },
      { name: "description", content: "Topic-wise notes, worked examples and complexity analysis." },
      { property: "og:title", content: "Unit topics — DESIGN AND ANALYSIS OF ALGORITHMS" },
      { property: "og:description", content: "Study the topics of this unit before taking its test." },
    ],
  }),
  component: UnitPage,
});

function UnitPage() {
  const { unit } = Route.useParams();
  const unitId = Number(unit);
  const navigate = useNavigate();
  const info = getUnit(unitId);

  const { data: progress } = useQuery({ queryKey: ["progress"], queryFn: fetchProgress });
  const { data: rows = [] } = useQuery({
    queryKey: ["topicRows", unitId],
    queryFn: () => fetchTopicRows(unitId),
  });
  const { data: done = [] } = useQuery({
    queryKey: ["topicsDone"],
    queryFn: fetchCompletedTopicIds,
  });

  const unlocked = progress?.units.find((u) => u.unit_id === unitId)?.unlocked;

  useEffect(() => {
    if (progress && unlocked === false) void navigate({ to: "/dashboard", replace: true });
  }, [progress, unlocked, navigate]);

  if (!info) return <p className="text-sm text-destructive">Unknown unit.</p>;

  const content = topicsByUnit[unitId] ?? [];
  const pct = rows.length
    ? Math.round((rows.filter((r) => done.includes(r.id)).length / rows.length) * 100)
    : 0;

  return (
    <>
      <PageHeading
        eyebrow={`Unit ${unitId} · ${info.short}`}
        title={info.title}
        description={info.summary}
        actions={
          <Link to="/test/$unit" params={{ unit: String(unitId) }}>
            <Button className="rounded-xl">
              <PlayCircle className="size-4" /> Take unit test
            </Button>
          </Link>
        }
      />

      <div className="surface p-6">
        <div className="flex items-end justify-between gap-4">
          <p className="text-sm font-semibold">Topics studied</p>
          <span className="text-sm text-subtle">{pct}%</span>
        </div>
        <Progress value={pct} className="mt-3 h-1.5" />
      </div>

      <div className="mt-6 grid gap-3">
        {content.map((topic, i) => {
          const row = rows.find((r) => r.slug === topic.slug);
          const complete = row ? done.includes(row.id) : false;
          return (
            <Link
              key={topic.slug}
              to="/units/$unit/$slug"
              params={{ unit: String(unitId), slug: topic.slug }}
              className="surface flex items-start gap-4 p-5 transition hover:border-brand-soft"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent font-display text-sm font-bold text-brand">
                {i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="text-base font-semibold">{topic.title}</span>
                  {complete && <CheckCircle2 className="size-4 shrink-0 text-success" />}
                </span>
                <span className="mt-1 block text-sm text-subtle">{topic.intro}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
