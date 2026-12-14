"use client";

import { CalendarCheck, ChevronRight, CircleHelp, Info, LogOut, MapPin, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Sheet } from "@/components/Sheet";
import { actions, useApp } from "@/context/AppContext";

const LINKS = [
  { href: "/bookings", label: "My bookings", icon: CalendarCheck },
  { href: "/help", label: "Help and support", icon: CircleHelp },
  { href: "/help#about", label: "About the platform", icon: Info },
];

export default function ProfilePage() {
  const router = useRouter();
  const { user, addresses, addressId } = useApp();
  const [sheet, setSheet] = useState<"edit" | "logout" | null>(null);
  const name = user?.name ?? "";

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <h1 className="text-2xl font-bold">Profile</h1>
      <section className="card flex items-center gap-4 p-4">
        <span className="grid size-14 shrink-0 place-items-center rounded-full bg-brand-soft text-xl font-bold text-brand">{name.charAt(0)}</span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-bold">{name}</p>
          <p className="text-sm text-muted">{user?.mobile}</p>
        </div>
        <button type="button" className="text-sm font-semibold text-brand" onClick={() => setSheet("edit")}>Edit</button>
      </section>

      <section className="card p-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold">Saved addresses</h2>
          <Link href="/location" className="text-sm font-semibold text-brand">Manage</Link>
        </div>
        <ul className="divide-y divide-line">
          {addresses.map((a) => (
            <li key={a.id} className="flex items-center gap-3 py-3">
              <MapPin className="size-5 shrink-0 text-muted" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">{a.label}{a.id === addressId && <span className="ml-2 text-xs text-emerald-700">Current</span>}</p>
                <p className="text-sm text-muted">{a.line}</p>
              </div>
              {a.id !== addressId && (
                <button type="button" aria-label={`Remove ${a.label}`} onClick={() => actions.removeAddress(a.id)} className="grid size-10 place-items-center text-muted">
                  <Trash2 className="size-4" />
                </button>
              )}
            </li>
          ))}
        </ul>
      </section>

      <nav className="card divide-y divide-line px-4">
        {LINKS.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className="flex items-center gap-3 py-4 text-sm font-semibold">
            <Icon className="size-5 text-muted" /> <span className="flex-1">{label}</span> <ChevronRight className="size-4 text-muted" />
          </Link>
        ))}
      </nav>
      <button type="button" className="btn-secondary w-full text-red-600!" onClick={() => setSheet("logout")}>
        <LogOut className="size-4" /> Logout
      </button>

      <Sheet open={sheet === "edit"} onClose={() => setSheet(null)} title="Edit name">
        <form onSubmit={(e) => { e.preventDefault(); const v = String(new FormData(e.currentTarget).get("name")).trim(); if (v) actions.rename(v); setSheet(null); }}>
          <input name="name" aria-label="Name" defaultValue={name} required maxLength={40} className="field" />
          <button type="submit" className="btn-primary mt-3 w-full">Save</button>
        </form>
      </Sheet>
      <Sheet open={sheet === "logout"} onClose={() => setSheet(null)} title="Log out?">
        <p className="mb-5 text-sm text-muted">Your bookings and saved addresses on this device will be cleared.</p>
        <div className="grid grid-cols-2 gap-2">
          <button type="button" className="btn-secondary" onClick={() => setSheet(null)}>Stay</button>
          <button type="button" className="btn-primary" onClick={() => { actions.signOut(); router.replace("/login"); }}>Logout</button>
        </div>
      </Sheet>
    </div>
  );
}
