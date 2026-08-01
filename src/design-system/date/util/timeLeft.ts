import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";

dayjs.extend(utc);

// Every "N left" helper reads the deadline as UTC and diffs it against the
// current UTC instant in whole minutes. Whole minutes is the single unit the
// others derive from — deriving each unit independently from raw millisecond
// math is what causes the off-by-one / plus-or-minus-a-day bugs.

function utcMinutesUntil(deadline: string): number {
  return dayjs.utc(deadline).diff(dayjs.utc(), "minute");
}

function pluralize(value: number, unit: string): string {
  return `${value} ${unit}${value === 1 ? "" : "s"} left`;
}

/** "45 minutes left". Negative → "0 minutes left". */
export function getMinutesLeft(deadline: string): string {
  return pluralize(Math.max(0, Math.floor(utcMinutesUntil(deadline))), "minute");
}

/** "3 hours left". Floored, never rounded up. */
export function getHoursLeft(deadline: string): string {
  return pluralize(Math.max(0, Math.floor(utcMinutesUntil(deadline) / 60)), "hour");
}

/** "3 hours 12 minutes left". */
export function getHoursAndMinutesLeft(deadline: string): string {
  const totalMinutes = Math.max(0, Math.floor(utcMinutesUntil(deadline)));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours} hour${hours === 1 ? "" : "s"} ${minutes} minute${minutes === 1 ? "" : "s"} left`;
}

/**
 * "10 days left". Whole days remaining, floored — so a deadline 23h59m away
 * reads "0 days left", not "1 day left".
 */
export function getDaysLeft(deadline: string): string {
  return pluralize(Math.max(0, Math.floor(utcMinutesUntil(deadline) / (60 * 24))), "day");
}

/** "10 days 4 hours left". */
export function getDaysAndHoursLeft(deadline: string): string {
  const totalHours = Math.max(0, Math.floor(utcMinutesUntil(deadline) / 60));
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;
  return `${days} day${days === 1 ? "" : "s"} ${hours} hour${hours === 1 ? "" : "s"} left`;
}

/** "2 weeks left". Floored. */
export function getWeeksLeft(deadline: string): string {
  return pluralize(Math.max(0, Math.floor(utcMinutesUntil(deadline) / (60 * 24 * 7))), "week");
}
