
-- ============ TABLES ============
CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  full_name text NOT NULL,
  register_no text NOT NULL UNIQUE,
  email text NOT NULL,
  phone text,
  college text NOT NULL,
  department text NOT NULL,
  year_of_study text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.admin_users (
  user_id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.admin_users TO authenticated;
GRANT ALL ON public.admin_users TO service_role;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.is_admin(_uid uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.admin_users WHERE user_id = _uid);
$$;

CREATE POLICY "own profile read" ON public.profiles FOR SELECT TO authenticated
  USING (auth.uid() = id OR public.is_admin(auth.uid()));
CREATE POLICY "own profile insert" ON public.profiles FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = id);
CREATE POLICY "own profile update" ON public.profiles FOR UPDATE TO authenticated
  USING (auth.uid() = id OR public.is_admin(auth.uid()))
  WITH CHECK (auth.uid() = id OR public.is_admin(auth.uid()));
CREATE POLICY "admins read admin list" ON public.admin_users FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.is_admin(auth.uid()));

CREATE TABLE public.app_settings (
  key text PRIMARY KEY,
  value integer NOT NULL
);
GRANT SELECT ON public.app_settings TO anon, authenticated;
GRANT UPDATE ON public.app_settings TO authenticated;
GRANT ALL ON public.app_settings TO service_role;
ALTER TABLE public.app_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "settings readable" ON public.app_settings FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "admins update settings" ON public.app_settings FOR UPDATE TO authenticated
  USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));
INSERT INTO public.app_settings(key, value) VALUES ('unit_pass_mark', 15), ('final_pass_mark', 30);

CREATE TABLE public.units (
  id integer PRIMARY KEY,
  title text NOT NULL,
  summary text NOT NULL
);
GRANT SELECT ON public.units TO anon, authenticated;
GRANT ALL ON public.units TO service_role;
ALTER TABLE public.units ENABLE ROW LEVEL SECURITY;
CREATE POLICY "units readable" ON public.units FOR SELECT TO anon, authenticated USING (true);

INSERT INTO public.units(id, title, summary) VALUES
 (1,'Introduction to Algorithm Analysis','Asymptotic notations, recurrences, Master''s method.'),
 (2,'Divide-and-Conquer','Quick sort, merge sort, Strassen, closest pair.'),
 (3,'Greedy Method and Dynamic Programming','Knapsack, Dijkstra, LCS, optimal BSTs.'),
 (4,'Backtracking and Branch-and-Bound','N-Queens, sum of subsets, TSP.'),
 (5,'NP-Problems and Approximation Algorithms','P vs NP, Cook''s theorem, reducibility.');

CREATE TABLE public.topics (
  id serial PRIMARY KEY,
  unit_id integer NOT NULL REFERENCES public.units(id) ON DELETE CASCADE,
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  sort_order integer NOT NULL
);
GRANT SELECT ON public.topics TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.topics TO authenticated;
GRANT ALL ON public.topics TO service_role;
GRANT USAGE, SELECT ON SEQUENCE public.topics_id_seq TO authenticated, service_role;
ALTER TABLE public.topics ENABLE ROW LEVEL SECURITY;
CREATE POLICY "topics readable" ON public.topics FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "admins manage topics" ON public.topics FOR ALL TO authenticated
  USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));

CREATE TABLE public.topic_progress (
  user_id uuid NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  topic_id integer NOT NULL REFERENCES public.topics(id) ON DELETE CASCADE,
  completed_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, topic_id)
);
GRANT SELECT, INSERT, DELETE ON public.topic_progress TO authenticated;
GRANT ALL ON public.topic_progress TO service_role;
ALTER TABLE public.topic_progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own topic progress read" ON public.topic_progress FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.is_admin(auth.uid()));
CREATE POLICY "own topic progress insert" ON public.topic_progress FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid());
CREATE POLICY "own topic progress delete" ON public.topic_progress FOR DELETE TO authenticated
  USING (user_id = auth.uid());

CREATE TABLE public.questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  unit_id integer NOT NULL REFERENCES public.units(id) ON DELETE CASCADE,
  difficulty text NOT NULL DEFAULT 'Medium' CHECK (difficulty IN ('Easy','Medium','Difficult')),
  stem text NOT NULL,
  options text[] NOT NULL,
  correct_index integer NOT NULL,
  explanation text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.questions TO authenticated;
