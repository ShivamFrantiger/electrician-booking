import type { Booking } from "@/types";
import { dateKey } from "@/utils";
import { suggestions } from "./locations";

/** Sample history, dated relative to the first sign-in. */
export const seedBookings = (): Booking[] => {
  const ago = (days: number) => dateKey(new Date(Date.now() - days * 86_400_000));
  const address = suggestions[0];
  return [
    { id: "VL-482913", serviceId: "fan", problem: "Bedroom fan was noisy", electricianId: "rahul", address, date: ago(12), time: "11:00", total: 267 },
    { id: "VL-371044", serviceId: "mcb", problem: "Breaker tripping at night", electricianId: "mahesh", address, date: ago(34), time: "17:00", total: 367 },
  ];
};
