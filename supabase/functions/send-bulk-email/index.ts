import { isInternalOrAdmin, forbidden } from "../_shared/auth.ts";
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@2.0.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface BulkEmailRequest {
  audience?: "all_users" | "all_members" | "active_members" | "expiring_soon";
  specificEmails?: string[];
  subject: string;
  title: string;
  message: string;
  htmlBody?: string;
  ctaText?: string;
  ctaUrl?: string;
  fromAddress?: "hello" | "partners";
}

// Resend free plan allows 100 emails/day (resets 00:00 UTC). Bulk sends use at most
// BULK_DAILY_LIMIT so welcome, verification and reset emails still go out.
const BULK_DAILY_LIMIT = Number(Deno.env.get("BULK_EMAIL_DAILY_LIMIT") ?? "70");

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders },
  });
}

async function processQueue(supabase: any) {
  const dayStart = new Date();
  dayStart.setUTCHours(0, 0, 0, 0);
  const { count: sentToday } = await supabase
    .from("bulk_email_recipients")
    .select("id", { count: "exact", head: true })
    .gte("sent_at", dayStart.toISOString());
  let budget = Math.max(0, BULK_DAILY_LIMIT - (sentToday ?? 0));
  let sent = 0, failed = 0;

  const campaigns = new Map<string, { sender: string; subject: string; html: string }>();
  while (budget > 0) {
    const { data: batch, error } = await supabase
      .from("bulk_email_recipients")
      .select("id, email, campaign_id")
      .eq("status", "pending")
      .order("created_at", { ascending: true })
      .range(0, Math.min(budget, 100) - 1);
    if (error) throw error;
    if (!batch || batch.length === 0) break;

    for (const r of batch) {
      let c = campaigns.get(r.campaign_id);
      if (!c) {
        const { data } = await supabase.from("bulk_email_campaigns").select("sender, subject, html").eq("id", r.campaign_id).single();
        c = data!;
        campaigns.set(r.campaign_id, c!);
      }
      const { error: sendErr } = await resend.emails.send({ from: c!.sender, to: [r.email], subject: c!.subject, html: c!.html });
      if (sendErr) {
        const msg = String((sendErr as any).message ?? sendErr);
        // Daily quota hit: leave it pending for tomorrow and stop.
        if (/limit|quota|429/i.test(msg) || (sendErr as any).statusCode === 429) {
          console.warn("Daily email limit reached, resuming tomorrow");
          budget = 0;
          break;
        }
        await supabase.from("bulk_email_recipients").update({ status: "failed", error: msg.slice(0, 500) }).eq("id", r.id);
        failed++;
      } else {
        await supabase.from("bulk_email_recipients").update({ status: "sent", sent_at: new Date().toISOString() }).eq("id", r.id);
        sent++;
      }
      budget--;
      if (budget <= 0) break;
    }
  }

  // Mark campaigns with nothing left pending as complete.
  const { data: open } = await supabase.from("bulk_email_campaigns").select("id").eq("status", "sending");
  for (const c of open ?? []) {
    const { count } = await supabase.from("bulk_email_recipients").select("id", { count: "exact", head: true }).eq("campaign_id", c.id).eq("status", "pending");
    if (!count) await supabase.from("bulk_email_campaigns").update({ status: "completed", completed_at: new Date().toISOString() }).eq("id", c.id);
  }

  const { count: remaining } = await supabase.from("bulk_email_recipients").select("id", { count: "exact", head: true }).eq("status", "pending");
  console.log("Bulk queue run. Sent:", sent, "Failed:", failed, "Remaining:", remaining);
  return { sent, failed, remaining: remaining ?? 0 };
}

