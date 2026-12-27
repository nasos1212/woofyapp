# Roadmap

## December 27 change card
- [x] Let card-paying members change their card or use Apple Pay in Account settings and after a declined upgrade; charge the new card for upgrades and renewals.
- [x] Charge cards added with Apple Pay too, which Stripe saves without making them the default.

## December 27 per-pet offers
- [x] Restrict per-pet offer verification and redemption to pets included in the member's plan, with English/Greek business messaging.

## December 8 business member preview
- [x] Make phone, website, social and directions actions display-only in Preview as Member.
- [x] Keep offer details openable without upgrade loops or redundant profile navigation, and exclude preview interactions from business analytics.
- [x] Verified English/Greek phone layouts on an existing partner profile; preview contacts stayed inert, offer Close worked, normal member actions remained, and all test writes were blocked so no business or analytics records changed.

## December 2 pet plan badges
- [x] Replace the covered-pets header button with pet-name plan badges and enrich the existing popup with accurate account/pet benefits and prorated upgrade information in English and Greek.
- [x] Existing Free account and real pet profile navigation checked. Read-only browser paid-plan simulations verified badge opening, lock dates and unused-slot access in English/Greek at phone/desktop widths, with writes blocked. Coverage regressions and preview build pass. A genuine paid account was unavailable; no account, coverage or notification records changed.

## December 2 urgent reminder bar
- [x] Compact reminder bar with a light Show more/Hide button, blue text and border; dashboard presentation includes overdue, today and next-three-day reminders only, without changing delivery.
- [x] Reminder filter and preview tests pass; signed-in English/Greek phone and desktop Hide/reopen checks pass with three urgent samples, no overflow and no record writes or alert dispatches. Preview build passes.

## December 2 important monitoring and security findings
- [x] Daily email schedule already exists at 00:15 UTC with internal-secret authentication and a successful latest run; monitoring warning resolved as stale. Queue empty, no real emails sent.
- [x] Ended subscriptions clear both coverage fields; checkout locks only apply to active paid memberships. Actual cancellation handler and lapsed checkout isolated tests pass; no real subscription canceled or payment submitted.
- [x] Photo reads follow the public alert view or owner/admin access. Guest Found and Reunited galleries verified with real photos; isolated access tests pass; scan no longer detects the error.
- [x] Regression checks and build pass; corresponding monitoring findings resolved. Updated functions deployed.
- [x] Wooffy AI checks active paid membership; real signed-in Free request rejected with 403. Professional badge trigger applied and isolated tests pass. Support, welcome and purge logs no longer include contact details or request bodies. Known-leaked password protection enabled and re-scan confirms.

## November 19 pre-payment pet choice
- [x] Choose covered pets before checkout or plan-change payment, explain benefits in English and Greek, validate ownership and carry the choice in payment metadata for paid coverage.
- [x] Verified signed-in phone and desktop selection and a real checkout session with the chosen pet, without submitting payment or changing accounts. Selection and webhook resolution tests pass; an actual paid transaction was not performed.

## November 19 question author reply prompt
- [x] Question authors with no replies now see "We will notify you as soon as someone replies to your question." and an "Add a reply or update" reply box; other members still see "Be the first to help with this question!" and "Your Answer". English and Greek author and visitor views checked signed in; temporary test question removed.

## November 19 community stats cleanup
- [x] Removed the "Awaiting Help" statistic from the community stats card; the card now shows only Total Questions, checked signed in.
- [x] Removed the "Unanswered" sort option and its unused English/Greek labels; the dropdown now offers only Most Recent and Most Popular, checked signed in.

## November 19 article photos in iPhone app
- [x] Corrected cover and both inline images in English/Greek to absolute production HTTPS URLs. Verified the saved public article renders all three images from localhost; existing published status unchanged. Actual iPhone receipt awaits device check.
- [x] Replaced the training-section photo with a dog walking past on a lead; English/Greek captions updated, live article checked, and the unused photo removed from storage.

## November 19 cat-poo article
- [x] Added supplied article as a Guide draft with natural English/Greek excerpts, SEO titles/descriptions, AKC/CDC sources, directory link and three generated illustrative images.
- [x] Verified saved English/Greek text and SEO in the signed-in admin editor; cover and both inline images load. Remains a draft with no publication or article alerts, as requested.

## November 14 community presentation
- [x] Removed question status badges from the list and detail page; signed-in checks show the existing corrected Raw diet title. Admin reports support viewing, dismissal and deletion, not editing others' questions. Community privacy and acceptance regression scripts pass; mobile detail has no overflow.

## November 10 App Store landing placements
- [x] Matching download buttons beneath the hero photo and in a second white section, plus the shared footer; English/Greek phone, tablet and desktop layouts checked with three correct production links and no overflow.

