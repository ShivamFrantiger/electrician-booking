"use client";

import { useState } from "react";
import { BookingCard } from "@/components/booking";
import { EmptyState } from "@/components/ui";
import { useApp } from "@/context/AppContext";
import { at, statusOf, type Status } from "@/utils";

const TABS: [Status, string][] = [["Confirmed", "Upcoming"], ["Completed", "Completed"], ["Cancelled", "Cancelled"]];

export default function BookingsPage() {
  const { bookings } = useApp();
  const [tab, setTab] = useState<Status>("Confirmed");
  const label = TABS.find(([s]) => s === tab)![1];
  const list = bookings
    .filter((b) => statusOf(b) === tab)
    .sort((a, b) => (at(a.date, a.time).getTime() - at(b.date, b.time).getTime()) * (tab === "Confirmed" ? 1 : -1));

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">My bookings</h1>
      <div role="group" aria-label="Booking status" className="mb-4 flex border-b border-line">
        {TABS.map(([status, name]) => (
          <button key={status} type="button" aria-pressed={tab === status} onClick={() => setTab(status)} className={`flex-1 border-b-2 py-3 text-sm font-semibold sm:flex-none sm:px-8 ${tab === status ? "border-brand text-brand" : "border-transparent text-muted"}`}>
            {name} ({bookings.filter((b) => statusOf(b) === status).length})
          </button>
        ))}
      </div>
      {list.length ? (
        <div className="grid gap-4 md:grid-cols-2">{list.map((b) => <BookingCard key={b.id} booking={b} />)}</div>
      ) : (
        <EmptyState title={`No ${label.toLowerCase()} bookings`} text="Your bookings will appear here." href="/" action="Book a service" />
      )}
    </div>
  );
}
