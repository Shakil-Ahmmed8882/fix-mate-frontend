// Inputs are UTC ISO strings from the API ("2026-07-10T10:25:41.000000Z").
// We parse as UTC then convert to the viewer's LOCAL timezone before
// formatting, so timestamps read correctly wherever the user is.

import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";

dayjs.extend(utc);

/** "2026-12-31T10:25:41Z" → "31/12/2026" */
export function formatSlashDate(date: string): string {
  return dayjs.utc(date).local().format("DD/MM/YYYY");
}

/** "2026-05-05T10:25:41Z" → "May 5, 2026" */
export function formatShortDate(date: string): string {
  return dayjs.utc(date).local().format("MMM D, YYYY");
}

/** "2026-03-17T10:25:41Z" → "17 March, 2026" */
export function formatLongDate(date: string): string {
  return dayjs.utc(date).local().format("D MMMM, YYYY");
}

/** "2026-04-22T10:15:00Z" → "Apr 22, 2026 · 10:15 AM" */
export function formatDateTime(date: string): string {
  return dayjs.utc(date).local().format("MMM D, YYYY · hh:mm A");
}

/** "2026-04-19T10:05:41Z" → "Apr 19 - 10:05 AM" */
export function formatShortDateTime(date: string): string {
  return dayjs.utc(date).local().format("MMM D - hh:mm A");
}

/**
 * Local calendar date (no time) → UTC ISO string, pinned to start of day.
 * Use when sending a date-only value the backend stores as a timestamp.
 */
export function stampDateToUtc(date: Date): string {
  return dayjs(date).startOf("day").utc().toISOString();
}
