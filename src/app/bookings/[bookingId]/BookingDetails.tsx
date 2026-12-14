"use client";

import Image from "next/image";
import Link from "next/link";
import { BookingActions, StatusBadge } from "@/components/booking";
import { EmptyState, PageHeader, Rating } from "@/components/ui";
import { useApp } from "@/context/AppContext";
import { getElectrician } from "@/data/electricians";
import { getService } from "@/data/services";
import { fullDate, money, statusOf, timeLabel } from "@/utils";

export function BookingDetails({ id }: { id: string }) {
  const booking = useApp().bookings.find((b) => b.id === id);
  if (!booking) return <EmptyState title="Booking not found" text="We couldn't find this booking." href="/bookings" action="My bookings" />;
  const e = getElectrician(booking.electricianId)!;
  const rows = [
    ["Booking ID", booking.id],
    ["Service", getService(booking.serviceId)!.name],
    ["Problem", booking.problem || "Not described"],
    ["Date", fullDate(booking.date)],
    ["Arrival time", timeLabel(booking.time)],
    ["Address", booking.address.line],
    ["Estimated price", money(booking.total)],
  ];

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="Booking details" fallback="/bookings" />
      <div className="card p-4">
        <div className="mb-4 flex items-center gap-3">
          <Image src={e.photo} alt="" width={56} height={56} className="size-14 rounded-full object-cover" />
          <div className="flex-1">
            <Link href={`/electricians/${e.id}`} className="font-bold hover:text-brand">{e.name}</Link>
            <div><Rating value={e.rating} count={e.reviews} /></div>
          </div>
          <StatusBadge status={statusOf(booking)} />
        </div>
        <dl className="space-y-3 border-t border-line pt-4 text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4">
              <dt className="shrink-0 text-muted">{k}</dt>
              <dd className="min-w-0 text-right font-medium break-words">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="my-4 text-xs text-muted">The final amount may vary with the actual work and time taken.</p>
        <BookingActions booking={booking} />
      </div>
    </div>
  );
}
