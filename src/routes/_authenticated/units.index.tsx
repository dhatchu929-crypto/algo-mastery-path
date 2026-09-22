import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, Lock } from "lucide-react";

import { PageHeading } from "@/components/AppShell";
import { fetchProgress } from "@/lib/api";
import { units } from "@/content";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/units/")({
  head: () => ({
    meta: [
      { title: "Syllabus — DESIGN AND ANALYSIS OF ALGORITHMS" },
      {
        name: "description",
        content: "The complete five-unit syllabus with every topic covered in the course.",
      },
      { property: "og:title", content: "Syllabus — DESIGN AND ANALYSIS OF ALGORITHMS" },
      { property: "og:description", content: "All five units and their topics at a glance." },
    ],
  }),
  component: Syllabus,
});

function Syllabus() {
  const { data } = useQuery({ queryKey: ["progress"], queryFn: fetchProgress });

  return (
    <>
      <PageHeading
        eyebrow="Course syllabus"
        title="Five units, thirty-three topics"
        description="Each unit opens once you clear the previous unit test. Topics are marked as studied when you finish reading them."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {units.map((unit) => {
          const p = data?.units.find((u) => u.unit_id === unit.id);
          const unlocked = p?.unlocked ?? unit.id === 1;
          return (
            <div key={unit.id} className={cn("surface p-6", !unlocked && "opacity-70")}>
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                  Unit {unit.id} · {unit.short}
                </p>
                {p?.passed ? (
                  <CheckCircle2 className="size-4 text-success" />
                ) : !unlocked ? (
                  <Lock className="size-4 text-locked" />
                ) : null}
              </div>
              <h2 className="mt-2 text-base font-semibold">{unit.title}</h2>
              <p className="mt-1 text-sm text-subtle">{unit.summary}</p>
              <ol className="mt-4 grid gap-1.5 text-sm">
                {unit.syllabus.map((t, i) => (
                  <li key={t} className="flex gap-2 text-subtle">
                    <span className="text-faint">{i + 1}.</span>
                    {t}
                  </li>
                ))}
              </ol>
              {unlocked && (
                <Link
                  to="/units/$unit"
                  params={{ unit: String(unit.id) }}
                  className="mt-5 inline-block text-sm font-semibold text-brand"
                >
                  Open unit {unit.id} →
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
