"use client";

import { Briefcase, Clock, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { actions, useApp } from "@/context/AppContext";
import type { Electrician, Service } from "@/types";
import { dayLabel, money, nextSlot, timeLabel } from "@/utils";
import { Rating, Verified } from "./ui";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link href={`/services/${service.id}`} className="group block">
      <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-surface">
        <Image src={service.image} alt="" fill sizes="(min-width: 1024px) 280px, 45vw" className="object-cover transition duration-300 group-hover:scale-105" />
      </span>
      <span className="mt-2 block text-sm leading-snug font-semibold">{service.name}</span>
    </Link>
  );
}

/** Starts a booking with this electrician, dropping any slot picked for another. */
export function useBookNow() {
  const router = useRouter();
  const { draft } = useApp();
  return (id: string, slot?: { date: string; time: string }) => {
    if (slot) actions.setDraft({ electricianId: id, ...slot });
    else if (draft.electricianId !== id) actions.setDraft({ electricianId: id, date: undefined, time: undefined });
    router.push("/book/schedule");
  };
}

export function ElectricianCard({ electrician: e }: { electrician: Electrician }) {
  const { bookings } = useApp();
  const bookNow = useBookNow();
  const next = nextSlot(e, bookings);
  const today = next && dayLabel(next.date) === "Today";
  return (
    <article className="card flex flex-col p-4">
      <div className="flex gap-3">
        <Image src={e.photo} alt={e.name} width={88} height={88} loading="eager" className="size-20 shrink-0 rounded-xl object-cover" />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-bold">{e.name}</h3>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <Verified />
            <Rating value={e.rating} count={e.reviews} />
          </div>
          <p className="mt-1.5 text-sm"><span className="font-bold">{money(e.rate)}</span><span className="text-muted">/hour</span></p>
        </div>
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
        <li className="flex items-center gap-1"><Briefcase className="size-3.5" />{e.experience} yrs experience</li>
        <li className="flex items-center gap-1"><MapPin className="size-3.5" />{e.distance} km away</li>
        <li>{e.jobs.toLocaleString("en-IN")} jobs done</li>
      </ul>
      <p className={`mt-3 mb-3 flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold ${today ? "bg-emerald-50 text-emerald-700" : "bg-surface text-muted"}`}>
        <Clock className="size-3.5 shrink-0" />
        {next ? `${today ? "Available today" : "Next available"}: ${dayLabel(next.date)}, ${timeLabel(next.time)}` : "Fully booked this week"}
      </p>
      <div className="mt-auto grid grid-cols-2 gap-2">
        <Link href={`/electricians/${e.id}`} className="btn-secondary">View Profile</Link>
        <button type="button" className="btn-primary" disabled={!next} onClick={() => bookNow(e.id)}>Book Now</button>
      </div>
    </article>
  );
}
