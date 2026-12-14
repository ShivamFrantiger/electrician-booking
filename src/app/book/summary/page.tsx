"use client";

import { CalendarDays, MapPin, Wrench } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useState } from "react";
import { PriceBreakdown } from "@/components/booking";
import { EmptyState, PageHeader, Rating, StickyBar, Verified } from "@/components/ui";
import { actions, useApp } from "@/context/AppContext";
import { getElectrician } from "@/data/electricians";
import { getService } from "@/data/services";
import { fullDate, hoursLabel, isSlotFree, price, timeLabel } from "@/utils";

export default function SummaryPage() {
  const router = useRouter();
  const { draft, address, bookings } = useApp();
  const [submitting, setSubmitting] = useState(false);
  const e = getElectrician(draft.electricianId);
  const s = getService(draft.serviceId);
  const { date, time, problem } = draft;

  useLayoutEffect(() => () => setSubmitting(false), []);

  useEffect(() => {
    if (!submitting || !e || !s || !date || !time) return;
    const t = setTimeout(() => {
      const id = `VL-${Math.floor(100000 + Math.random() * 900000)}`;
      actions.addBooking({ id, serviceId: s.id, problem: problem ?? "", electricianId: e.id, address, date, time, total: price(e, s).total });
      actions.setDraft({ date: undefined, time: undefined, problem: "" });
      router.replace(`/book/confirmation/${id}`);
    }, 1200);
    return () => clearTimeout(t);
  }, [submitting, e, s, date, time, problem, address, router]);

  // While submitting, the slot is about to be taken by this booking.
  if (submitting && (!date || !time)) return <p role="status" className="py-20 text-center text-muted">Confirming your booking…</p>;
  if (!e || !s || !date || !time || (!submitting && !isSlotFree(e, date, time, bookings)))
    return <EmptyState title="Choose a time slot" text="Your booking needs a service, an electrician and an available time." href={e ? "/book/schedule" : "/electricians"} action="Continue booking" />;

  const change = (href: string, label: string) => (
    <Link href={href} className="shrink-0 text-sm font-semibold text-brand">{label}</Link>
  );

  return (
    <div>
      <PageHeader title="Booking summary" fallback="/book/schedule" />
      <div className="grid gap-4 lg:grid-cols-[1fr_380px] lg:items-start lg:gap-8">
        <div className="space-y-4">
          <section className="card flex gap-3 p-4">
            <Wrench className="size-5 shrink-0 text-brand" />
            <div className="min-w-0">
              <h2 className="font-bold">{s.name}</h2>
              <p className="text-sm text-muted">Estimated duration: {hoursLabel(s.hours)}</p>
              {problem && <p className="mt-2 text-sm break-words">“{problem}”</p>}
            </div>
          </section>
          <section className="card flex items-center gap-3 p-4">
            <Image src={e.photo} alt="" width={56} height={56} className="size-14 rounded-xl object-cover" />
            <div className="min-w-0 flex-1">
              <h2 className="truncate font-bold">{e.name}</h2>
              <div className="flex flex-wrap items-center gap-2"><Rating value={e.rating} /><Verified /></div>
            </div>
            {change("/electricians", "Change electrician")}
          </section>
          <section className="card flex gap-3 p-4">
            <CalendarDays className="size-5 shrink-0 text-brand" />
            <div className="flex-1">
              <h2 className="font-bold">{fullDate(date)}</h2>
              <p className="text-sm text-muted">Arrival at {timeLabel(time)}</p>
            </div>
            {change("/book/schedule", "Change date/time")}
          </section>
          <section className="card flex gap-3 p-4">
            <MapPin className="size-5 shrink-0 text-brand" />
            <div className="flex-1">
              <h2 className="font-bold">{address.label}</h2>
              <p className="text-sm text-muted">{address.line}</p>
            </div>
            {change("/location", "Change address")}
          </section>
        </div>
        <aside className="card p-4 lg:sticky lg:top-24">
          <h2 className="mb-3 font-bold">Price details</h2>
          <PriceBreakdown electrician={e} service={s} />
          <StickyBar>
            <button type="button" className="btn-primary min-h-12" disabled={submitting} onClick={() => setSubmitting(true)}>
              {submitting ? "Confirming…" : "Confirm booking"}
            </button>
          </StickyBar>
        </aside>
      </div>
    </div>
  );
}
