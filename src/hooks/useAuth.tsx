import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

export type Profile = {
  id: string;
  full_name: string;
  register_no: string;
  email: string;
  department: string;
  year_of_study: string;
  college: string;
  phone: string | null;
};

type AuthContextValue = {
  loading: boolean;
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  isAdmin: boolean;
  refreshProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue>({
  loading: true,
  session: null,
  user: null,
  profile: null,
  isAdmin: false,
  refreshProfile: async () => {},
});

/**
 * Creates the student record from the details captured at sign-up.
 * Sign-up stores them in user metadata because the account may only be
 * confirmed later; the record is created on the first authenticated load.
 */
async function ensureProfile(user: User): Promise<Profile | null> {
  const existing = await supabase
    .from("profiles")
    .select("id, full_name, register_no, email, department, year_of_study, college, phone")
    .eq("id", user.id)
    .maybeSingle();

  if (existing.data) return existing.data as Profile;

  const meta = (user.user_metadata ?? {}) as Record<string, string | undefined>;
  if (!meta['register_no'] || !meta['full_name']) return null;

  const inserted = await supabase
    .from("profiles")
    .insert({
      id: user.id,
      full_name: meta['full_name'],
      register_no: meta['register_no'],
      email: user.email ?? meta['email'] ?? "",
      department: meta['department'] ?? "",
      year_of_study: meta['year_of_study'] ?? "",
      college: meta['college'] ?? "",
      phone: meta['phone'] ?? null,
    })
    .select("id, full_name, register_no, email, department, year_of_study, college, phone")
    .maybeSingle();

  return (inserted.data as Profile) ?? null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const load = async (nextSession: Session | null) => {
    setSession(nextSession);
    if (!nextSession?.user) {
      setProfile(null);
      setIsAdmin(false);
      setLoading(false);
      return;
    }
    try {
      const [p, admin] = await Promise.all([
        ensureProfile(nextSession.user),
        supabase.rpc("is_admin", { _uid: nextSession.user.id }),
      ]);
      setProfile(p);
      setIsAdmin(Boolean(admin.data));
    } catch {
      setProfile(null);
      setIsAdmin(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;

    const { data: sub } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (!active) return;
      if (event === "TOKEN_REFRESHED") {
        setSession(nextSession);
        return;
      }
      void load(nextSession);
    });

    void supabase.auth.getSession().then(({ data }) => {
      if (active) void load(data.session);
    });

    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const refreshProfile = async () => {
    if (!session?.user) return;
    const p = await ensureProfile(session.user);
    setProfile(p);
  };

  return (
    <AuthContext.Provider
      value={{
        loading,
        session,
        user: session?.user ?? null,
        profile,
        isAdmin,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
