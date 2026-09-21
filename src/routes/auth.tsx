import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Brand } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { COURSE_NAME, registerNoAvailable } from "@/lib/api";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in — DESIGN AND ANALYSIS OF ALGORITHMS" },
      {
        name: "description",
        content:
          "Sign in or create a student account to study DESIGN AND ANALYSIS OF ALGORITHMS and take unit tests.",
      },
      { property: "og:title", content: "Sign in — DESIGN AND ANALYSIS OF ALGORITHMS" },
      {
        property: "og:description",
        content: "Create your student account to start the course and track your progress.",
      },
    ],
  }),
  component: AuthPage,
});

const DEPARTMENTS = [
  "Computer Science and Engineering",
  "Information Technology",
  "Artificial Intelligence and Data Science",
  "Electronics and Communication Engineering",
  "Electrical and Electronics Engineering",
  "Mechanical Engineering",
  "Other",
];

const YEARS = ["First Year", "Second Year", "Third Year", "Fourth Year"];

function AuthPage() {
  const navigate = useNavigate();
  const { session, loading } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [busy, setBusy] = useState(false);
  const [checkEmail, setCheckEmail] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [registerNo, setRegisterNo] = useState("");
  const [department, setDepartment] = useState(DEPARTMENTS[0]!);
  const [year, setYear] = useState(YEARS[1]!);
  const [college, setCollege] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (!loading && session) void navigate({ to: "/dashboard", replace: true });
  }, [loading, session, navigate]);

  async function handleSignIn(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Signed in");
    void navigate({ to: "/dashboard", replace: true });
  }

  async function handleSignUp(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }
    setBusy(true);
    try {
      const reg = registerNo.trim();
      const free = await registerNoAvailable(reg);
      if (!free) {
        toast.error("That register number is already registered.");
        return;
      }
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: window.location.origin,
          data: {
            full_name: fullName.trim(),
            register_no: reg,
            department,
            year_of_study: year,
            college: college.trim(),
            phone: phone.trim() || null,
            email: email.trim(),
          },
        },
      });
      if (error) {
        toast.error(error.message);
        return;
      }
      if (!data.session) {
        setCheckEmail(true);
        return;
      }
      toast.success("Account created");
      void navigate({ to: "/dashboard", replace: true });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Sign up failed");
    } finally {
      setBusy(false);
    }
  }

  if (checkEmail) {
    return (
      <Centered>
        <h1 className="text-xl font-bold">Confirm your email</h1>
        <p className="mt-3 text-sm text-subtle">
          We sent a confirmation link to <span className="font-medium">{email}</span>. Open it to
          activate your account, then come back and sign in.
        </p>
        <Button
          className="mt-6 w-full rounded-xl"
          variant="outline"
          onClick={() => {
            setCheckEmail(false);
            setMode("signin");
          }}
        >
          Back to sign in
        </Button>
      </Centered>
    );
  }

  return (
    <Centered wide={mode === "signup"}>
      <div className="mb-6 flex items-center justify-between gap-3">
        <Link to="/">
          <Brand compact />
        </Link>
        <span className="text-xs text-faint">{COURSE_NAME}</span>
      </div>

      <h1 className="text-xl font-bold">
        {mode === "signin" ? "Sign in to continue" : "Create your student account"}
      </h1>
      <p className="mt-2 text-sm text-subtle">
        {mode === "signin"
          ? "Pick up where you left off in the unit ladder."
          : "Your details appear on your certificate, so please enter them carefully."}
      </p>

      <form
        onSubmit={mode === "signin" ? handleSignIn : handleSignUp}
        className="mt-6 grid gap-4 sm:grid-cols-2"
      >
        {mode === "signup" && (
          <>
            <Field label="Full name" className="sm:col-span-2">
              <Input value={fullName} onChange={(e) => setFullName(e.target.value)} required />
            </Field>
            <Field label="Register number">
              <Input value={registerNo} onChange={(e) => setRegisterNo(e.target.value)} required />
            </Field>
            <Field label="Phone (optional)">
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
            </Field>
            <Field label="Department">
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="h-10 w-full rounded-xl border border-input bg-card px-3 text-sm"
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </Field>
            <Field label="Year of study">
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="h-10 w-full rounded-xl border border-input bg-card px-3 text-sm"
              >
                {YEARS.map((y) => (
                  <option key={y}>{y}</option>
                ))}
              </select>
            </Field>
            <Field label="College" className="sm:col-span-2">
              <Input value={college} onChange={(e) => setCollege(e.target.value)} required />
            </Field>
          </>
        )}

        <Field label="Email" className="sm:col-span-2">
          <Input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Field>
        <Field label="Password" className="sm:col-span-2">
          <Input
            type="password"
            autoComplete={mode === "signin" ? "current-password" : "new-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </Field>

        <Button type="submit" disabled={busy} className="mt-1 w-full rounded-xl sm:col-span-2">
          {busy && <Loader2 className="size-4 animate-spin" />}
          {mode === "signin" ? "Sign in" : "Create account"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-subtle">
        {mode === "signin" ? "New here?" : "Already registered?"}{" "}
        <button
          type="button"
          className="font-semibold text-brand"
          onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
        >
          {mode === "signin" ? "Create an account" : "Sign in instead"}
        </button>
      </p>
    </Centered>
  );
}

function Centered({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className={`surface w-full p-7 ${wide ? "max-w-2xl" : "max-w-md"}`}>{children}</div>
    </div>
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
