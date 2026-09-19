
CREATE OR REPLACE FUNCTION public.submit_unit_test(_unit integer, _answers jsonb)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE uid uuid := auth.uid(); pass integer; sc integer := 0; tt integer := 0;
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
    tt := tt + 1;
    ok := rec.answer IS NOT NULL AND rec.answer = correct;
    IF ok THEN sc := sc + 1; END IF;
    INSERT INTO public.test_answers(attempt_id, question_id, selected_answer, correct_answer, is_correct)
      VALUES (attempt, rec.question_id, rec.answer, correct, ok);
  END LOOP;
  passed := sc >= pass;
  UPDATE public.test_attempts SET score = sc, total = tt, passed = passed WHERE id = attempt;
  IF passed THEN
    INSERT INTO public.notifications(user_id, title, body, kind)
      VALUES (uid, 'Unit ' || _unit || ' passed', 'You scored ' || sc || '/' || tt || '. ' ||
        CASE WHEN _unit < 5 THEN 'Unit ' || (_unit + 1) || ' is now unlocked.'
             ELSE 'The final assessment is now unlocked.' END, 'success');
  ELSE
    INSERT INTO public.notifications(user_id, title, body, kind)
      VALUES (uid, 'Unit ' || _unit || ' not passed', 'You scored ' || sc || '/' || tt ||
        '. You need at least ' || pass || ' marks. Review the unit content and try again.', 'warning');
  END IF;
  RETURN jsonb_build_object('attempt_id', attempt, 'score', sc, 'total', tt, 'passed', passed, 'pass_mark', pass);
END;
$$;

REVOKE ALL ON FUNCTION public.setting(text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.best_unit_score(uuid, integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.unit_unlocked(uuid, integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.final_unlocked(uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.admin_stats() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.get_progress() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.get_test_questions(integer) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.get_final_questions() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.submit_unit_test(integer, jsonb) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.submit_final_test(jsonb) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.get_attempt_review(uuid, boolean) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.is_admin(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_progress() TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_test_questions(integer) TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_final_questions() TO authenticated;
GRANT EXECUTE ON FUNCTION public.submit_unit_test(integer, jsonb) TO authenticated;
GRANT EXECUTE ON FUNCTION public.submit_final_test(jsonb) TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_attempt_review(uuid, boolean) TO authenticated;
GRANT EXECUTE ON FUNCTION public.admin_stats() TO authenticated;
