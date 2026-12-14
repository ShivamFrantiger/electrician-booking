"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { StatusBadge } from "@/components/booking";
import { EmptyState } from "@/components/ui";
import { useApp } from "@/context/AppContext";
import { getElectrician } from "@/data/electricians";
import { getService } from "@/data/services";
import { fullDate, money, statusOf, timeLabel } from "@/utils";

export function Confirmation({ id }: { id: string }) {
  const booking = useApp().bookings.find((b) => b.id === id);
  if (!booking) return <EmptyState title="Booking not found" text="It may have been removed when you logged out." href="/" action="Back to Home" />;
  const e = getElectrician(booking.electricianId)!;
  const rows = [
    ["Service", getService(booking.serviceId)!.name],
    ["Date", fullDate(booking.date)],
    ["Arrival time", timeLabel(booking.time)],
    ["Address", booking.address.line],
    ["Estimated price", money(booking.total)],
  ];

  return (
    <div className="mx-auto max-w-md text-center">
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 15 }} className="mx-auto mt-6 grid size-28 place-items-center rounded-full bg-emerald-50">
        <span className="grid size-20 place-items-center rounded-full bg-emerald-600 text-white"><Check className="size-10" strokeWidth={3} /></span>
      </motion.div>
      <h1 className="mt-4 text-2xl font-bold">Booking confirmed</h1>
      <p className="text-sm text-muted">Booking ID <span className="font-semibold text-ink">{booking.id}</span></p>
      <div className="card mt-6 p-4 text-left">
        <div className="flex items-center gap-3 border-b border-line pb-3">
          <Image src={e.photo} alt={e.name} width={56} height={56} className="size-14 rounded-full object-cover" />
          <p className="flex-1 font-bold">{e.name}</p>
          <StatusBadge status={statusOf(booking)} />
        </div>
        <dl className="space-y-2 pt-3 text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4">
              <dt className="shrink-0 text-muted">{k}</dt>
              <dd className="text-right font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-6 grid gap-2">
        <Link href={`/bookings/${booking.id}`} className="btn-primary min-h-12">View Booking</Link>
        <Link href="/" className="btn-secondary">Back to Home</Link>
      </div>
    </div>
  );
}