## November 9 blog and shelter feedback
- [x] Blog filters have one selected state; unselected hover/focus no longer resembles selection; checked All and Stories in the live blog.
- [x] Shelter dashboard profile opens in-app; real UANA profile renders, hidden Test shelter remains unavailable to its owner.
- [x] Account-closure support already has no back arrow; verified as the Test shelter owner (Send Request and Close only).
- [x] Dogs/cats/both choice under About saves and reads back after reload; restored Test shelter to dogs; gallery wording uses animals in English and Greek.

## November 9 shared dashboard reminders
- [x] Shared Free/Paid reminder panel cleaned up; Hide collapses and reopens the same reminders; English/Greek phone and desktop checks pass with no record or alert requests.

## November 9 reminder design preview
- [x] Show development-only sample health reminders in the signed-in account with local-only Done/delete guards; phone and desktop checked, Done/close/reopen verified with no sample writes or alert calls; preview and completion tests pass.

## November 8 animal records video
- [ ] Remove the last sentence from the final slide and replace Missi's whiskers record with an officially verified record and authentic photo; render v6 and inspect all slides
- [x] Verify all ten animal achievements against Guinness sources; distinguish historical records and Merlin's tie
- [x] Find seven authentic named-animal photos; Augie, Missi and Creme Puff use graphics because authentic photos could not be verified
- [x] Create an 82-second Wooffy Instagram review video mixing animated record slides and labelled generated introduction with readable timing
- [x] Check all ten slides; correct oldest-cat timeline wording and shorten tennis-ball metric for social-overlay clearance; deliver with permission qualifications
- [ ] Clear reuse permissions for seven sourced photos before public Instagram posting (requires rights-holder permission)

## November 7 English-only notifications
- [x] Live article, partner, shelter, community and reminder producers now use English; birthday-offer defaults use English (publish and next iPhone update needed for that form)
- [x] Language-invariance tests pass for Greek/English accounts; reminder and routing regressions pass; signed-in list checked; previously delivered notifications remain unchanged

## November 7 health reminder notifications
- [x] Add final day-after notification with chosen English/Greek wording; stop after that and preserve Done cancellation; schedule/delivery/completion tests pass and live function definitions verified
- [x] Replace advance alerts with one day before and due day for all health records; Done cancels the current occurrence; schedule/completion tests pass
- [x] Schedule saved health reminders in Athens time with duplicate protection
- [x] Deliver notification bell entries through the existing iPhone push trigger with canonical health-record links; first genuine daily reminder created
- [x] Scheduling, permissions, duplicate and routing tests pass; live scheduled run succeeded; signed-in notifications page renders
- [ ] Confirm a reminder tap and actual phone receipt on an eligible owner's iPhone (requires device; current signed-in account has no due reminder)

## November 7 community feedback
- [x] Correct named author and reply visibility without exposing private profile fields
- [x] Allow original authors to edit question title and details
- [x] Keep the question menu within the phone screen and fix reminder banner wrapping in English and Greek
- [x] Remove Accept Answer entirely, including special reply markings and acceptance-based helper badges (user confirmed); older clients cannot set accepted answers
- [x] Verified Koboulinis3 sees Aris and Klodia’s reply; Aris can save his question; isolated privacy/ownership tests pass
- [ ] Publish website and include layout/edit controls in next iPhone update (not requested in this task)

## October 25 shelter profile dot and v1.4 package
- [x] Remove the dot before "Λειτουργεί από το 2023" on shelter profiles so the calendar line starts with its icon
- [x] Verified on UANA's page at 393x756 in Greek: no bullet anywhere before the calendar line
- [ ] Rebuild and deliver the complete v1.4 Xcode package after the user's remaining changes


## October 23 adoption enquiry delete button
- [x] Move "Διαγραφή" onto its own line, left-aligned under the status dropdown, with a trash icon and extra space
- [x] Verified on the test shelter account at 393x756 in Greek: button left edge aligns with the "Κατάσταση:" label and nothing overlaps it
- [ ] Visible on wooffy.app after publishing


## October 19 offers page search hint and count wording
- [x] Shorten the Greek search hint to "Βρες προσφορά ή επιχείρηση" so the whole sentence fits inside the field on phones
- [x] Show singular "1 διαθέσιμη για εξαργύρωση" when one offer is available; plural form unchanged
- [x] Verify both forms and placeholder fit at 360 and 390 px widths
- [ ] Visible on wooffy.app after publishing

## October 19 guest business profile links
- [x] Require sign-in for business profile links using the shared web/app page without changing database access
- [x] Verify guests reach /auth without fetching business records (normal and owner-preview links); preview build passes

