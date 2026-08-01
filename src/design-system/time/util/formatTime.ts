import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";

dayjs.extend(utc);

/** "2026-04-22T02:50:00Z" → "2:50 AM" (viewer's local timezone) */
export function formatTime(date: string): string {
  return dayjs.utc(date).local().format("h:mm A");
}

/** start + end → "2:50 AM - 3:40 AM" */
export function formatTimeRange(start: string, end: string): string {
  return `${formatTime(start)} - ${formatTime(end)}`;
}

/** 24h clock string "14:05" → "02:05 PM". Empty input → "". */
export function format24To12(time: string): string {
  if (!time) return "";

  const [rawHour, rawMinute] = time.split(":").map(Number);
  const suffix = rawHour < 12 ? "AM" : "PM";
  const hour = rawHour % 12 || 12;

  return `${String(hour).padStart(2, "0")}:${String(rawMinute ?? 0).padStart(2, "0")} ${suffix}`;
}

/** "14:05" → { hour12: "02", minute: "05", period: "PM" } */
export function parseTo12(value: string): {
  hour12: string;
  minute: string;
  period: "AM" | "PM";
} {
  if (!value) return { hour12: "", minute: "", period: "AM" };

  const [rawHour, rawMinute] = value.split(":").map(Number);

  return {
    hour12: String(rawHour % 12 || 12).padStart(2, "0"),
    minute: String(rawMinute ?? 0).padStart(2, "0"),
    period: rawHour < 12 ? "AM" : "PM",
  };
}

/** ("02", "05", "PM") → "14:05" */
export function to24(hour12: string, minute: string, period: "AM" | "PM"): string {
  let hour = parseInt(hour12, 10);
  if (period === "AM" && hour === 12) hour = 0;
  if (period === "PM" && hour !== 12) hour += 12;

  return `${String(hour).padStart(2, "0")}:${minute}`;
}
