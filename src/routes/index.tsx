import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, GraduationCap, Layers, ShieldCheck } from "lucide-react";

import { Brand } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { COURSE_NAME, units } from "@/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DESIGN AND ANALYSIS OF ALGORITHMS — Learn and get certified" },
      {
        name: "description",
        content:
          "Five sequentially unlocked units, topic-wise notes, randomised unit tests, a final assessment and a verifiable certificate.",
      },
      {
        property: "og:title",
        content: "DESIGN AND ANALYSIS OF ALGORITHMS — Learn and get certified",
      },
      {
        property: "og:description",
        content:
          "Study each unit, pass its test to unlock the next, then earn a verifiable certificate.",
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-white/60 glass-strong">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Brand />
          <div className="flex items-center gap-2">
            <Link to="/verify">
              <Button variant="ghost" size="sm" className="rounded-xl">
                Verify certificate
              </Button>
            </Link>
            <Link to="/auth">
              <Button size="sm" className="rounded-xl">
                Sign in
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-14">
        <section className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Learning &amp; certification platform
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-5xl">
            {COURSE_NAME}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-subtle">
            Work through five units of structured notes and worked examples. Pass each unit test to
            unlock the next one, then clear the final assessment to earn a verifiable certificate.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/auth">
              <Button size="lg" className="rounded-2xl">
                Start learning <ArrowRight className="size-4" />
              </Button>
            </Link>
            <Link to="/verify">
              <Button size="lg" variant="outline" className="rounded-2xl">
                Verify a certificate
              </Button>
            </Link>
          </div>
        </section>

        <section className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Layers,
              title: "Five units, in order",
              body: "Each unit unlocks only when the previous unit test is passed.",
            },
            {
              icon: GraduationCap,
              title: "Topic-wise notes",
              body: "Definitions, algorithms, dry runs, complexity and common mistakes.",
            },
            {
              icon: ShieldCheck,
              title: "Randomised tests",
              body: "25 questions per unit, drawn and shuffled fresh on every attempt.",
            },
            {
              icon: Award,
              title: "Verifiable certificate",
              body: "Clear the 50-question final assessment to receive a certificate ID.",
            },
          ].map((f) => (
            <div key={f.title} className="surface p-6">
              <span className="grid size-10 place-items-center rounded-xl bg-accent text-brand">
                <f.icon className="size-5" />
              </span>
              <h3 className="mt-4 text-base font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-subtle">{f.body}</p>
            </div>
          ))}
        </section>

        <section className="mt-16">
          <h2 className="text-xl font-bold">The unit ladder</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {units.map((u) => (
              <div key={u.id} className="surface p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                  Unit {u.id}
                </p>
                <h3 className="mt-2 text-base font-semibold">{u.title}</h3>
                <p className="mt-2 text-sm text-subtle">{u.summary}</p>
                <p className="mt-4 text-xs text-faint">{u.syllabus.length} topics</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/60 glass">
        <div className="mx-auto max-w-6xl px-4 py-6 text-center text-xs text-subtle">
          {COURSE_NAME} — learning, assessment and certification platform.
        </div>
      </footer>
    </div>
  );
}
