import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { PageHeading } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { fetchProgress } from "@/lib/api";

export const Route = createFileRoute("/_authenticated/profile")({
  head: () => ({
    meta: [
      { title: "Profile — DESIGN AND ANALYSIS OF ALGORITHMS" },
      {
        name: "description",
        content: "Your student details, as they appear on your certificate.",
      },
      { property: "og:title", content: "Profile — DESIGN AND ANALYSIS OF ALGORITHMS" },
      { property: "og:description", content: "Update the details shown on your certificate." },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const { profile, user, refreshProfile } = useAuth();
  const { data: progress } = useQuery({ queryKey: ["progress"], queryFn: fetchProgress });

  const [fullName, setFullName] = useState("");
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");
  const [college, setCollege] = useState("");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!profile) return;
    setFullName(profile.full_name);
    setDepartment(profile.department);
    setYear(profile.year_of_study);
    setCollege(profile.college);
    setPhone(profile.phone ?? "");
  }, [profile]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setBusy(true);
    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: fullName.trim(),
        department: department.trim(),
        year_of_study: year.trim(),
        college: college.trim(),
        phone: phone.trim() || null,
      })
      .eq("id", user.id);
    setBusy(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    await refreshProfile();
    toast.success("Profile updated");
  }

  const passed = progress?.units.filter((u) => u.passed).length ?? 0;

  return (
    <>
      <PageHeading
        eyebrow="Your account"
        title="Profile"
        description="These details appear on your certificate. Your register number and email cannot be changed."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_18rem]">
        <form onSubmit={save} className="surface grid gap-4 p-6 sm:grid-cols-2">
          <Field label="Full name" className="sm:col-span-2">
            <Input value={fullName} onChange={(e) => setFullName(e.target.value)} required />
          </Field>
          <Field label="Register number">
            <Input value={profile?.register_no ?? ""} disabled />
          </Field>
          <Field label="Email">
            <Input value={profile?.email ?? ""} disabled />
          </Field>
          <Field label="Department">
            <Input value={department} onChange={(e) => setDepartment(e.target.value)} required />
          </Field>
          <Field label="Year of study">
            <Input value={year} onChange={(e) => setYear(e.target.value)} required />
          </Field>
          <Field label="College" className="sm:col-span-2">
            <Input value={college} onChange={(e) => setCollege(e.target.value)} required />
          </Field>
          <Field label="Phone" className="sm:col-span-2">
            <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
          </Field>
          <Button type="submit" disabled={busy} className="rounded-xl sm:col-span-2">
            {busy && <Loader2 className="size-4 animate-spin" />} Save changes
          </Button>
        </form>

        <aside className="surface h-fit p-6">
          <h2 className="text-base font-semibold">Snapshot</h2>
          <dl className="mt-4 grid gap-3 text-sm">
            <Stat label="Units passed" value={`${passed} / 5`} />
            <Stat label="Final best score" value={`${progress?.final_best ?? 0} / 50`} />
            <Stat label="Certificate" value={progress?.certificate_id ?? "Not issued"} />
          </dl>
        </aside>
      </div>
    </>
  );
}

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <Label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-subtle">
        {label}
      </Label>
      {children}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-subtle">{label}</dt>
      <dd className="truncate font-semibold">{value}</dd>
    </div>
  );
}