## October 19 article share button, question title and offer box
- [x] Replace article social icons with one centered "Share Article" button plus Copy Link
- [x] Shorten the community question title placeholder so the whole sentence is visible on phones
- [x] Make the business profile offer box compact with text using the full card width, keeping each sentence on its own line
- [ ] Confirm the new share button on a real iPhone after publishing (requires device)

## October 18 Facebook article sharing
- [x] Prefer URL-only system sharing on iPhone and supported web browsers; retain Facebook link fallback on other browsers
- [x] Verify URL-only browser handoff, Facebook fallback and error-free article rendering
- [ ] Confirm Facebook composer on a real iPhone after publishing (requires device)

## October 18 community activity alerts
- [x] Notify savers, followers, answerers, voters and helpful-markers about new replies on that specific question; exclude reply author and avoid duplicates
- [x] Verify deployed function and isolated PostgreSQL recipient rules without broadcasting test alerts; retain existing question-owner alerts and destination links
- [ ] Confirm an actual new-reply alert on iPhone; requires user/device test without unsolicited test broadcasts

## October 18 offer expiry check
- [x] Exclude expired offers from Offers Near Me and public offer previews before limiting results
- [x] Verify expiry regression and signed-in nearby offer query
- [x] Exclude expired offers from the assistant's available-offer suggestions

## October 15 small fixes
- [x] #1–5 Shelter remove controls, compact stats, single-line timestamps, two-line support subjects and gallery captions
- [x] #6–7 Offer month/year picker and fully visible pet-type choices
- [x] #8 Shared notification destinations, exact lost-pet popup, support conversation links, buffered native taps
- [x] #9 Support status shown as coloured clickable dots
- [x] #10 Business dashboard offer cards link to management, with View All always available; public profile already opens details
- [x] Signed-in notification/article/lost-pet/support flows verified; Greek subject and status dots checked at iPhone width; destination tests and preview build pass
- [ ] Real shelter/business-owner screen checks: current test session is a member, not a shelter/business owner
- [ ] Native push warm/cold tap check on an iPhone after next build; requires device/Xcode

## v1.2 remaining feedback
- [x] #16 Admin-only hidden shelters; guest/member/admin live access regression passed
- [x] #29 Verified titles bold in both languages; user confirmed no changes wanted
- [x] #30 Branded social logos throughout app; native Facebook uses share menu (phone check awaits next build)
- [ ] #5, #11, #14, #31 Await clarification from user
- [ ] #10, #15, #18 On hold at user's request
- [ ] Package next iPhone release after feedback is complete
- [ ] App Store search fix: keywords + subtitle (EN/EL) written before the next update goes live

## v1.1 update (code + backend done, push verified — needs rebuild/upload)
- [x] App icon notification badge (unread count on home-screen icon) — client badge sync + badge number included in push payloads
- [x] Apple push notifications server path — `send-push` edge function deployed, `on_notification_created` DB trigger wired
- [x] Add APNs key + Key ID as project secrets (key "Wooffy Push", both environments)
- [x] End-to-end test passed on iPhone (v9 build): alert + sound + badge confirmed, Apple accepted pushes 2026-10-07
- [x] Rebuild, re-archive, and upload v1.1 under wife's account (Team XC7893VNBD, Bundle ID app.wooffy.ios) — uploaded 2026-10-07
- [x] Create version 1.1 in App Store Connect, attach build, add What's New (EN/EL), submitted for review 2026-10-07

## v1.0 submission (DONE — approved and live)
- [x] Website published with apple-app-site-association (XC7893VNBD.app.wooffy.ios) live
- [x] Age Rating (4+), Pricing (Tier 0 Free), availability (Cyprus + Greece), DAC7, App Privacy, screenshots, review account (apple@test.com)
- [x] Approved and live on the App Store

## v1.1 extras (done)
- [x] Birthday offers expire 7 days after the pet birthday
- [x] Business analytics PDF report (replaces CSV), share sheet in iOS app
- [x] Admin gift: upgrade Free and lower-tier Paid members

## Naming (2026-10-19)
- [x] Assistant always named "Wooffy AI" — disclaimer (EN/EL) and its own self-introduction; live

## Offer title visibility (2026-10-19)
- [x] Redemption history row: offer title now spans the full row width (EN/EL, phone + desktop verified); discount + date on the compact line below
- [x] Offer titles in nearby offers, business recent activity and business redemption history wrap instead of cutting off
- [ ] Support widget can cover a row's date when the list is short — awaiting user's go-ahead to add bottom spacing

