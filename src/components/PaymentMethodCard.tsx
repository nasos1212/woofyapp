import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import ChangeCardButton from "@/components/ChangeCardButton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { useCardUpdatedNotice } from "@/hooks/useCardUpdatedNotice";
import { useMembership } from "@/hooks/useMembership";
import { supabase } from "@/integrations/supabase/client";

/** Lets a member who pays by card change it. Hidden for free and gifted memberships. */
const PaymentMethodCard = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { isPaidMember } = useMembership();
  const [paysByCard, setPaysByCard] = useState(false);
  useCardUpdatedNotice(t("changeCard.saved"));

  useEffect(() => {
    setPaysByCard(false);
    if (!user || !isPaidMember) return;
    let cancelled = false;
    // No environment filter: the card page finds the member's plan the same way.
    supabase
      .from("subscriptions")
      .select("id")
      .eq("user_id", user.id)
      .in("status", ["active", "trialing", "past_due"])
      .limit(1)
      .then(({ data }) => {
        if (!cancelled) setPaysByCard(!!data?.length);
      });
    return () => {
      cancelled = true;
    };
  }, [user, isPaidMember]);

  if (!isPaidMember || !paysByCard) return null;

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="text-base">{t("changeCard.title")}</CardTitle>
        <CardDescription>{t("changeCard.description")}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChangeCardButton returnPath="/member/settings" />
      </CardContent>
    </Card>
  );
};

export default PaymentMethodCard;
