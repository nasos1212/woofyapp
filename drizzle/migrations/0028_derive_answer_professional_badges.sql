CREATE OR REPLACE FUNCTION public.derive_answer_professional_badge()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.is_verified_pro := NOT COALESCE(NEW.is_anonymous, false) AND EXISTS (
    SELECT 1 FROM public.community_expert_stats s
    WHERE s.user_id = NEW.user_id AND s.is_verified_professional IS TRUE
  );
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.derive_answer_professional_badge() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER derive_answer_professional_badge
BEFORE INSERT OR UPDATE ON public.community_answers
FOR EACH ROW EXECUTE FUNCTION public.derive_answer_professional_badge();
UPDATE public.community_answers a
SET is_verified_pro = NOT COALESCE(a.is_anonymous, false) AND EXISTS (
  SELECT 1 FROM public.community_expert_stats s
  WHERE s.user_id = a.user_id AND s.is_verified_professional IS TRUE
)
WHERE a.is_verified_pro IS DISTINCT FROM (NOT COALESCE(a.is_anonymous, false) AND EXISTS (
  SELECT 1 FROM public.community_expert_stats s
  WHERE s.user_id = a.user_id AND s.is_verified_professional IS TRUE
));
