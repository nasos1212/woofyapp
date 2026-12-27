import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import ManagePaymentMethodButton from "@/components/ManagePaymentMethodButton";
import { useAuth } from "@/hooks/useAuth";
import { useMembership } from "@/hooks/useMembership";
import { supabase } from "@/integrations/supabase/client";

/** Card management is available only when a paid member has a card subscription. */
const PaymentMethodCard = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { isPaidMember } = useMembership();
  const [hasCardSubscription, setHasCardSubscription] = useState(false);

  useEffect(() => {
    if (!user || !isPaidMember) {
      setHasCardSubscription(false);
      return;
    }
    let cancelled = false;
    supabase
      .from("subscriptions")
      .select("id")
      .eq("user_id", user.id)
      .in("status", ["active", "trialing", "past_due"])
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle()
      .then(({ data }) => {
        if (!cancelled) setHasCardSubscription(!!data);
      });
    return () => {
      cancelled = true;
    };
  }, [user, isPaidMember]);

  if (!isPaidMember || !hasCardSubscription) return null;

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="text-base">{t("memberSettings.paymentCardTitle")}</CardTitle>
        <CardDescription>{t("memberSettings.paymentCardDesc")}</CardDescription>
      </CardHeader>
      <CardContent>
        <ManagePaymentMethodButton
          returnPath="/member/settings"
          label={t("memberSettings.managePaymentMethod")}
          readyLabel={t("memberSettings.openPaymentPage")}
        />
      </CardContent>
    </Card>
  );
};

export default PaymentMethodCard;
