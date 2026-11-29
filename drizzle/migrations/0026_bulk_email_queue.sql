CREATE TABLE public.bulk_email_campaigns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  subject text NOT NULL,
  sender text NOT NULL,
  html text NOT NULL,
  status text NOT NULL DEFAULT 'sending',
  created_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz
);
CREATE TABLE public.bulk_email_recipients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id uuid NOT NULL REFERENCES public.bulk_email_campaigns(id) ON DELETE CASCADE,
  email text NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  error text,
  sent_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (campaign_id, email)
);
CREATE INDEX bulk_email_recipients_pending_idx ON public.bulk_email_recipients (status, created_at);
CREATE INDEX bulk_email_recipients_sent_idx ON public.bulk_email_recipients (sent_at);
GRANT SELECT ON public.bulk_email_campaigns TO authenticated;
GRANT SELECT ON public.bulk_email_recipients TO authenticated;
GRANT ALL ON public.bulk_email_campaigns TO service_role;
GRANT ALL ON public.bulk_email_recipients TO service_role;
ALTER TABLE public.bulk_email_campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bulk_email_recipients ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins view bulk campaigns" ON public.bulk_email_campaigns FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins view bulk recipients" ON public.bulk_email_recipients FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));