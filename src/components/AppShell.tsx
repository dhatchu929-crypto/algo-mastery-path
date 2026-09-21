import { Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import {
  Award,
  Bell,
  BookOpen,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  Shield,
  UserRound,
  X,
} from "lucide-react";

import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { COURSE_NAME, fetchNotifications, markNotificationsRead } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/units", label: "Syllabus", icon: BookOpen },
  { to: "/results", label: "Results", icon: ListChecks },
  { to: "/certificate", label: "Certificate", icon: Award },
  { to: "/profile", label: "Profile", icon: UserRound },
] as const;

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl gradient-chip font-display text-sm font-bold text-brand-foreground">
        AL
      </span>
      {!compact && (
        <span className="font-display text-[0.82rem] font-semibold leading-tight tracking-tight sm:text-sm">
          {COURSE_NAME}
        </span>
      )}
    </div>
  );
}

function NotificationBell() {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();
  const { data = [] } = useQuery({ queryKey: ["notifications"], queryFn: fetchNotifications });
  const unread = data.filter((n) => !n.read);

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Notifications"
        onClick={async () => {
          const next = !open;
          setOpen(next);
          if (next && unread.length) {
            await markNotificationsRead(unread.map((n) => n.id));
            void queryClient.invalidateQueries({ queryKey: ["notifications"] });
          }
        }}
        className="relative grid size-10 place-items-center rounded-xl border border-white/70 glass text-subtle transition hover:text-brand"
      >
        <Bell className="size-4" />
        {unread.length > 0 && (
          <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-brand text-[0.65rem] font-semibold text-brand-foreground">
            {unread.length}
          </span>
        )}
      </button>
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-80 max-w-[85vw] overflow-hidden rounded-2xl border border-white/70 glass-strong ring-soft">
          <div className="flex items-center justify-between border-b border-hairline/70 px-4 py-3">
            <p className="font-display text-sm font-semibold">Notifications</p>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close">
              <X className="size-4 text-subtle" />
            </button>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {data.length === 0 && (
              <p className="px-4 py-6 text-sm text-subtle">Nothing here yet.</p>
            )}
            {data.map((n) => (
              <div key={n.id} className="border-b border-hairline/50 px-4 py-3 last:border-0">
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "dot",
                      n.kind === "success" && "bg-success",
                      n.kind === "warning" && "bg-warning",
                      n.kind !== "success" && n.kind !== "warning" && "bg-brand",
                    )}
                  />
                  <p className="text-sm font-semibold">{n.title}</p>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-subtle">{n.body}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const { profile, isAdmin } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [menuOpen, setMenuOpen] = useState(false);

  const nav = isAdmin ? [...NAV, { to: "/admin", label: "Admin", icon: Shield } as const] : NAV;

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    void navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-white/60 glass-strong no-print">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <Link to="/dashboard" className="min-w-0 flex-1">
            <Brand />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-xl px-3 py-2 text-sm font-medium text-subtle transition hover:bg-accent hover:text-brand"
                activeProps={{ className: "bg-accent text-brand" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <NotificationBell />

          <div className="hidden items-center gap-2 lg:flex">
            {profile && (
              <span className="max-w-[10rem] truncate text-sm font-medium">
                {profile.full_name}
              </span>
            )}
            <Button variant="outline" size="sm" onClick={signOut} className="rounded-xl">
              <LogOut className="size-4" /> Sign out
            </Button>
          </div>

          <button
            type="button"
            aria-label="Menu"
            onClick={() => setMenuOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-xl border border-white/70 glass lg:hidden"
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-hairline/60 px-4 py-3 lg:hidden">
            <div className="grid gap-1">
              {nav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-subtle transition hover:bg-accent hover:text-brand"
                  activeProps={{ className: "bg-accent text-brand" }}
                >
                  <item.icon className="size-4" /> {item.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={signOut}
                className="flex items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium text-subtle hover:bg-accent"
              >
                <LogOut className="size-4" /> Sign out
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>

      <footer className="border-t border-white/60 glass no-print">
        <div className="mx-auto max-w-6xl px-4 py-6 text-center text-xs text-subtle">
          {COURSE_NAME} — learning, assessment and certification platform.
        </div>
      </footer>
    </div>
  );
}

export function PageHeading({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">{eyebrow}</p>
        )}
        <h1 className="mt-1 text-2xl font-bold sm:text-3xl">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-sm text-subtle">{description}</p>}
      </div>
      {actions}
    </div>
  );
}
