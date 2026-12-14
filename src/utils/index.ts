import { getService } from "@/data/services";
import type { Booking, Electrician, Service } from "@/types";

export const VISIT_FEE = 49;
export const PLATFORM_FEE = 19;

export const SLOT_GROUPS = [
  { label: "Morning", times: ["09:00", "10:00", "11:00"] },
  { label: "Afternoon", times: ["12:00", "14:00", "15:00", "16:00"] },
  { label: "Evening", times: ["17:00", "18:00"] },
];

export const price = (e: Electrician, s: Service) => {
  const labour = Math.round(e.rate * s.hours);
  return { labour, total: labour + VISIT_FEE + PLATFORM_FEE };
};

export const money = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const hoursLabel = (h: number) => (h === 1 ? "1 hour" : `${h} hours`);

export const dateKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const at = (date: string, time = "00:00") => new Date(`${date}T${time}:00`);

export const nextDays = (count = 7) =>
  Array.from({ length: count }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return dateKey(d);
  });

export const dayLabel = (date: string) => {
  const [today, tomorrow] = nextDays(2);
  if (date === today) return "Today";
  if (date === tomorrow) return "Tomorrow";
  return at(date).toLocaleDateString("en-IN", { weekday: "short" });
};

export const fullDate = (date: string) =>
  at(date).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });

export const timeLabel = (time: string) => {
  const h = Number(time.slice(0, 2));
  return `${h % 12 || 12}:${time.slice(3)} ${h < 12 ? "AM" : "PM"}`;
};

// FNV-1a with a final shift, so neighbouring dates and times do not correlate.
const hash = (s: string) => {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return (h ^ (h >>> 15)) >>> 0;
};

/** Mock availability: stable per electrician, date and time. */
export const isSlotFree = (e: Electrician, date: string, time: string, bookings: Booking[]) =>
  at(date, time).getTime() > Date.now() + 30 * 60_000 &&
  at(date).getDay() !== e.dayOff &&
  hash(`${e.id}|${date}|${time}`) % 10 > 3 &&
  !bookings.some((b) => !b.cancelled && b.electricianId === e.id && b.date === date && b.time === time);

export const hasSlotOn = (e: Electrician, date: string, bookings: Booking[]) =>
  SLOT_GROUPS.some((g) => g.times.some((t) => isSlotFree(e, date, t, bookings)));

export const nextSlot = (e: Electrician, bookings: Booking[]) => {
  for (const date of nextDays())
    for (const g of SLOT_GROUPS)
      for (const time of g.times) if (isSlotFree(e, date, time, bookings)) return { date, time };
};

export type Status = "Confirmed" | "Completed" | "Cancelled";

export const statusOf = (b: Booking): Status => {
  if (b.cancelled) return "Cancelled";
  const end = at(b.date, b.time).getTime() + (getService(b.serviceId)?.hours ?? 1) * 3_600_000;
  return end < Date.now() ? "Completed" : "Confirmed";
};
