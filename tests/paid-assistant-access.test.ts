import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { hasPaidCoverageAccess } from '../supabase/functions/_shared/petCoverage';

// Execute the real entitlement block without sending a request to AI.
const source = readFileSync(new URL('../supabase/functions/pet-health-assistant/index.ts',import.meta.url),'utf8');
const start = source.indexOf('  // Entitlement comes from the protected membership');
const end = source.indexOf('  // Use authenticated user ID for rate limiting',start);
assert.ok(start >= 0 && end > start);
const AsyncFunction = Object.getPrototypeOf(async function() {}).constructor;
const gate = new AsyncFunction('supabaseClient','user','corsHeaders','hasPaidCoverageAccess',source.slice(start,end));
async function check(membership: unknown, error: unknown = null) {
 const client = { from(table: string) {
  assert.equal(table,'memberships');
  return { select() { return { eq(key: string, value: string) {
   assert.deepEqual([key,value],['user_id','caller']);
   return { maybeSingle: async () => ({ data: membership,error }) };
  } }; } };
 } };
 return gate(client,{id:'caller'},{},hasPaidCoverageAccess);
}
const future = new Date(Date.now()+86400000).toISOString();
const paid = {plan_type:'single',is_active:true,expires_at:future};
assert.equal((await check({...paid,plan_type:'free'})).status,403);
assert.equal((await check({...paid,is_active:false})).status,403);
assert.equal((await check({...paid,expires_at:'2020-01-01T00:00:00Z'})).status,403);
assert.equal((await check(null)).status,403);
assert.equal((await check(paid,new Error('read failed'))).status,503);
assert.equal(await check(paid),undefined,'Active Solo membership can continue to AI regardless of pet coverage');
console.log('Actual assistant gate rejects free, expired and inactive accounts before AI.');