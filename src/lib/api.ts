import { supabase } from "@/integrations/supabase/client";

export const COURSE_NAME = "DESIGN AND ANALYSIS OF ALGORITHMS";

export type UnitProgress = {
  unit_id: number;
  unlocked: boolean;
  best_score: number;
  attempts: number;
  topics_total: number;
  topics_done: number;
  passed: boolean;
};

export type Progress = {
  unit_pass_mark: number;
  final_pass_mark: number;
  units: UnitProgress[];
  final_unlocked: boolean;
  final_best: number;
  final_attempts: number;
  final_passed: boolean;
  certificate_id: string | null;
};

export type QuizQuestion = {
  id: string;
  stem: string;
  difficulty: string;
  options: string[];
  unit_id?: number;
};

export type SubmitResult = {
  attempt_id: string;
  score: number;
  total: number;
  passed: boolean;
  pass_mark: number;
  certificate_id?: string | null;
};

export type ReviewRow = {
  stem: string;
  options: string[];
  selected_answer: string | null;
  correct_answer: string;
  is_correct: boolean;
  explanation: string | null;
};

export type AdminStats = {
  total_students: number;
  active_students: number;
  per_unit: { unit_id: number; passed_students: number; attempts: number }[];
  final_passed: number;
  final_attempts: number;
  certificates: number;
  question_counts: Record<string, number>;
};

function unwrap<T>(data: unknown, error: { message: string } | null): T {
  if (error) throw new Error(error.message);
  return data as T;
}

export async function fetchProgress(): Promise<Progress> {
  const { data, error } = await supabase.rpc("get_progress");
  return unwrap<Progress>(data, error);
}

export async function fetchTestQuestions(unit: number): Promise<QuizQuestion[]> {
  const { data, error } = await supabase.rpc("get_test_questions", { _unit: unit });
  return unwrap<QuizQuestion[]>(data ?? [], error);
}

export async function fetchFinalQuestions(): Promise<QuizQuestion[]> {
  const { data, error } = await supabase.rpc("get_final_questions");
  return unwrap<QuizQuestion[]>(data ?? [], error);
}

export async function submitUnitTest(
  unit: number,
  answers: { question_id: string; answer: string | null }[],
): Promise<SubmitResult> {
  const { data, error } = await supabase.rpc("submit_unit_test", {
    _unit: unit,
    _answers: answers,
  });
  return unwrap<SubmitResult>(data, error);
}

export async function submitFinalTest(
  answers: { question_id: string; answer: string | null }[],
): Promise<SubmitResult> {
  const { data, error } = await supabase.rpc("submit_final_test", { _answers: answers });
  return unwrap<SubmitResult>(data, error);
}

export async function fetchReview(attemptId: string, isFinal: boolean): Promise<ReviewRow[]> {
  const { data, error } = await supabase.rpc("get_attempt_review", {
    _attempt: attemptId,
    _final: isFinal,
  });
  return unwrap<ReviewRow[]>(data ?? [], error);
}

export async function verifyCertificate(certId: string) {
  const { data, error } = await supabase.rpc("verify_certificate", { _cert: certId.trim() });
  if (error) throw new Error(error.message);
  return (data ?? [])[0] ?? null;
}

export async function registerNoAvailable(reg: string): Promise<boolean> {
  const { data, error } = await supabase.rpc("register_no_available", { _reg: reg });
  if (error) throw new Error(error.message);
  return Boolean(data);
}

export async function emailForRegisterNo(reg: string): Promise<string | null> {
  const { data, error } = await supabase.rpc("email_for_register_no", { _reg: reg });
  if (error) throw new Error(error.message);
  return (data as string | null) ?? null;
}

export async function fetchAdminStats(): Promise<AdminStats> {
  const { data, error } = await supabase.rpc("admin_stats");
  return unwrap<AdminStats>(data, error);
}

export async function fetchAttempts() {
  const [units, finals] = await Promise.all([
    supabase
      .from("test_attempts")
      .select("id, unit_id, score, total, passed, created_at")
      .order("created_at", { ascending: false }),
    supabase
      .from("final_attempts")
      .select("id, score, total, passed, created_at")
      .order("created_at", { ascending: false }),
  ]);
  if (units.error) throw new Error(units.error.message);
  if (finals.error) throw new Error(finals.error.message);
  return { unitAttempts: units.data ?? [], finalAttempts: finals.data ?? [] };
}

export async function fetchNotifications() {
  const { data, error } = await supabase
    .from("notifications")
    .select("id, title, body, kind, read, created_at")
    .order("created_at", { ascending: false })
    .limit(30);
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function markNotificationsRead(ids: string[]) {
  if (!ids.length) return;
  const { error } = await supabase.from("notifications").update({ read: true }).in("id", ids);
  if (error) throw new Error(error.message);
}

export async function fetchTopicRows(unitId: number) {
  const { data, error } = await supabase
    .from("topics")
    .select("id, slug, title, sort_order, unit_id")
    .eq("unit_id", unitId)
    .order("sort_order");
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function fetchCompletedTopicIds(): Promise<number[]> {
  const { data, error } = await supabase.from("topic_progress").select("topic_id");
  if (error) throw new Error(error.message);
  return (data ?? []).map((r) => r.topic_id);
}

export async function markTopicComplete(topicId: number, userId: string) {
  const { error } = await supabase
    .from("topic_progress")
    .upsert({ topic_id: topicId, user_id: userId }, { onConflict: "user_id,topic_id" });
  if (error) throw new Error(error.message);
}

export async function fetchCertificate() {
  const { data, error } = await supabase
    .from("certificates")
    .select("certificate_id, score, total, completion_date")
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data;
}