## Draggable help button (2026-10-19)
- [x] Floating help button (expanded and minimized states) can be dragged anywhere on screen; position saved in localStorage, clamped on resize/rotation, taps still open the widget (verified in browser)
- [x] Saved widget position is pulled back on screen on mount and when minimized/expanded (fixes button landing off-screen after being moved on a larger screen); container size (92x56) used for clamping
- [x] Widget position now anchored by bottom/right offsets instead of top/left pixels, so browser-bar/keyboard viewport changes no longer shift the button after opening/closing the chat; legacy {x,y} saved positions migrated automatically (verified: open+close, viewport shrink/restore, reload)
- [x] SupportButton containerRef typed HTMLDivElement (fixed the typecheck error that blocked the build)

## Medical record dialog date field (2026-10-19)
- [x] "Ημερομηνία Χορήγησης" / "Date Given" box was taller than the boxes above it in iOS Safari (native date input ignores h-10); replaced with the app's standard Popover + Calendar trigger (h-10) so it matches every other field — verified all single-line boxes measure 40px in EN and EL, both record-type branches, and picking a date works
- [x] The calendar closes as soon as a day is tapped (no extra tap to dismiss)

## Recent Activity date on second line (2026-10-19)
- Member dashboard Recent Activity rows: offer title and date were joined with a dot separator on one line; Greek wrapped them inconsistently. Now the offer title is one line and the date always on its own second line, no dot, identical in EN and EL (MemberDashboard.tsx ~line 918).
- Verified with klodianakoutsouki@gmail.com session at 393x756 in Greek and English.

## Frequency label single line (2026-10-19)
- Health records medication/vaccine cards: "Κάθε 60 ημέρες" wrapped onto two lines next to the Done/edit/delete buttons. Added whitespace-nowrap to the interval label span in both the Vaccination and Medication tabs (PetHealthRecords.tsx ~lines 1509, 1586).
- Verified at 393x756 in Greek and English: label renders on one line in both.

## Shelter gallery dog names (2026-10-19)
- Public shelter profile photo gallery showed photos without the dogs' names (captions saved in the onboarding/dashboard form were only used as alt text). Each gallery photo now shows its name below it (ShelterProfile.tsx photo gallery card).
- Verified at 393x756 on the test shelter profile: Leo, Leo, Mia, Mia render under their photos.

## Notifications back button + enquiry delete alignment (2026-10-21)
- [x] Notifications back arrow now lands on the account's main page for shelter/business accounts (was browser-history only, which broke after cold-start push taps); members keep the normal back step (Notifications.tsx).
- [x] Adoption enquiry card: the red "Διαγραφή" button dropped to its own line at narrow widths but stayed pushed to the far right (ml-auto). Removed ml-auto so a wrapped delete sits flush left under "Κατάσταση:" (ShelterAdoptionInquiries.tsx ~line 206); at 440px+ it still shares the row with the status dropdown.
- Verified as koboulinis2@gmail.com at 375x800 (delete at card left edge, fully visible) and 440x727 (same line as status). Build OK.

## Business photo circular crop (2026-10-23)
- User report: on the business profile's "Photos" section the photos look like circles sitting inside rounded squares — the upload cropper (ImageCropperDialog) defaults to a circular mask, so every business photo was saved as a circle with transparent corners.
- Fix: business photo uploads now crop square (circular={false} in PhotoUpload.tsx); the profile tiles (rounded-lg, object-cover) already expect square photos. Pet profile photos keep their circle crop (AddPet, PetProfile unchanged).
- Existing photos (e.g. Pet Nas) are already saved as circles and stay that way until re-uploaded. Verified the square crop path in the cropper code and build OK; did not run a real upload.

## Pet Nas existing photos made square (2026-10-23)
- The three photos already on Pet Nas's profile were saved as circle-cropped files (transparent corners), so they still looked round after the uploader fix. Rebuilt each as a 512x512 square: the photo fills the frame, corners filled with a blurred nearest-pixel extension of the photo (scipy distance-transform fill, feathered edge, no white halo).
- Uploaded replacements to the same storage folder (new timestamps 1798456800001-3) and updated the three business_photos.photo_url rows; old circle files remain in storage, unreferenced. Verified the gallery renders square tiles at 393x756.

## 2026-10-25 — v1.4 release prep
- Bumped iOS to MARKETING_VERSION 1.4 / build 4 (pbxproj).
- Published web app (wooffy.app) with all pending fixes: notification tap routing + clickable notifications, shelter inquiry delete layout, Greek accents, community/documents/health placeholder fixes, business square photos, SEO heading fixes, etc.
- User archives v1.4 in Xcode themselves (2026-10-25: delivered as downloadable `wooffy-ios-package-v1.4.zip`, fresh web build synced into ios/App/App/public, IOS-STEPS.md included).
