"use client";

import { MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { actions } from "@/context/AppContext";
import { getElectrician } from "@/data/electricians";
import { getService } from "@/data/services";
import type { Booking, Electrician, Service } from "@/types";
import { fullDate, hoursLabel, money, PLATFORM_FEE, price, statusOf, timeLabel, VISIT_FEE, type Status } from "@/utils";
import { Sheet } from "./Sheet";

const STATUS_STYLE: Record<Status, string> = {
  Confirmed: "bg-emerald-50 text-emerald-700",
  Completed: "bg-surface text-muted",
  Cancelled: "bg-red-50 text-red-700",
};

export const StatusBadge = ({ status }: { status: Status }) => (
  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLE[status]}`}>{status}</span>
);

export function PriceBreakdown({ electrician, service }: { electrician: Electrician; service: Service }) {
  const { labour, total } = price(electrician, service);
  const rows = [
    ["Hourly rate", `${money(electrician.rate)}/hour`],
    ["Estimated duration", hoursLabel(service.hours)],
    ["Estimated service cost", money(labour)],
    ["Visit charge", money(VISIT_FEE)],
    ["Platform fee", money(PLATFORM_FEE)],
  ];
  return (
    <div>
      <dl className="space-y-2 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4">
            <dt className="text-muted">{k}</dt>
            <dd className="font-medium">{v}</dd>
          </div>
        ))}
        <div className="flex justify-between gap-4 border-t border-dashed border-line pt-3 text-base font-bold">
          <dt>Total estimate</dt>
          <dd>{money(total)}</dd>
        </div>
      </dl>
      <p className="mt-3 rounded-lg bg-amber-50 p-3 text-xs text-amber-800">
        This is an estimate. The final amount may vary with the actual work and time taken. Spare parts and materials are charged separately. Pay after the service.
      </p>
    </div>
  );
}

export function ContactButton({ electrician, className }: { electrician: Electrician; className: string }) {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState("");
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>Contact</button>
      <Sheet open={open} onClose={() => { setOpen(false); setSent(""); }} title={`Contact ${electrician.name}`}>
        {sent ? (
          <p role="status" className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">{sent}</p>
        ) : (
          <div className="grid gap-2">
            <button type="button" className="btn-primary" onClick={() => setSent(`Demo: a call to ${electrician.name} would connect through a masked number.`)}>
              <Phone className="size-4" /> Call
            </button>
            {["Please call before arriving.", "I'm running a little late.", "Please bring common spare parts."].map((m) => (
              <button key={m} type="button" className="btn-secondary justify-start" onClick={() => setSent(`Demo message sent: “${m}”`)}>
                <MessageCircle className="size-4" /> {m}
              </button>
            ))}
          </div>
        )}
      </Sheet>
    </>
  );
}

export function BookingActions({ booking }: { booking: Booking }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const electrician = getElectrician(booking.electricianId)!;
  const upcoming = statusOf(booking) === "Confirmed";

  const again = () => {
    actions.setDraft({ serviceId: booking.serviceId, problem: booking.problem, electricianId: booking.electricianId, date: undefined, time: undefined });
    router.push("/book/schedule");
  };

  return (
    <div className="flex gap-2 *:flex-auto *:px-3">
      {upcoming && <button type="button" className="btn-secondary text-red-600!" onClick={() => setConfirming(true)}>Cancel</button>}
      {upcoming && <ContactButton electrician={electrician} className="btn-secondary" />}
      <button type="button" className="btn-primary" onClick={again}>Book again</button>
      <Sheet open={confirming} onClose={() => setConfirming(false)} title="Cancel this booking?">
        <p className="mb-5 text-sm text-muted">
          {electrician.name} will no longer visit on {fullDate(booking.date)} at {timeLabel(booking.time)}.
        </p>
        <div className="grid grid-cols-2 gap-2">
          <button type="button" className="btn-secondary" onClick={() => setConfirming(false)}>Keep booking</button>
          <button type="button" className="btn bg-red-600 text-white" onClick={() => { actions.cancelBooking(booking.id); setConfirming(false); }}>Yes, cancel</button>
        </div>
      </Sheet>
    </div>
  );
}

export function BookingCard({ booking }: { booking: Booking }) {
  const e = getElectrician(booking.electricianId)!;
  return (
    <article className="card p-4">
      <Link href={`/bookings/${booking.id}`} className="block">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-bold">{getService(booking.serviceId)?.name}</h3>
          <StatusBadge status={statusOf(booking)} />
        </div>
        <div className="mt-3 flex items-center gap-3">
          <Image src={e.photo} alt="" width={48} height={48} className="size-12 rounded-full object-cover" />
          <div className="text-sm">
            <p className="font-semibold">{e.name}</p>
            <p className="text-muted">{fullDate(booking.date)} · {timeLabel(booking.time)}</p>
          </div>
          <p className="ml-auto text-right text-sm font-bold">{money(booking.total)}<span className="block text-xs font-normal text-muted">estimate</span></p>
        </div>
        <p className="mt-3 text-xs font-semibold text-brand">View details</p>
      </Link>
      <div className="mt-3 border-t border-line pt-3">
        <BookingActions booking={booking} />
      </div>
    </article>
  );
}
