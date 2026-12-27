import { useState } from "react";
import { Capacitor } from "@capacitor/core";
import { Browser } from "@capacitor/browser";
import { CreditCard, ExternalLink, Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Button, type ButtonProps } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { getStripeEnvironment } from "@/lib/stripe";

type ManagePaymentMethodButtonProps = Pick<ButtonProps, "variant" | "size" | "className"> & {
  returnPath: string;
  label: string;
  readyLabel: string;
};

const functionErrorMessage = async (error: { message?: string; context?: Response } | null) => {
  if (error?.context && typeof error.context.json === "function") {
    try {
      const body = await error.context.clone().json();
      if (typeof body?.error === "string" && body.error.trim()) return body.error;
    } catch {
      // Fall back to the client error below.
    }
  }
  return error?.message && !/non-2xx status code/i.test(error.message) ? error.message : null;
};

/** Creates a Stripe billing portal session without exposing card details to Wooffy. */
const ManagePaymentMethodButton = ({
  returnPath,
  label,
  readyLabel,
  variant = "outline",
  size = "sm",
  className,
}: ManagePaymentMethodButtonProps) => {
  const { t } = useTranslation();
  const [busy, setBusy] = useState(false);
  const [portalUrl, setPortalUrl] = useState<string | null>(null);

  const openPaymentSettings = async () => {
    setBusy(true);
    try {
      const native = Capacitor.isNativePlatform();
      const origin = native ? "https://wooffy.app" : window.location.origin;
      const safeReturnPath = returnPath.startsWith("/") ? returnPath : "/member/settings";
      const { data, error } = await supabase.functions.invoke("create-portal-session", {
        body: {
          environment: getStripeEnvironment(),
          returnUrl: `${origin}${safeReturnPath}`,
        },
      });
      const message = data?.error || (await functionErrorMessage(error));
      if (message) throw new Error(message);
      if (error) throw error;

      const url = typeof data?.url === "string" ? new URL(data.url) : null;
      if (!url || url.protocol !== "https:") throw new Error(t("memberSettings.paymentMethodError"));

      if (native) {
        await Browser.open({ url: url.toString(), presentationStyle: "popover" });
      } else {
        // Web opens through a real external link after the secure URL is ready.
        setPortalUrl(url.toString());
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : t("memberSettings.paymentMethodError"));
    } finally {
      setBusy(false);
    }
  };

  if (portalUrl && !Capacitor.isNativePlatform()) {
    return (
      <Button asChild variant={variant} size={size} className={className}>
        <a href={portalUrl} target="_blank" rel="noopener noreferrer">
          <ExternalLink />
          {readyLabel}
        </a>
      </Button>
    );
  }

  return (
    <Button variant={variant} size={size} className={className} onClick={openPaymentSettings} disabled={busy}>
      {busy ? <Loader2 className="animate-spin" /> : <CreditCard />}
      {label}
    </Button>
  );
};

export default ManagePaymentMethodButton;
