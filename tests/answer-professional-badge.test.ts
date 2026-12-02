import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';

const db = new PGlite();
await db.exec(`
CREATE ROLE anon; CREATE ROLE authenticated;
CREATE TABLE community_answers(id int, user_id uuid, is_anonymous boolean, is_verified_pro boolean);
CREATE TABLE community_expert_stats(user_id uuid, is_verified_professional boolean);
INSERT INTO community_expert_stats VALUES ('00000000-0000-0000-0000-000000000002',true);
INSERT INTO community_answers VALUES (1,'00000000-0000-0000-0000-000000000001',false,true);
`);
await db.exec(readFileSync(new URL('../drizzle/migrations/0028_derive_answer_professional_badges.sql',import.meta.url),'utf8'));
async function badge(id: number) { return (await db.query<{is_verified_pro:boolean}>(`SELECT is_verified_pro FROM community_answers WHERE id=${id}`)).rows[0].is_verified_pro; }
assert.equal(await badge(1),false,'Existing unearned badge is corrected');
await db.exec(`INSERT INTO community_answers VALUES (2,'00000000-0000-0000-0000-000000000001',false,true), (3,'00000000-0000-0000-0000-000000000002',false,false), (4,'00000000-0000-0000-0000-000000000002',true,true)`);
assert.equal(await badge(2),false,'Members cannot assign themselves professional badges');
assert.equal(await badge(3),true,'Verified professionals receive their badge from protected records');
assert.equal(await badge(4),false,'Anonymous answers never reveal professional identity');
await db.exec('UPDATE community_answers SET is_verified_pro=true WHERE id=2');
assert.equal(await badge(2),false,'Updates cannot forge a badge either');
await db.close();
console.log('Professional badges derive from verified records on insert and update.');