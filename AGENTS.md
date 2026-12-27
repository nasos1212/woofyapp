# Architecture Rules

- Open the existing paid coverage chooser from pet-row plan badges, with separate profile links, so plan details and unused-slot assignment remain reachable without a header control or nested buttons.

- Validate pre-payment pet selections server-side and carry them in plan-specific Stripe subscription metadata; payment webhooks apply chosen coverage only after paid access and preserve later dashboard swaps.
- Clear both pet coverage fields when paid access ends and enforce checkout locks only for active paid memberships, so expired coverage cannot block a new purchase.
- Gate assistant requests using protected active paid membership records before calling AI; derive answer professional badges in a database trigger, never from client flags.
- Log only fixed operational messages in support, welcome and account-purge functions, so contact details and request bodies do not persist in diagnostics.
- Scope lost-pet photo reads to the existing public alert view or owner/admin access, so non-public alerts cannot expose gallery records while public and reunited galleries remain usable.

- Store dynamically saved blog cover and inline media as absolute HTTPS URLs on the production origin or public storage, because installed native clients cannot resolve website-relative hosted asset paths.


- Serve public city directory businesses only through the fixed-column security-definer public_city_directory_businesses function (approved, not hidden, public contact fields only, never account email); offers stay behind sign-in, so guests and crawlers never read raw business rows. City service pages (/places/:city/:service) reuse that function and the shared directory BusinessCard; empty ones are noindex and left out of the sitemap.
- Share App Store download links through AppStoreButton, hidden in native shells, so landing and footer placements keep one production destination and consistent styling.

- Store shelter care-species separately from the existing care count and expose it through the existing public view, preserving legacy counts and hidden-shelter access.
- Use in-app links for shelter dashboard public-profile navigation so native shells do not open a separate unauthenticated browser.

- Keep dashboard reminders in the shared AIProactiveAlerts presentation with local reversible collapse state, so membership views stay consistent without altering records or delivery.
- Apply the dashboard-only urgency filter through dashboardReminders before counts and rendering, so samples and live reminders share visibility without changing stored records or notification schedules.

- Keep reminder design samples in development-only local state with synthetic IDs guarded before mutations, so preview actions never save health records or dispatch alerts.

- Generate notification copy in English at the producer, not in bell or APNs rendering, so installed clients and phone delivery receive identical text without changing app language preferences.

- Schedule health reminders server-side in Europe/Athens with an atomic occurrence ledger, inserting existing reminder notifications so bell and APNs delivery share the same path without duplicate alerts.
- Keep the current health reminder occurrence and dispatch definitions in supabase/health-reminder-schedule.sql and supabase/health-reminder-dispatch.sql for isolated delivery regression tests; apply database changes through migrations.
- Compute health-record completion through the shared Athens-time helper, clearing one-off due dates and advancing recurring ones so Done cancels the current reminder occurrence.

- Serve community display identities, questions and replies through authenticated, fixed-column security-definer functions behind security-invoker views; private profile fields and raw anonymous reply ownership remain inaccessible.
- Question edits change only title and content, scoped to the authenticated original author by database ownership policy.

- Gate business profile rendering and data fetching on hydrated authentication, redirecting guests to `/auth` in the shared web/native page to avoid false not-found results and anonymous requests.

- Apply offer expiry filtering before limits in user-facing nearby and public offer queries; owner management retains all offers for history.
- Generate community participant reply alerts in the existing database answer trigger using a deduplicated union of interactions, retaining the existing notification type so deployed clients and push delivery remain compatible.

- Native OAuth opens externally from Wooffy's production origin and returns via the `wooffy://` URL scheme; the website claims no Universal Link paths so wooffy.app always opens in the browser; handle both warm and cold app launches.
- Keep native authentication as a compact single-screen experience with one circular brand mark and safe-area-aware spacing.
- Enforce hidden shelter access in database policies and every shelter view, using the server-side admin role; client filters are not an access boundary.
- Render social brand identities through the shared SocialIcons module and semantic CSS tokens so logos remain consistent across screens.
- Share articles as URL-only items through the native Share plugin or browser Web Share API when supported, with Facebook share anchors as the browser fallback; this avoids mobile redirects losing the article URL.
- Resolve notification destinations through the shared notificationRouting module and buffer native push taps until authentication is ready, preventing inconsistent links and lost cold-start taps.- In the native iOS shell, #root is the only scroll container (html.capacitor locks document scroll); scroll via src/lib/scroll.ts, never window.scrollTo, because iOS WebKit draws fixed headers mid-screen when the document scrolls.
- Community moderation: replies and questions are reportable once per member (unique indexes); a database trigger hides an item once two different members have pending reports, and the display functions show hidden items only to their author and admins. Admin dismiss unhides; members cannot change is_hidden themselves.

- Edge functions authorize via supabase/functions/_shared/auth.ts; scheduled jobs send X-Internal-Secret (app_secrets.cron_secret) because public endpoints must never run privileged work unauthenticated.
- Paid-plan, membership expiry and partner verification fields are locked by database triggers for non-admins, so only payments/admin code can grant them.
- Bulk emails queue every recipient in bulk_email_recipients and send at most BULK_EMAIL_DAILY_LIMIT (default 70) per UTC day, resumed by the daily bulk-email-queue-daily cron, because Resend's free plan rejects (does not queue) sends over 100/day and transactional emails need headroom.
- Card changes go through the app-owned portal configuration in supabase/functions/_shared/paymentMethod.ts, and applyNewestCard repins the subscription to the newest attached card before upgrades and on setup_intent.succeeded/customer.updated, because Stripe otherwise keeps charging the card pinned at checkout and Apple Pay cards never become the customer default.
