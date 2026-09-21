import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { BadgeCheck, Loader2, SearchX } from "lucide-react";

import { Brand } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { COURSE_NAME, verifyCertificate } from "@/lib/api";

type Result = Awaited<ReturnType<typeof verifyCertificate>>;

export const Route = createFileRoute("/verify")({
  head: () => ({
    meta: [
      { title: "Verify a certificate — DESIGN AND ANALYSIS OF ALGORITHMS" },
      {
        name: "description",
        content:
          "Check whether a DESIGN AND ANALYSIS OF ALGORITHMS certificate ID is genuine and see the holder's result.",
      },
      {
        property: "og:title",
        content: "Verify a certificate — DESIGN AND ANALYSIS OF ALGORITHMS",
      },
      {
        property: "og:description",
        content: "Enter a certificate ID to confirm it was issued by this platform.",
      },
    ],
  }),
  component: VerifyPage,
});

function VerifyPage() {
  const [certId, setCertId] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);

  async function check(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      setResult(await verifyCertificate(certId));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Verification failed");
      setResult(undefined);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-white/60 glass-strong">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/">
            <Brand />
          </Link>
          <Link to="/auth">
            <Button size="sm" variant="outline" className="rounded-xl">
              Sign in
            </Button>
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-xl flex-1 px-4 py-14">
        <div className="surface p-7">
          <h1 className="text-2xl font-bold">Verify a certificate</h1>
          <p className="mt-2 text-sm text-subtle">
            Enter the certificate ID printed on the certificate to confirm it is genuine.
          </p>

          <form onSubmit={check} className="mt-6 flex flex-wrap gap-3">
            <Input
              value={certId}
              onChange={(e) => setCertId(e.target.value)}
              placeholder="DAA-CERT-XXXXXX"
              className="min-w-0 flex-1"
              required
            />
            <Button type="submit" disabled={busy} className="rounded-xl">
              {busy && <Loader2 className="size-4 animate-spin" />} Verify
            </Button>
          </form>

          {error && <p className="mt-4 text-sm text-destructive">{error}</p>}

          {result === null && (
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-hairline bg-muted/60 p-4">
              <SearchX className="mt-0.5 size-5 text-subtle" />
              <div>
                <p className="text-sm font-semibold">No certificate found</p>
                <p className="mt-1 text-sm text-subtle">
                  We could not find a certificate with that ID. Please check it and try again.
                </p>
              </div>
            </div>
          )}

          {result && (
            <div className="mt-6 rounded-2xl border border-success/40 bg-success-soft p-5">
              <div className="flex items-center gap-2 text-success">
                <BadgeCheck className="size-5" />
                <p className="text-sm font-semibold">Genuine certificate</p>
              </div>
              <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                <Row label="Name" value={result.full_name} />
                <Row label="Register number" value={result.register_no} />
                <Row label="Department" value={result.department} />
                <Row label="College" value={result.college} />
                <Row label="Course" value={COURSE_NAME} />
                <Row label="Certificate ID" value={result.certificate_id} />
                <Row label="Final score" value={`${result.score} / ${result.total}`} />
                <Row
                  label="Completed on"
                  value={new Date(result.completion_date).toLocaleDateString()}
                />
              </dl>
            </div>
          )}
        </div>
      </main>

      <footer className="border-t border-white/60 glass">
        <div className="mx-auto max-w-6xl px-4 py-6 text-center text-xs text-subtle">
          {COURSE_NAME} — learning, assessment and certification platform.
        </div>
      </footer>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wide text-subtle">{label}</dt>
      <dd className="mt-0.5 text-sm font-medium">{value}</dd>
    </div>
  );
}
