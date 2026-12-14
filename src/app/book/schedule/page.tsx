"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { DateSelector, TimeSlotSelector } from "@/components/Schedule";
import { EmptyState, PageHeader, Rating, StickyBar } from "@/components/ui";
import { actions, useApp } from "@/context/AppContext";
import { getElectrician } from "@/data/electricians";
import { getService, services } from "@/data/services";
import { fullDate, isSlotFree, money, nextSlot, timeLabel } from "@/utils";

export default function SchedulePage() {
  const router = useRouter();
  const { draft, bookings } = useApp();
  const e = getElectrician(draft.electricianId);
  if (!e) return <EmptyState title="Pick an electrician first" text="Choose who should visit, then select a time." href="/electricians" action="Browse electricians" />;

  const date = draft.date ?? nextSlot(e, bookings)?.date;
  const time = date && draft.time && isSlotFree(e, date, draft.time, bookings) ? draft.time : undefined;
  const ready = Boolean(date && time && getService(draft.serviceId));

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="Select date & time" fallback="/electricians" />
      <div className="card mb-6 flex items-center gap-3 p-3">
        <Image src={e.photo} alt="" width={56} height={56} className="size-14 rounded-xl object-cover" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-bold">{e.name}</p>
          <p className="flex items-center gap-2 text-sm text-muted"><Rating value={e.rating} /> {money(e.rate)}/hour</p>
        </div>
        <Link href="/electricians" className="text-sm font-semibold text-brand">Change</Link>
      </div>

      <label className="mb-6 block text-sm font-bold">
        Service
        <select value={draft.serviceId ?? ""} onChange={(ev) => actions.setDraft({ serviceId: ev.target.value, problem: "" })} className="field mt-2 font-normal">
          <option value="" disabled>Choose a service</option>
          {services.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </label>

      <h2 className="mb-3 font-bold">When should the electrician arrive?</h2>
      {date ? (
        <>
          <DateSelector electrician={e} value={date} onChange={(d) => actions.setDraft({ date: d, time: undefined })} />
          <div className="mt-6">
            <TimeSlotSelector electrician={e} date={date} value={time} onChange={(t) => actions.setDraft({ date, time: t })} />
          </div>
        </>
      ) : (
        <EmptyState title="No slots this week" text={`${e.name} is fully booked.`} href="/electricians" action="Choose another" />
      )}

      <p className="mt-5 text-sm text-muted" aria-live="polite">
        {date && time ? `Selected: ${fullDate(date)}, ${timeLabel(time)}` : "Select an available time slot."}
        {!draft.serviceId && " Choose a service to continue."}
      </p>
      <StickyBar>
        <button type="button" className="btn-primary min-h-12" disabled={!ready} onClick={() => router.push("/book/summary")}>Proceed to summary</button>
      </StickyBar>
    </div>
  );
}
