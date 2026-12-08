import { useEffect, useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useMembership } from "@/hooks/useMembership";
import { getStripeEnvironment } from "@/lib/stripe";

type SubDetails = { current_period_end: string | null; cancel_at_period_end: boolean; status: string };

/** Paid membership cancel/reactivate controls, shown in Account settings above account deletion. */
const MembershipCancelCard = () => {
  const { t, i18n } = useTranslation();
  const { user } = useAuth();
  const { isPaidMember } = useMembership();
  const [sub, setSub] = useState<SubDetails | null>(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const dateLocale = i18n.language?.startsWith("el") ? "el-GR" : "en-GB";
  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString(dateLocale, { day: "numeric", month: "long", year: "numeric" });

  useEffect(() => {
    if (!user || !isPaidMember) { setSub(null); return; }
    let cancelled = false;
    supabase
      .from("subscriptions")
      .select("current_period_end, cancel_at_period_end, status")
      .eq("user_id", user.id)
      .eq("environment", getStripeEnvironment())
      .in("status", ["active", "trialing", "past_due"])
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle()
      .then(({ data }) => { if (!cancelled) setSub(data ?? null); });
    return () => { cancelled = true; };
  }, [user, isPaidMember]);

  if (!isPaidMember || !sub) return null;

  const run = async (action: "cancel" | "reactivate") => {
    setBusy(true);
    try {
      const { data, error } = await supabase.functions.invoke("update-subscription-status", {
        body: { action, environment: getStripeEnvironment() },
      });
      if (error) throw new Error(error.message);
      if (data?.error) throw new Error(data.error);
      if (action === "cancel") {
        toast.success("Your membership has been canceled. You'll keep access until your renewal date.");
        setSub((s) => (s ? { ...s, cancel_at_period_end: true } : s));
        setOpen(false);
      } else {
        toast.success("Your membership has been reactivated.");
        setSub((s) => (s ? { ...s, cancel_at_period_end: false } : s));
      }
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  const date = sub.current_period_end ? formatDate(sub.current_period_end) : t("memberUpgrade.cancelDialog.fallbackDate");

  return (
    <>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base">{t("memberSettings.membershipCardTitle")}</CardTitle>
          <CardDescription>{t("memberSettings.membershipCardDesc")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {sub.cancel_at_period_end ? (
            <p className="text-sm text-amber-600 dark:text-amber-400">
              <Trans i18nKey="memberUpgrade.active.cancelsOn" values={{ date }} components={{ 1: <strong /> }} />
            </p>
          ) : (
            <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
              <li><Trans i18nKey="memberSettings.membershipBullet1" values={{ date }} components={{ strong: <strong className="text-foreground" /> }} /></li>
              <li>{t("memberSettings.membershipBullet2")}</li>
              <li>{t("memberSettings.membershipBullet3")}</li>
            </ul>
          )}
          {sub.cancel_at_period_end ? (
            <Button variant="hero" size="sm" onClick={() => run("reactivate")} disabled={busy}>
              {busy ? t("memberUpgrade.active.reactivating") : t("memberUpgrade.active.reactivate")}
            </Button>
          ) : (
            <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
              {t("memberUpgrade.active.cancel")}
            </Button>
          )}
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={(o) => !o && !busy && setOpen(false)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{t("memberUpgrade.cancelDialog.title")}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <p className="text-sm text-muted-foreground">
              <Trans i18nKey="memberUpgrade.cancelDialog.body" values={{ date }} components={{ 1: <strong className="text-foreground" /> }} />
            </p>
            <div className="flex flex-col-reverse sm:flex-row gap-2 justify-end pt-2">
              <Button variant="outline" onClick={() => setOpen(false)} disabled={busy}>
                {t("memberUpgrade.cancelDialog.keep")}
              </Button>
              <Button variant="destructive" onClick={() => run("cancel")} disabled={busy}>
                {busy ? t("memberUpgrade.cancelDialog.canceling") : t("memberUpgrade.cancelDialog.confirm")}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default MembershipCancelCard;
