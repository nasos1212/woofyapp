ALTER POLICY "Anyone can view lost pet photos"
ON public.lost_pet_alert_photos
USING (
  EXISTS (
    SELECT 1 FROM public.lost_pet_alerts_public a
    WHERE a.id = lost_pet_alert_photos.alert_id
  )
  OR EXISTS (
    SELECT 1 FROM public.lost_pet_alerts a
    WHERE a.id = lost_pet_alert_photos.alert_id
      AND (a.owner_user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'::public.app_role))
  )
);
