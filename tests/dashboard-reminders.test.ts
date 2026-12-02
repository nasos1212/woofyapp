import { strict as assert } from "node:assert";
import { dashboardReminders } from "../src/lib/dashboardReminders";

const reminders = [-30, -7, -1, 0, 1, 2, 3, 4, 14, 30].map(daysUntil => ({ daysUntil }));
assert.deepEqual(dashboardReminders(reminders).filter(r => r.daysUntil < 0).map(r => r.daysUntil), [-30, -7, -1], "Overdue reminders remain visible");
assert.deepEqual(dashboardReminders(reminders).filter(r => r.daysUntil >= 0).map(r => r.daysUntil), [0, 1, 2, 3], "Today and the next three days are included, but day four and later are excluded");
assert.deepEqual(dashboardReminders([{ daysUntil: 4 }]), [], "Later reminders cannot leave a reminder-only panel visible");
console.log("Dashboard reminder window tests passed");