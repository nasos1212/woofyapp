import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";

const db = new PGlite();
await db.exec(`
CREATE ROLE anon; CREATE ROLE authenticated;
CREATE SCHEMA auth;
CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$ SELECT nullif(current_setting('test.uid', true), '')::uuid $$;
GRANT USAGE ON SCHEMA auth TO anon, authenticated;
CREATE TYPE public.app_role AS ENUM ('admin');
CREATE FUNCTION public.has_role(uuid, public.app_role) RETURNS boolean LANGUAGE sql STABLE AS $$ SELECT $1 = '00000000-0000-0000-0000-000000000099'::uuid $$;
CREATE TABLE lost_pet_alerts(id int, owner_user_id uuid, status text);
CREATE TABLE lost_pet_alert_photos(id int, alert_id int, photo_url text);
GRANT SELECT ON lost_pet_alerts, lost_pet_alert_photos TO anon, authenticated;
ALTER TABLE lost_pet_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE lost_pet_alert_photos ENABLE ROW LEVEL SECURITY;
CREATE POLICY owner_admin ON lost_pet_alerts FOR SELECT USING (owner_user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Anyone can view lost pet photos" ON lost_pet_alert_photos FOR SELECT USING (true);
CREATE VIEW lost_pet_alerts_public AS SELECT id FROM lost_pet_alerts WHERE status IN ('active', 'resolved');
GRANT SELECT ON lost_pet_alerts_public TO anon, authenticated;
INSERT INTO lost_pet_alerts VALUES (1, '00000000-0000-0000-0000-000000000001', 'active'), (2, '00000000-0000-0000-0000-000000000001', 'resolved'), (3, '00000000-0000-0000-0000-000000000001', 'private');
INSERT INTO lost_pet_alert_photos VALUES (1,1,'active.webp'), (2,2,'reunited.webp'), (3,3,'private.webp');
`);
await db.exec(readFileSync(new URL("../drizzle/migrations/0027_scope_lost_pet_photo_visibility.sql", import.meta.url), "utf8"));
async function visibleIds() { return (await db.query<{ id: number }>("SELECT id FROM lost_pet_alert_photos ORDER BY id")).rows.map(p => p.id); }
await db.exec("SET ROLE anon");
assert.deepEqual(await visibleIds(), [1,2], "Guests keep active and reunited galleries but cannot read non-public photos");
await db.exec("SET ROLE authenticated; SET test.uid='00000000-0000-0000-0000-000000000002'");
assert.deepEqual(await visibleIds(), [1,2], "Unrelated members cannot read private photos");
await db.exec("SET test.uid='00000000-0000-0000-0000-000000000001'");
assert.deepEqual(await visibleIds(), [1,2,3], "Owners retain management access to their photos");
await db.exec("SET test.uid='00000000-0000-0000-0000-000000000099'");
assert.deepEqual(await visibleIds(), [1,2,3], "Admins retain access");
await db.close();
console.log("Lost-pet photo guest, member, owner and admin access pass.");