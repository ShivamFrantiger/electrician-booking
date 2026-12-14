"use client";

import { CalendarClock, IndianRupee, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LocationButton, Notifications } from "@/components/AppShell";
import { ElectricianCard, ServiceCard } from "@/components/cards";
import { EmptyState, SearchBar } from "@/components/ui";
import { useApp } from "@/context/AppContext";
import { electricians } from "@/data/electricians";
import { getService, services } from "@/data/services";
import { fullDate, money } from "@/utils";

const WHY = [
  { icon: ShieldCheck, title: "Verified professionals", text: "Background-checked electricians with ratings from customers." },
  { icon: IndianRupee, title: "Transparent pricing", text: "See hourly rates and an estimate before you book." },
  { icon: CalendarClock, title: "Flexible scheduling", text: "Pick a time that suits you, up to a week ahead." },
];
const MIN_RATE = Math.min(...electricians.map((e) => e.rate));

export default function HomePage() {
  const { bookings } = useApp();
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const matches = services.filter((s) => [s.name, s.description, ...s.problems].join(" ").toLowerCase().includes(q));
  const topRated = [...electricians].sort((a, b) => b.rating - a.rating || a.distance - b.distance).slice(0, 3);
  const recent = [...new Set(bookings.map((b) => b.serviceId))].slice(0, 3).map((id) => bookings.find((b) => b.serviceId === id)!);

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3 lg:hidden">
          <div className="min-w-0">
            <p className="mb-1 text-xs font-medium text-muted">Hi, Welcome!</p>
            <LocationButton />
          </div>
          <Notifications />
        </div>
        <h1 className="hidden text-2xl font-bold lg:block">Hi, Welcome!</h1>
        <SearchBar value={query} onChange={setQuery} placeholder="What electrical service do you need?" />
      </div>

      {q ? (
        matches.length ? (
          <section aria-label="Search results" className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {matches.map((s) => <ServiceCard key={s.id} service={s} />)}
          </section>
        ) : (
          <EmptyState title="No matching service" text="Try “fan”, “switch” or “inverter”." action="Clear search" onClick={() => setQuery("")} />
        )
      ) : (
        <>
          <section className="grid overflow-hidden rounded-2xl bg-ink text-white sm:grid-cols-2">
            <div className="flex flex-col items-start justify-center gap-3 p-6 lg:p-10">
              <h2 className="text-xl leading-tight font-bold lg:text-3xl">Electrical problems? We&apos;ve got you covered.</h2>
              <p className="text-sm text-white/70">Expert electricians at your doorstep.</p>
              <Link href="/services/inspection" className="btn bg-white text-ink">Book an electrician</Link>
            </div>
            <div className="relative h-44 sm:h-auto sm:min-h-56">
              <Image src="/images/hero.jpg" alt="Electrician repairing a fitting" fill preload sizes="(min-width: 640px) 600px, 100vw" className="object-cover" />
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-bold">What do you need help with?</h2>
            <div className="grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-4 lg:gap-5">
              {services.map((s) => <ServiceCard key={s.id} service={s} />)}
            </div>
          </section>

          <section className="-mx-4 bg-surface px-4 py-5 lg:mx-0 lg:rounded-2xl lg:p-6">
            <h2 className="mb-3 text-lg font-bold">Popular services</h2>
            <div className="no-scrollbar flex gap-3 overflow-x-auto">
              {services.filter((s) => s.popular).map((s) => (
                <Link key={s.id} href={`/services/${s.id}`} className="card w-44 shrink-0 overflow-hidden lg:w-auto lg:flex-1">
                  <span className="relative block h-28">
                    <Image src={s.image} alt="" fill sizes="280px" className="object-cover" />
                  </span>
                  <span className="block p-3">
                    <span className="block truncate text-sm font-semibold">{s.short}</span>
                    <span className="text-xs text-muted">From {money(Math.round(MIN_RATE * s.hours))}</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <section>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold">Top-rated electricians near you</h2>
              <Link href="/electricians" className="shrink-0 text-sm font-semibold text-brand">See all</Link>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {topRated.map((e) => <ElectricianCard key={e.id} electrician={e} />)}
            </div>
          </section>

          {recent.length > 0 && (
            <section>
              <h2 className="mb-3 text-lg font-bold">Recently booked services</h2>
              <div className="grid gap-3 md:grid-cols-3">
                {recent.map((b) => {
                  const s = getService(b.serviceId)!;
                  return (
                    <Link key={b.id} href={`/services/${s.id}`} className="card flex items-center gap-3 p-3">
                      <Image src={s.image} alt="" width={64} height={64} className="size-16 rounded-lg object-cover" />
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold">{s.name}</span>
                        <span className="block text-xs text-muted">{fullDate(b.date)}</span>
                        <span className="text-xs font-semibold text-brand">Book again</span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          <section>
            <h2 className="mb-3 text-lg font-bold">Why choose us?</h2>
            <div className="grid gap-3 md:grid-cols-3">
              {WHY.map(({ icon: Icon, title, text }) => (
                <div key={title} className="card flex gap-3 p-4">
                  <Icon className="size-6 shrink-0 text-brand" />
                  <div>
                    <h3 className="text-sm font-bold">{title}</h3>
                    <p className="mt-0.5 text-sm text-muted">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
