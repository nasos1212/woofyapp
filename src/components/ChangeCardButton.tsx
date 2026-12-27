import { useState } from "react";
import { Capacitor } from "@capacitor/core";
import { Browser } from "@capacitor/browser";
import { CreditCard, ExternalLink, Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Button, type ButtonProps } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { getStripeEnvironment } from "@/lib/stripe";

type ChangeCardButtonProps = Pick<ButtonProps, "variant" | "size" | "className"> & {
  /** Page the member comes back to, such as "/member/settings". */
  returnPath: string;
};

/** Opens Stripe's secure page for adding a card or Apple Pay to a paid membership. */
const ChangeCardButton = ({ returnPath, variant = "outline", size = "sm", className }: ChangeCardButtonProps) => {
  const { t, i18n } = useTranslation();
  const [busy, setBusy] = useState(false);
  const [cardPageUrl, setCardPageUrl] = useState<string | null>(null);

  const openCardPage = async () => {
    setBusy(true);
    try {
      const native = Capacitor.isNativePlatform();
      const origin = native ? "https://wooffy.app" : window.location.origin;
      const { data, error } = await supabase.functions.invoke("create-portal-session", {
        body: {
          environment: getStripeEnvironment(),
          returnUrl: `${origin}${returnPath}`,
          locale: i18n.language?.startsWith("el") ? "el" : "en",
          native,
        },
      });
      if (error || !data?.url) throw error ?? new Error("Missing card page address");

      if (native) {
        await Browser.open({ url: data.url, presentationStyle: "popover" });
      } else if (window.self === window.top) {
        window.location.assign(data.url);
        return; // Keep the button busy while the page changes.
      } else {
        // The card page refuses to load inside a frame, so offer a real link to a new tab.
        setCardPageUrl(data.url);
      }
    } catch {
      toast.error(t("changeCard.openError"));
    }
    setBusy(false);
  };

  if (cardPageUrl) {
    return (
      <Button asChild variant={variant} size={size} className={className}>
        <a href={cardPageUrl} target="_blank" rel="noopener noreferrer">
          <ExternalLink />
          {t("changeCard.openPage")}
        </a>
      </Button>
    );
  }

  return (
    <Button variant={variant} size={size} className={className} onClick={openCardPage} disabled={busy}>
      {busy ? <Loader2 className="animate-spin" /> : <CreditCard />}
      {t("changeCard.button")}
    </Button>
  );
};

export default ChangeCardButton;