GRANT ALL ON public.questions TO service_role;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "admins manage questions" ON public.questions FOR ALL TO authenticated
  USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));

CREATE TABLE public.test_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  unit_id integer NOT NULL REFERENCES public.units(id) ON DELETE CASCADE,
  score integer NOT NULL,
  total integer NOT NULL,
  passed boolean NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.test_attempts TO authenticated;
GRANT ALL ON public.test_attempts TO service_role;
ALTER TABLE public.test_attempts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own attempts read" ON public.test_attempts FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.is_admin(auth.uid()));

CREATE TABLE public.test_answers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  attempt_id uuid NOT NULL REFERENCES public.test_attempts(id) ON DELETE CASCADE,
  question_id uuid NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  selected_answer text,
  correct_answer text NOT NULL,
  is_correct boolean NOT NULL
);
GRANT SELECT ON public.test_answers TO authenticated;
GRANT ALL ON public.test_answers TO service_role;
ALTER TABLE public.test_answers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own test answers read" ON public.test_answers FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM public.test_attempts a WHERE a.id = attempt_id
    AND (a.user_id = auth.uid() OR public.is_admin(auth.uid()))));

CREATE TABLE public.final_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  score integer NOT NULL,
  total integer NOT NULL,
  passed boolean NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.final_attempts TO authenticated;
GRANT ALL ON public.final_attempts TO service_role;
ALTER TABLE public.final_attempts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own final attempts read" ON public.final_attempts FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.is_admin(auth.uid()));

CREATE TABLE public.final_answers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  attempt_id uuid NOT NULL REFERENCES public.final_attempts(id) ON DELETE CASCADE,
  question_id uuid NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  selected_answer text,
  correct_answer text NOT NULL,
  is_correct boolean NOT NULL
);
GRANT SELECT ON public.final_answers TO authenticated;
GRANT ALL ON public.final_answers TO service_role;
ALTER TABLE public.final_answers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own final answers read" ON public.final_answers FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM public.final_attempts a WHERE a.id = attempt_id
    AND (a.user_id = auth.uid() OR public.is_admin(auth.uid()))));

CREATE TABLE public.certificates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  certificate_id text NOT NULL UNIQUE,
  user_id uuid NOT NULL UNIQUE REFERENCES auth.users ON DELETE CASCADE,
  final_attempt_id uuid REFERENCES public.final_attempts(id) ON DELETE SET NULL,
  score integer NOT NULL,
  total integer NOT NULL,
  completion_date date NOT NULL DEFAULT current_date,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.certificates TO authenticated;
GRANT ALL ON public.certificates TO service_role;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own certificate read" ON public.certificates FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.is_admin(auth.uid()));

CREATE TABLE public.notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  title text NOT NULL,
  body text NOT NULL DEFAULT '',
  kind text NOT NULL DEFAULT 'info',
  read boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, UPDATE, DELETE ON public.notifications TO authenticated;
GRANT ALL ON public.notifications TO service_role;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own notifications read" ON public.notifications FOR SELECT TO authenticated
  USING (user_id = auth.uid());
CREATE POLICY "own notifications update" ON public.notifications FOR UPDATE TO authenticated
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "own notifications delete" ON public.notifications FOR DELETE TO authenticated
  USING (user_id = auth.uid());

-- ============ LOGIC FUNCTIONS ============
CREATE OR REPLACE FUNCTION public.setting(_key text)
RETURNS integer LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT value FROM public.app_settings WHERE key = _key;
$$;

CREATE OR REPLACE FUNCTION public.best_unit_score(_uid uuid, _unit integer)
RETURNS integer LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT COALESCE(MAX(score), 0) FROM public.test_attempts WHERE user_id = _uid AND unit_id = _unit;
$$;

CREATE OR REPLACE FUNCTION public.unit_unlocked(_uid uuid, _unit integer)
RETURNS boolean LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF _unit <= 1 THEN RETURN true; END IF;
  RETURN public.best_unit_score(_uid, _unit - 1) >= public.setting('unit_pass_mark');
END;
$$;