const handler = async (req: Request): Promise<Response> => {
  console.log("send-bulk-email function called");
  
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }
  if (!(await isInternalOrAdmin(req))) return forbidden(corsHeaders);

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Helper to fetch all rows with pagination
    async function fetchAll(query: any) {
      const pageSize = 1000;
      let allData: any[] = [];
      let from = 0;
      while (true) {
        const { data, error } = await query.range(from, from + pageSize - 1);
        if (error) throw error;
        allData = allData.concat(data || []);
        if (!data || data.length < pageSize) break;
        from += pageSize;
      }
      return allData;
    }

    const body = await req.json().catch(() => ({}));
    if (body?.process === true || !body?.subject) {
      // Daily run: continue any sends that stopped at yesterday's cap.
      return json({ success: true, ...(await processQueue(supabase)) });
    }

    const { audience, specificEmails, subject, title, message, htmlBody, ctaText, ctaUrl, fromAddress }: BulkEmailRequest = body;
    const senderEmail = fromAddress === "partners" ? "Wooffy Partners <partners@wooffy.app>" : "Wooffy <hello@wooffy.app>";
    console.log("Sending bulk email to audience:", audience, "specificEmails:", specificEmails);

    if (!subject || !title || (!message && !htmlBody)) {
      throw new Error("Subject, title, and message (or htmlBody) are required");
    }

    // Get emails based on audience or specific list
    let emails: string[] = [];

    if (specificEmails && specificEmails.length > 0) {
      emails = specificEmails;
    } else if (!audience) {
      throw new Error("Either audience or specificEmails is required");
    } else if (audience === "all_users") {
      const data = await fetchAll(supabase.from("profiles").select("email"));
      emails = data.map((p: { email: string }) => p.email).filter(Boolean);
    } else if (audience === "all_members") {
      const data = await fetchAll(
        supabase.from("memberships").select("user_id, profiles!inner(email)")
      );
      emails = [...new Set(data.map((m: any) => m.profiles?.email).filter(Boolean))];
    } else if (audience === "active_members") {
      const data = await fetchAll(
        supabase.from("memberships")
          .select("user_id, profiles!inner(email)")
          .eq("is_active", true)
          .gt("expires_at", new Date().toISOString())
      );
      emails = [...new Set(data.map((m: any) => m.profiles?.email).filter(Boolean))];
    } else if (audience === "expiring_soon") {
      const thirtyDaysFromNow = new Date();
      thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);
      const data = await fetchAll(
        supabase.from("memberships")
          .select("user_id, profiles!inner(email)")
          .eq("is_active", true)
          .lt("expires_at", thirtyDaysFromNow.toISOString())
          .gt("expires_at", new Date().toISOString())
      );
      emails = [...new Set(data.map((m: any) => m.profiles?.email).filter(Boolean))];
    }

    emails = [...new Set(emails.map((e) => e.trim().toLowerCase()).filter(Boolean))];
    console.log("Found", emails.length, "recipients");

    if (emails.length === 0) {
      return json({ success: true, queued: 0, message: "No recipients found" });
    }

    const html = htmlBody || `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
.preview-text { display: none; max-height: 0; overflow: hidden; }
</style>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #f9fafb; margin: 0; padding: 40px 20px;">
<div class="preview-text">${message.substring(0, 100)}...</div>
<div style="max-width: 600px; margin: 0 auto; background-color: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
<div style="background: linear-gradient(135deg, #1A1A2E 0%, #2D2D44 100%); padding: 40px; text-align: center;">
<h1 style="color: #7DD3FC; margin: 0; font-size: 28px;">📬 ${title}</h1>
</div>
<div style="padding: 40px;">
<p style="font-size: 16px; color: #4b5563; line-height: 1.6; margin-bottom: 20px; white-space: pre-wrap;">${message}</p>
${ctaText && ctaUrl ? `<div style="text-align: center; margin: 30px 0;">
<a href="${ctaUrl}" style="display: inline-block; background: linear-gradient(135deg, #1A1A2E 0%, #2D2D44 100%); color: #7DD3FC; text-decoration: none; padding: 14px 30px; border-radius: 8px; font-weight: 600; font-size: 16px;">${ctaText}</a>
</div>` : ""}
</div>
<div style="background-color: #f9fafb; padding: 20px; text-align: center; border-top: 1px solid #e5e7eb;">
<p style="font-size: 12px; color: #9ca3af; margin: 0;">© 2026 Wooffy. An effort to unite pet lovers all over Cyprus. 💫</p>
</div>
</div>
</body>
</html>`;

    const { data: campaign, error: cErr } = await supabase
      .from("bulk_email_campaigns")
      .insert({ subject, sender: senderEmail, html })
      .select("id")
      .single();
    if (cErr) throw cErr;

    for (let i = 0; i < emails.length; i += 500) {
      const rows = emails.slice(i, i + 500).map((email) => ({ campaign_id: campaign.id, email }));
      const { error } = await supabase.from("bulk_email_recipients").insert(rows);
      if (error) throw error;
    }

    const result = await processQueue(supabase);
    return json({ success: true, campaignId: campaign.id, queued: emails.length, ...result });
  } catch (error: any) {
    console.error("Error sending bulk email:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
};

serve(handler);
