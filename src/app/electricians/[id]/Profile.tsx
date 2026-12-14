"use client";

import { Check, Star } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useBookNow } from "@/components/cards";
import { DateSelector, TimeSlotSelector } from "@/components/Schedule";
import { PageHeader, Rating, StickyBar, Verified } from "@/components/ui";
import { useApp } from "@/context/AppContext";
import { reviews } from "@/data/electricians";
import { services } from "@/data/services";
import type { Electrician } from "@/types";
import { money, nextSlot } from "@/utils";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function Profile({ electrician: e }: { electrician: Electrician }) {
  const { bookings } = useApp();
  const bookNow = useBookNow();
  const next = nextSlot(e, bookings);
  const [picked, setPicked] = useState<string>();
  const date = picked ?? next?.date;
  const stats = [
    [`${e.experience} yrs`, "Experience"],
    [e.jobs.toLocaleString("en-IN"), "Jobs done"],
    [`${e.distance} km`, "Away"],
    [money(e.rate), "Per hour"],
  ];
  const offered = services.filter((s) => s.id !== "ac" || e.skills.includes("AC points"));

  const bookButton = (
    <button type="button" className="btn-primary min-h-12 w-full" disabled={!next} onClick={() => bookNow(e.id)}>
      {next ? "Book Now" : "Fully booked this week"}
    </button>
  );

  return (
    <div>
      <PageHeader title="Electrician profile" fallback="/electricians" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-10">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface lg:aspect-square">
            <Image src={e.photo} alt={e.name} fill preload sizes="(min-width: 1024px) 360px, 100vw" className="object-cover object-[center_30%]" />
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-bold">{e.name}</h2>
            <Verified />
          </div>
          <Rating value={e.rating} count={e.reviews} />
          <dl className="mt-4 grid grid-cols-4 divide-x divide-line rounded-xl border border-line py-3 text-center">
            {stats.map(([v, k]) => (
              <div key={k} className="flex flex-col-reverse">
                <dt className="text-xs text-muted">{k}</dt>
                <dd className="text-sm font-bold">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 hidden lg:block">{bookButton}</div>
        </aside>

        <div className="space-y-8">
          <section>
            <h3 className="mb-2 font-bold">About</h3>
            <p className="text-sm leading-relaxed text-muted">{e.about}</p>
          </section>
          <section>
            <h3 className="mb-2 font-bold">Skills and specializations</h3>
            <ul className="flex flex-wrap gap-2">{e.skills.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
          </section>
          <section>
            <h3 className="mb-2 font-bold">Services offered</h3>
            <ul className="grid gap-2 text-sm sm:grid-cols-2">
              {offered.map((s) => <li key={s.id} className="flex items-center gap-2"><Check className="size-4 shrink-0 text-emerald-600" />{s.name}</li>)}
            </ul>
          </section>
          <section>
            <h3 className="mb-2 font-bold">Working hours</h3>
            <p className="text-sm text-muted">9:00 AM to 7:00 PM. Weekly off on {DAYS[e.dayOff]}.</p>
          </section>
          <section>
            <h3 className="mb-3 font-bold">Available dates</h3>
            <DateSelector electrician={e} value={date} onChange={setPicked} />
            {date && (
              <div className="mt-4">
                <TimeSlotSelector electrician={e} date={date} onChange={(time) => bookNow(e.id, { date, time })} />
              </div>
            )}
          </section>
          <section>
            <h3 className="mb-2 font-bold">Customer reviews</h3>
            <ul className="divide-y divide-line">
              {reviews.map((r) => (
                <li key={r.name} className="py-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">{r.name}</p>
                    <span role="img" className="flex" aria-label={`${r.stars} out of 5`}>
                      {Array.from({ length: r.stars }, (_, i) => <Star key={i} className="size-3.5 fill-amber-400 text-amber-400" />)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted">{r.text}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
      <div className="lg:hidden">
        <StickyBar>{bookButton}</StickyBar>
      </div>
    </div>
  );
}
