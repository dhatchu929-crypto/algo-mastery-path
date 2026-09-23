import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ShieldAlert } from "lucide-react";

import { PageHeading } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { fetchAdminStats } from "@/lib/api";
import { getUnit } from "@/content";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Admin dashboard — DESIGN AND ANALYSIS OF ALGORITHMS" },
      {
        name: "description",
        content: "Cohort-level statistics on unit tests, final assessments and certificates.",
      },
      { property: "og:title", content: "Admin dashboard — DESIGN AND ANALYSIS OF ALGORITHMS" },
      { property: "og:description", content: "Course-wide progress and question bank overview." },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const { isAdmin, loading } = useAuth();
  const { data, error } = useQuery({
    queryKey: ["adminStats"],
    queryFn: fetchAdminStats,
    enabled: isAdmin,
  });

  if (loading) return <p className="text-sm text-subtle">Loading…</p>;

  if (!isAdmin)
    return (
      <div className="surface mx-auto max-w-md p-8 text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-muted text-warning">
          <ShieldAlert className="size-6" />
        </span>
        <h1 className="mt-5 text-lg font-bold">Staff access only</h1>
        <p className="mt-2 text-sm text-subtle">
          This dashboard is limited to course staff accounts.
        </p>
        <Link to="/dashboard" className="mt-6 inline-block">
          <Button variant="outline" className="rounded-xl">
            Back to dashboard
          </Button>
        </Link>
      </div>
    );

  return (
    <>
      <PageHeading
        eyebrow="Staff view"
        title="Admin dashboard"
        description="Cohort progress across the five units, the final assessment and certificates issued."
      />

      {error && <p className="text-sm text-destructive">Could not load statistics.</p>}

      {data && (
        <>
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Registered students" value={data.total_students} />
            <Stat label="Students who attempted" value={data.active_students} />
            <Stat label="Final assessment passes" value={data.final_passed} />
            <Stat label="Certificates issued" value={data.certificates} />
          </section>

          <section className="surface mt-6 overflow-hidden">
            <h2 className="border-b border-hairline/70 px-6 py-4 text-base font-semibold">
              Per unit
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-left text-xs uppercase tracking-wide text-faint">
                  <tr>
                    <th className="px-6 py-3">Unit</th>
                    <th className="px-6 py-3">Students passed</th>
                    <th className="px-6 py-3">Attempts</th>
                    <th className="px-6 py-3">Questions in bank</th>
                  </tr>
                </thead>
                <tbody>
                  {data.per_unit.map((u) => (
                    <tr key={u.unit_id} className="border-t border-hairline/50">
                      <td className="px-6 py-3 font-medium">
                        Unit {u.unit_id} — {getUnit(u.unit_id)?.short ?? ""}
                      </td>
                      <td className="px-6 py-3">{u.passed_students}</td>
                      <td className="px-6 py-3">{u.attempts}</td>
                      <td className="px-6 py-3">
                        {data.question_counts[String(u.unit_id)] ?? 0}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="surface mt-6 p-6">
            <h2 className="text-base font-semibold">Final assessment</h2>
            <p className="mt-2 text-sm text-subtle">
              {data.final_attempts} attempt{data.final_attempts === 1 ? "" : "s"} recorded,{" "}
              {data.final_passed} student{data.final_passed === 1 ? "" : "s"} passed and{" "}
              {data.certificates} certificate{data.certificates === 1 ? "" : "s"} issued.
            </p>
          </section>
        </>
      )}
    </>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="surface p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-brand">{label}</p>
      <p className="mt-3 font-display text-2xl font-bold">{value}</p>
    </div>
  );
}
