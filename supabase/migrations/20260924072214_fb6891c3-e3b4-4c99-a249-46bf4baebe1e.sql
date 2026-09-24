CREATE OR REPLACE FUNCTION public.submit_unit_test(_unit integer, _answers jsonb)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE uid uuid := auth.uid(); v_pass integer; v_score integer := 0; v_total integer := 0;
  v_attempt uuid; rec record; v_correct text; v_ok boolean; v_passed boolean;
BEGIN
  IF uid IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  IF NOT public.unit_unlocked(uid, _unit) THEN RAISE EXCEPTION 'This unit is locked'; END IF;
  v_pass := public.setting('unit_pass_mark');
  INSERT INTO public.test_attempts(user_id, unit_id, score, total, passed)
    VALUES (uid, _unit, 0, 0, false) RETURNING id INTO v_attempt;
  FOR rec IN SELECT * FROM jsonb_to_recordset(_answers) AS t(question_id uuid, answer text) LOOP
    SELECT q.options[q.correct_index + 1] INTO v_correct FROM public.questions q
      WHERE q.id = rec.question_id AND q.unit_id = _unit;
    IF v_correct IS NULL THEN CONTINUE; END IF;
    v_total := v_total + 1;
    v_ok := rec.answer IS NOT NULL AND rec.answer = v_correct;
    IF v_ok THEN v_score := v_score + 1; END IF;
    INSERT INTO public.test_answers(attempt_id, question_id, selected_answer, correct_answer, is_correct)
      VALUES (v_attempt, rec.question_id, rec.answer, v_correct, v_ok);
  END LOOP;
  v_passed := v_score >= v_pass;
  UPDATE public.test_attempts SET score = v_score, total = v_total, passed = v_passed WHERE id = v_attempt;
  IF v_passed THEN
    INSERT INTO public.notifications(user_id, title, body, kind)
      VALUES (uid, 'Unit ' || _unit || ' passed', 'You scored ' || v_score || '/' || v_total || '. ' ||
        CASE WHEN _unit < 5 THEN 'Unit ' || (_unit + 1) || ' is now unlocked.'
             ELSE 'The final assessment is now unlocked.' END, 'success');
  ELSE
    INSERT INTO public.notifications(user_id, title, body, kind)
      VALUES (uid, 'Unit ' || _unit || ' not passed', 'You scored ' || v_score || '/' || v_total ||
        '. You need at least ' || v_pass || ' marks. Review the unit content and try again.', 'warning');
  END IF;
  RETURN jsonb_build_object('attempt_id', v_attempt, 'score', v_score, 'total', v_total, 'passed', v_passed, 'pass_mark', v_pass);
END;
$$;

CREATE OR REPLACE FUNCTION public.submit_final_test(_answers jsonb)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE uid uuid := auth.uid(); v_pass integer; v_score integer := 0; v_total integer := 0;
  v_attempt uuid; rec record; v_correct text; v_ok boolean; v_passed boolean; v_cert text;
BEGIN
  IF uid IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  IF NOT public.final_unlocked(uid) THEN RAISE EXCEPTION 'Final assessment is locked'; END IF;
  v_pass := public.setting('final_pass_mark');
  INSERT INTO public.final_attempts(user_id, score, total, passed) VALUES (uid, 0, 0, false) RETURNING id INTO v_attempt;
  FOR rec IN SELECT * FROM jsonb_to_recordset(_answers) AS t(question_id uuid, answer text) LOOP
    SELECT q.options[q.correct_index + 1] INTO v_correct FROM public.questions q WHERE q.id = rec.question_id;
    IF v_correct IS NULL THEN CONTINUE; END IF;
    v_total := v_total + 1;
    v_ok := rec.answer IS NOT NULL AND rec.answer = v_correct;
    IF v_ok THEN v_score := v_score + 1; END IF;
    INSERT INTO public.final_answers(attempt_id, question_id, selected_answer, correct_answer, is_correct)
      VALUES (v_attempt, rec.question_id, rec.answer, v_correct, v_ok);
  END LOOP;
  v_passed := v_score >= v_pass;
  UPDATE public.final_attempts SET score = v_score, total = v_total, passed = v_passed WHERE id = v_attempt;
  IF v_passed THEN
    SELECT certificate_id INTO v_cert FROM public.certificates WHERE user_id = uid;
    IF v_cert IS NULL THEN
      v_cert := 'DAA-CERT-' || upper(substr(md5(uid::text || clock_timestamp()::text), 1, 6));
      INSERT INTO public.certificates(certificate_id, user_id, final_attempt_id, score, total)
        VALUES (v_cert, uid, v_attempt, v_score, v_total);
    END IF;
    INSERT INTO public.notifications(user_id, title, body, kind)
      VALUES (uid, 'Certificate ready', 'You passed the final assessment with ' || v_score || '/' || v_total || '. Certificate ' || v_cert || ' is ready.', 'success');
  ELSE
    INSERT INTO public.notifications(user_id, title, body, kind)
      VALUES (uid, 'Final assessment not passed', 'You scored ' || v_score || '/' || v_total || '. You need at least ' || v_pass || '. Review and retake.', 'warning');
  END IF;
  RETURN jsonb_build_object('attempt_id', v_attempt, 'score', v_score, 'total', v_total, 'passed', v_passed, 'pass_mark', v_pass, 'certificate_id', v_cert);
END;
$$;

REVOKE ALL ON FUNCTION public.submit_unit_test(integer, jsonb) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.submit_final_test(jsonb) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.submit_unit_test(integer, jsonb) TO authenticated;
GRANT EXECUTE ON FUNCTION public.submit_final_test(jsonb) TO authenticated;