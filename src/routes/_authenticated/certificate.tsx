import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useRef, useState } from "react";
import { Award, Download, Lock, Printer } from "lucide-react";

import { PageHeading } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { COURSE_NAME, fetchCertificate, fetchProgress } from "@/lib/api";

export const Route = createFileRoute("/_authenticated/certificate")({
  head: () => ({
    meta: [
      { title: "Certificate — DESIGN AND ANALYSIS OF ALGORITHMS" },
      {
        name: "description",
        content: "View, print and share your course completion certificate.",
      },
      { property: "og:title", content: "Certificate — DESIGN AND ANALYSIS OF ALGORITHMS" },
      { property: "og:description", content: "Your verifiable course completion certificate." },
    ],
  }),
  component: CertificatePage,
});

function CertificatePage() {
  const { profile } = useAuth();
  const certRef = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const { data: progress } = useQuery({ queryKey: ["progress"], queryFn: fetchProgress });
  const { data: cert, isLoading } = useQuery({
    queryKey: ["certificate"],
    queryFn: fetchCertificate,
  });

  async function downloadPdf() {
    if (!certRef.current || !cert) return;
    setBusy(true);
    try {
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import("html2canvas-pro"),
        import("jspdf"),
      ]);
      const canvas = await html2canvas(certRef.current, { scale: 2, backgroundColor: "#ffffff" });
      const pdf = new jsPDF({ orientation: "landscape", unit: "pt", format: "a4" });
      const pw = pdf.internal.pageSize.getWidth();
      const ph = pdf.internal.pageSize.getHeight();
      const ratio = Math.min((pw - 40) / canvas.width, (ph - 40) / canvas.height);
      const w = canvas.width * ratio;
      const h = canvas.height * ratio;
      pdf.addImage(canvas.toDataURL("image/png"), "PNG", (pw - w) / 2, (ph - h) / 2, w, h);
      pdf.save(`certificate-${cert.certificate_id}.pdf`);
    } finally {
      setBusy(false);
    }
  }

  if (isLoading) return <p className="text-sm text-subtle">Loading…</p>;

  if (!cert)
    return (
      <>
        <PageHeading eyebrow="Certification" title="Your certificate" />
        <div className="surface mx-auto max-w-xl p-8 text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-muted text-locked">
            <Lock className="size-6" />
          </span>
          <h2 className="mt-5 text-lg font-bold">Not issued yet</h2>
          <p className="mt-2 text-sm text-subtle">
            Pass all five unit tests, then score at least {progress?.final_pass_mark ?? 30} out of 50
            in the final assessment to receive your certificate.
          </p>
          <Link to="/dashboard" className="mt-6 inline-block">
            <Button variant="outline" className="rounded-xl">
              Back to dashboard
            </Button>
          </Link>
        </div>
      </>
    );

  return (
    <>
      <PageHeading
        eyebrow="Certification"
        title="Your certificate"
        description="Print this page or share the certificate ID for verification."
        actions={
          <div className="flex gap-2 no-print">
            <Button onClick={downloadPdf} disabled={busy} className="rounded-xl">
              <Download className="size-4" /> {busy ? "Preparing…" : "Download PDF"}
            </Button>
            <Button variant="outline" onClick={() => window.print()} className="rounded-xl">
              <Printer className="size-4" /> Print
            </Button>
          </div>
        }
      />

      <div ref={certRef} className="mx-auto max-w-3xl rounded-3xl border-[3px] border-brand/30 bg-card p-8 text-center ring-soft sm:p-12">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl gradient-chip text-brand-foreground">
          <Award className="size-7" />
        </span>
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-brand">
          Certificate of completion
        </p>
        <p className="mt-8 text-sm text-subtle">This certificate is awarded to</p>
        <h2 className="mt-2 font-display text-3xl font-bold">{profile?.full_name ?? "Student"}</h2>
        <p className="mt-1 text-sm text-subtle">
          Register number {profile?.register_no ?? "—"}
          {profile?.department ? ` · ${profile.department}` : ""}
        </p>
        {profile?.college && <p className="text-sm text-subtle">{profile.college}</p>}

        <p className="mt-8 text-sm text-subtle">for successfully completing the course</p>
        <h3 className="mt-2 font-display text-xl font-bold leading-snug">{COURSE_NAME}</h3>

        <p className="mt-8 text-sm text-subtle">
          with a final assessment score of{" "}
          <span className="font-semibold text-ink">
            {cert.score} / {cert.total}
          </span>
        </p>

        <div className="mt-10 grid gap-4 border-t border-hairline pt-6 text-left sm:grid-cols-3">
          <Meta label="Certificate ID" value={cert.certificate_id} />
          <Meta label="Issued on" value={new Date(cert.completion_date).toLocaleDateString()} />
          <Meta label="Verify at" value="/verify" />
        </div>
      </div>
    </>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[0.65rem] font-semibold uppercase tracking-wide text-faint">{label}</p>
      <p className="mt-0.5 text-sm font-semibold">{value}</p>
    </div>
  );
}
