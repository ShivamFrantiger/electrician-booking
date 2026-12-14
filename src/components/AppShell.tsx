"use client";

import { Bell, CalendarCheck, ChevronDown, CircleHelp, Home, MapPin, User } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useApp, useStore } from "@/context/AppContext";
import { CITY } from "@/data/locations";
import { getService } from "@/data/services";
import { dayLabel, statusOf, timeLabel } from "@/utils";
import { Logo } from "./Logo";
import { Sheet } from "./Sheet";

const NAV = [
  { href: "/", label: "Home", icon: Home },
  { href: "/bookings", label: "Bookings", icon: CalendarCheck },
  { href: "/help", label: "Help", icon: CircleHelp },
  { href: "/profile", label: "Profile", icon: User },
];
const PUBLIC = ["/login", "/verify"];

export const Splash = () => (
  <div className="grid min-h-dvh place-items-center">
    <Logo className="animate-pulse" />
  </div>
);

export function AppShell({ children }: { children: React.ReactNode }) {
  const state = useStore();
  const path = usePathname();
  const router = useRouter();
  const isPublic = PUBLIC.includes(path) || path === "/partner" || path.startsWith("/partner/");
  const blocked = Boolean(state && !state.user && !isPublic);

  useEffect(() => {
    if (blocked) router.replace("/login");
  }, [blocked, router]);

  if (!state || blocked) return <Splash />;
  if (isPublic) return <>{children}</>;

  const tabbed = NAV.some((n) => n.href === path);
  return (
    <>
      <Header path={path} />
      <main className={`page-in mx-auto w-full max-w-[1200px] px-4 pt-4 lg:px-6 lg:py-8 ${tabbed ? "pb-24" : "pb-6"}`}>{children}</main>
      {tabbed && (
        <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
          {NAV.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined} className={`flex flex-col items-center gap-1 py-2.5 text-xs font-medium ${path === href ? "text-brand" : "text-muted"}`}>
              <Icon className="size-5" />
              {label}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}

function Header({ path }: { path: string }) {
  return (
    <header className="sticky top-0 z-40 hidden border-b border-line bg-white lg:block">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-8 px-6">
        <Link href="/"><Logo /></Link>
        <LocationButton />
        <nav aria-label="Main" className="ml-auto flex gap-1">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined} className={`rounded-lg px-3 py-2 text-sm font-semibold ${path === n.href ? "bg-brand-soft text-brand" : "text-muted hover:text-ink"}`}>
              {n.label}
            </Link>
          ))}
        </nav>
        <Notifications />
      </div>
    </header>
  );
}

export function LocationButton() {
  const { address } = useApp();
  return (
    <Link href="/location" className="flex min-w-0 items-center gap-2">
      <MapPin className="size-5 shrink-0 text-brand" />
      <span className="min-w-0">
        <span className="flex items-center gap-1 text-sm font-bold">
          {address.label} <ChevronDown className="size-4" />
        </span>
        <span className="block max-w-56 truncate text-xs text-muted">{address.area}, {CITY}</span>
      </span>
    </Link>
  );
}

export function Notifications() {
  const { bookings } = useApp();
  const [open, setOpen] = useState(false);
  const upcoming = bookings.filter((b) => statusOf(b) === "Confirmed");
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label={`Notifications, ${upcoming.length} upcoming`} className="relative grid size-10 shrink-0 place-items-center rounded-full border border-line">
        <Bell className="size-5" />
        {upcoming.length > 0 && <span className="absolute top-2 right-2.5 size-2 rounded-full bg-red-500" />}
      </button>
      <Sheet open={open} onClose={() => setOpen(false)} title="Notifications">
        {upcoming.length === 0 ? (
          <p className="text-sm text-muted">You have no new notifications.</p>
        ) : (
          <ul className="divide-y divide-line">
            {upcoming.map((b) => (
              <li key={b.id}>
                <Link href={`/bookings/${b.id}`} onClick={() => setOpen(false)} className="block py-3">
                  <span className="block text-sm font-semibold">Booking confirmed</span>
                  <span className="text-sm text-muted">{getService(b.serviceId)?.name}, {dayLabel(b.date)} at {timeLabel(b.time)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Sheet>
    </>
  );
}