CREATE OR REPLACE FUNCTION public.final_unlocked(_uid uuid)
RETURNS boolean LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE u integer; pass integer;
BEGIN
  pass := public.setting('unit_pass_mark');
  FOR u IN 1..5 LOOP
    IF public.best_unit_score(_uid, u) < pass THEN RETURN false; END IF;
  END LOOP;
  RETURN true;
END;
$$;

CREATE OR REPLACE FUNCTION public.get_progress()
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE uid uuid := auth.uid(); u integer; units jsonb := '[]'::jsonb; pass integer; best integer; att integer; done integer; tot integer;
BEGIN
  IF uid IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  pass := public.setting('unit_pass_mark');
  FOR u IN 1..5 LOOP
    best := public.best_unit_score(uid, u);
    SELECT count(*) INTO att FROM public.test_attempts WHERE user_id = uid AND unit_id = u;
    SELECT count(*) INTO tot FROM public.topics WHERE unit_id = u;
    SELECT count(*) INTO done FROM public.topic_progress tp JOIN public.topics t ON t.id = tp.topic_id
      WHERE tp.user_id = uid AND t.unit_id = u;
    units := units || jsonb_build_object(
      'unit_id', u, 'unlocked', public.unit_unlocked(uid, u), 'best_score', best,
      'attempts', att, 'topics_total', tot, 'topics_done', done, 'passed', best >= pass);
  END LOOP;
  RETURN jsonb_build_object(
    'unit_pass_mark', pass,
    'final_pass_mark', public.setting('final_pass_mark'),
    'units', units,
    'final_unlocked', public.final_unlocked(uid),
    'final_best', (SELECT COALESCE(MAX(score),0) FROM public.final_attempts WHERE user_id = uid),
    'final_attempts', (SELECT count(*) FROM public.final_attempts WHERE user_id = uid),
    'final_passed', (SELECT EXISTS(SELECT 1 FROM public.final_attempts WHERE user_id = uid AND passed)),
    'certificate_id', (SELECT certificate_id FROM public.certificates WHERE user_id = uid)
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.get_test_questions(_unit integer)
RETURNS TABLE (id uuid, stem text, difficulty text, options text[])
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE uid uuid := auth.uid();
BEGIN
  IF uid IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  IF NOT public.unit_unlocked(uid, _unit) THEN RAISE EXCEPTION 'This unit is locked'; END IF;
  RETURN QUERY
  SELECT q.id, q.stem, q.difficulty,
    (SELECT array_agg(o ORDER BY random()) FROM unnest(q.options) AS o)
  FROM public.questions q WHERE q.unit_id = _unit ORDER BY random() LIMIT 25;
END;
$$;

CREATE OR REPLACE FUNCTION public.get_final_questions()
RETURNS TABLE (id uuid, stem text, difficulty text, options text[], unit_id integer)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE uid uuid := auth.uid();
BEGIN
  IF uid IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  IF NOT public.final_unlocked(uid) THEN RAISE EXCEPTION 'Final assessment is locked'; END IF;
  RETURN QUERY
  SELECT x.id, x.stem, x.difficulty,
    (SELECT array_agg(o ORDER BY random()) FROM unnest(x.options) AS o), x.unit_id
  FROM (
    SELECT q.*, row_number() OVER (PARTITION BY q.unit_id ORDER BY random()) AS rn
    FROM public.questions q
  ) x WHERE x.rn <= 10 ORDER BY x.unit_id, random();
END;
$$;

CREATE OR REPLACE FUNCTION public.submit_unit_test(_unit integer, _answers jsonb)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE uid uuid := auth.uid(); pass integer; score integer := 0; total integer := 0;
  attempt uuid; rec record; correct text; ok boolean; passed boolean;
BEGIN
  IF uid IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  IF NOT public.unit_unlocked(uid, _unit) THEN RAISE EXCEPTION 'This unit is locked'; END IF;
  pass := public.setting('unit_pass_mark');
  INSERT INTO public.test_attempts(user_id, unit_id, score, total, passed)
    VALUES (uid, _unit, 0, 0, false) RETURNING id INTO attempt;
  FOR rec IN SELECT * FROM jsonb_to_recordset(_answers) AS t(question_id uuid, answer text) LOOP
    SELECT q.options[q.correct_index + 1] INTO correct FROM public.questions q
      WHERE q.id = rec.question_id AND q.unit_id = _unit;
    IF correct IS NULL THEN CONTINUE; END IF;
    total := total + 1;
    ok := rec.answer IS NOT NULL AND rec.answer = correct;
    IF ok THEN score := score + 1; END IF;
    INSERT INTO public.test_answers(attempt_id, question_id, selected_answer, correct_answer, is_correct)
      VALUES (attempt, rec.question_id, rec.answer, correct, ok);
  END LOOP;
  passed := score >= pass;
  UPDATE public.test_attempts SET score = score, total = total, passed = passed WHERE id = attempt;
  UPDATE public.test_attempts SET score = submit_unit_test.score WHERE false;
  IF passed THEN
    INSERT INTO public.notifications(user_id, title, body, kind)
      VALUES (uid, 'Unit ' || _unit || ' passed', 'You scored ' || score || '/' || total || '. ' ||
        CASE WHEN _unit < 5 THEN 'Unit ' || (_unit + 1) || ' is now unlocked.'
             ELSE 'The final assessment is now unlocked.' END, 'success');
  ELSE
    INSERT INTO public.notifications(user_id, title, body, kind)
      VALUES (uid, 'Unit ' || _unit || ' not passed', 'You scored ' || score || '/' || total ||
        '. You need at least ' || pass || ' marks. Review the unit content and try again.', 'warning');
  END IF;
  RETURN jsonb_build_object('attempt_id', attempt, 'score', score, 'total', total, 'passed', passed, 'pass_mark', pass);
END;
$$;

CREATE OR REPLACE FUNCTION public.submit_final_test(_answers jsonb)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE uid uuid := auth.uid(); pass integer; sc integer := 0; tt integer := 0;
  attempt uuid; rec record; correct text; ok boolean; passed boolean; cert text;
BEGIN
  IF uid IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  IF NOT public.final_unlocked(uid) THEN RAISE EXCEPTION 'Final assessment is locked'; END IF;
  pass := public.setting('final_pass_mark');
  INSERT INTO public.final_attempts(user_id, score, total, passed) VALUES (uid, 0, 0, false) RETURNING id INTO attempt;
  FOR rec IN SELECT * FROM jsonb_to_recordset(_answers) AS t(question_id uuid, answer text) LOOP
    SELECT q.options[q.correct_index + 1] INTO correct FROM public.questions q WHERE q.id = rec.question_id;
    IF correct IS NULL THEN CONTINUE; END IF;
    tt := tt + 1;
    ok := rec.answer IS NOT NULL AND rec.answer = correct;
    IF ok THEN sc := sc + 1; END IF;
    INSERT INTO public.final_answers(attempt_id, question_id, selected_answer, correct_answer, is_correct)
      VALUES (attempt, rec.question_id, rec.answer, correct, ok);
  END LOOP;
  passed := sc >= pass;
  UPDATE public.final_attempts SET score = sc, total = tt, passed = passed WHERE id = attempt;
  IF passed THEN
    SELECT certificate_id INTO cert FROM public.certificates WHERE user_id = uid;
    IF cert IS NULL THEN
      cert := 'DAA-CERT-' || upper(substr(md5(uid::text || clock_timestamp()::text), 1, 6));
      INSERT INTO public.certificates(certificate_id, user_id, final_attempt_id, score, total)
        VALUES (cert, uid, attempt, sc, tt);
    END IF;
    INSERT INTO public.notifications(user_id, title, body, kind)
      VALUES (uid, 'Certificate ready', 'You passed the final assessment with ' || sc || '/' || tt || '. Certificate ' || cert || ' is ready.', 'success');
  ELSE
    INSERT INTO public.notifications(user_id, title, body, kind)
      VALUES (uid, 'Final assessment not passed', 'You scored ' || sc || '/' || tt || '. You need at least ' || pass || '. Review and retake.', 'warning');
  END IF;
  RETURN jsonb_build_object('attempt_id', attempt, 'score', sc, 'total', tt, 'passed', passed, 'pass_mark', pass, 'certificate_id', cert);
END;
$$;

CREATE OR REPLACE FUNCTION public.get_attempt_review(_attempt uuid, _final boolean DEFAULT false)
RETURNS TABLE (stem text, options text[], selected_answer text, correct_answer text, is_correct boolean, explanation text)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE uid uuid := auth.uid();
BEGIN
  IF uid IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  IF _final THEN
    IF NOT EXISTS (SELECT 1 FROM public.final_attempts a WHERE a.id = _attempt AND (a.user_id = uid OR public.is_admin(uid)))
      THEN RAISE EXCEPTION 'Not authorized'; END IF;
    RETURN QUERY SELECT q.stem, q.options, fa.selected_answer, fa.correct_answer, fa.is_correct, q.explanation
      FROM public.final_answers fa JOIN public.questions q ON q.id = fa.question_id WHERE fa.attempt_id = _attempt;
  ELSE
    IF NOT EXISTS (SELECT 1 FROM public.test_attempts a WHERE a.id = _attempt AND (a.user_id = uid OR public.is_admin(uid)))
      THEN RAISE EXCEPTION 'Not authorized'; END IF;
    RETURN QUERY SELECT q.stem, q.options, ta.selected_answer, ta.correct_answer, ta.is_correct, q.explanation
      FROM public.test_answers ta JOIN public.questions q ON q.id = ta.question_id WHERE ta.attempt_id = _attempt;
  END IF;
END;
$$;

CREATE OR REPLACE FUNCTION public.verify_certificate(_cert text)
RETURNS TABLE (certificate_id text, full_name text, register_no text, college text, department text, completion_date date, score integer, total integer)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT c.certificate_id, p.full_name, p.register_no, p.college, p.department, c.completion_date, c.score, c.total
  FROM public.certificates c JOIN public.profiles p ON p.id = c.user_id
  WHERE upper(c.certificate_id) = upper(trim(_cert));
$$;

CREATE OR REPLACE FUNCTION public.email_for_register_no(_reg text)
RETURNS text LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT email FROM public.profiles WHERE lower(register_no) = lower(trim(_reg));
$$;

CREATE OR REPLACE FUNCTION public.register_no_available(_reg text)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT NOT EXISTS (SELECT 1 FROM public.profiles WHERE lower(register_no) = lower(trim(_reg)));
$$;

CREATE OR REPLACE FUNCTION public.admin_stats()
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE uid uuid := auth.uid(); u integer; pass integer; per jsonb := '[]'::jsonb; tot integer; passed integer;
BEGIN
  IF NOT public.is_admin(uid) THEN RAISE EXCEPTION 'Not authorized'; END IF;
  pass := public.setting('unit_pass_mark');
  SELECT count(*) INTO tot FROM public.profiles;
  FOR u IN 1..5 LOOP
    SELECT count(DISTINCT user_id) INTO passed FROM public.test_attempts WHERE unit_id = u AND score >= pass;
    per := per || jsonb_build_object('unit_id', u, 'passed_students', passed,
      'attempts', (SELECT count(*) FROM public.test_attempts WHERE unit_id = u));
  END LOOP;
  RETURN jsonb_build_object(
    'total_students', tot,
    'active_students', (SELECT count(DISTINCT user_id) FROM public.test_attempts),
    'per_unit', per,
    'final_passed', (SELECT count(DISTINCT user_id) FROM public.final_attempts WHERE passed),
    'final_attempts', (SELECT count(*) FROM public.final_attempts),
    'certificates', (SELECT count(*) FROM public.certificates),
    'question_counts', (SELECT COALESCE(jsonb_object_agg(unit_id::text, c), '{}'::jsonb)
                        FROM (SELECT unit_id, count(*) c FROM public.questions GROUP BY unit_id) s)
  );
END;
$$;

GRANT EXECUTE ON FUNCTION public.verify_certificate(text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.email_for_register_no(text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.register_no_available(text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_progress() TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_test_questions(integer) TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_final_questions() TO authenticated;
GRANT EXECUTE ON FUNCTION public.submit_unit_test(integer, jsonb) TO authenticated;
GRANT EXECUTE ON FUNCTION public.submit_final_test(jsonb) TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_attempt_review(uuid, boolean) TO authenticated;
GRANT EXECUTE ON FUNCTION public.admin_stats() TO authenticated;
