/** Filter dashboard presentation only; health records and delivery windows stay unchanged. */
export function dashboardReminders<T extends { daysUntil: number }>(reminders: T[]): T[] {
  return reminders.filter(reminder => Number.isFinite(reminder.daysUntil) && reminder.daysUntil <= 3);
}