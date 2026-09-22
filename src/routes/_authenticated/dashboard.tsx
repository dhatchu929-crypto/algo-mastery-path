import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Award, BookOpen, CheckCircle2, Lock, PlayCircle, Trophy } from "lucide-react";

import { PageHeading } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/hooks/useAuth";
import { fetchProgress } from "@/lib/api";
import { units } from "@/content";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — DESIGN AND ANALYSIS OF ALGORITHMS" },
      {
        name: "description",
        content: "Track your unit progress, test scores and certificate status.",
      },
      { property: "og:title", content: "Dashboard — DESIGN AND ANALYSIS OF ALGORITHMS" },
      { property: "og:description", content: "Your progress through the five course units." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const { profile } = useAuth();
  const { data, isLoading, error } = useQuery({ queryKey: ["progress"], queryFn: fetchProgress });

  if (isLoading) return <p className="text-sm text-subtle">Loading your progress…</p>;
  if (error || !data)
    return <p className="text-sm text-destructive">Could not load your progress.</p>;

  const passedUnits = data.units.filter((u) => u.passed).length;
  const overall = Math.round((passedUnits / 5) * 100);

  return (
    <>
      <PageHeading
        eyebrow="Your course"
        title={profile ? `Welcome back, ${profile.full_name.split(" ")[0]}` : "Welcome back"}
        description="Study each unit, then pass its test to unlock the next one. Clear all five to reach the final assessment."
      />

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Units passed" value={`${passedUnits} / 5`} icon={CheckCircle2} />
        <Stat label="Unit pass mark" value={`${data.unit_pass_mark} / 25`} icon={BookOpen} />
        <Stat
          label="Final assessment"
          value={data.final_passed ? "Passed" : data.final_unlocked ? "Unlocked" : "Locked"}
          icon={Trophy}
        />
        <Stat label="Certificate" value={data.certificate_id ?? "Not issued"} icon={Award} />
      </section>

      <section className="surface mt-6 p-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold">Overall progress</h2>
            <p className="mt-1 text-sm text-subtle">
              {passedUnits} of 5 units cleared
              {data.final_passed ? " · final assessment cleared" : ""}
            </p>
          </div>
          <span className="font-display text-2xl font-bold text-brand">{overall}%</span>
        </div>
        <Progress value={overall} className="mt-4 h-2" />
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-bold">Unit ladder</h2>
        <div className="mt-4 grid gap-4">
          {units.map((unit) => {
            const p = data.units.find((u) => u.unit_id === unit.id)!;
            const topicPct = p.topics_total
              ? Math.round((p.topics_done / p.topics_total) * 100)
              : 0;
            return (
              <div
                key={unit.id}
                className={cn("surface p-6", !p.unlocked && "opacity-70")}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "grid size-8 place-items-center rounded-xl font-display text-sm font-bold",
                          p.passed
                            ? "bg-success-soft text-success"
                            : p.unlocked
                              ? "gradient-chip text-brand-foreground"
                              : "bg-muted text-locked",
                        )}
                      >
                        {p.unlocked ? unit.id : <Lock className="size-4" />}
                      </span>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                        Unit {unit.id}
                        {p.passed && " · passed"}
                      </p>
                    </div>
                    <h3 className="mt-2 text-base font-semibold">{unit.title}</h3>
                    <p className="mt-1 max-w-xl text-sm text-subtle">{unit.summary}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {p.unlocked ? (
                      <>
                        <Link to="/units/$unit" params={{ unit: String(unit.id) }}>
                          <Button variant="outline" className="rounded-xl">
                            <BookOpen className="size-4" /> Learn
                          </Button>
                        </Link>
                        <Link to="/test/$unit" params={{ unit: String(unit.id) }}>
                          <Button className="rounded-xl">
                            <PlayCircle className="size-4" />
                            {p.attempts ? "Retake test" : "Take test"}
                          </Button>
                        </Link>
                      </>
                    ) : (
                      <span className="rounded-xl border border-hairline px-3 py-2 text-xs font-medium text-locked">
                        Pass Unit {unit.id - 1} to unlock
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-faint">
                      Topics studied
                    </p>
                    <Progress value={topicPct} className="mt-2 h-1.5" />
                    <p className="mt-1 text-xs text-subtle">
                      {p.topics_done} / {p.topics_total} topics
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-faint">
                      Best test score
                    </p>
                    <Progress
                      value={Math.round((p.best_score / 25) * 100)}
                      className="mt-2 h-1.5"
                    />
                    <p className="mt-1 text-xs text-subtle">
                      {p.best_score} / 25 · {p.attempts} attempt{p.attempts === 1 ? "" : "s"}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="surface mt-8 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold">Final assessment</h2>
            <p className="mt-1 max-w-xl text-sm text-subtle">
              50 questions drawn from all five units. Score at least {data.final_pass_mark} to earn
              your certificate.
              {!data.final_unlocked && " Pass all five unit tests to unlock it."}
            </p>
            {data.final_attempts > 0 && (
              <p className="mt-2 text-xs text-subtle">
                Best score so far: {data.final_best} / 50 across {data.final_attempts} attempt
                {data.final_attempts === 1 ? "" : "s"}.
              </p>
            )}
          </div>
          {data.final_unlocked ? (
            <Link to="/final">
              <Button className="rounded-xl">
                <Trophy className="size-4" />
                {data.final_passed ? "Retake final" : "Start final assessment"}
              </Button>
            </Link>
          ) : (
            <span className="rounded-xl border border-hairline px-3 py-2 text-xs font-medium text-locked">
              <Lock className="mr-1 inline size-3" /> Locked
            </span>
          )}
        </div>
      </section>
    </>
  );
}

function Stat({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: typeof Award;
}) {
  return (
    <div className="surface p-5">
      <div className="flex items-center gap-2 text-brand">
        <Icon className="size-4" />
        <p className="text-xs font-semibold uppercase tracking-wide">{label}</p>
      </div>
      <p className="mt-3 truncate font-display text-xl font-bold">{value}</p>
    </div>
  );
}
