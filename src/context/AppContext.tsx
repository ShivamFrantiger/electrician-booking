"use client";

import { useSyncExternalStore } from "react";
import { seedBookings } from "@/data/bookings";
import { suggestions } from "@/data/locations";
import type { Address, AppState, Booking, Draft } from "@/types";

const KEY = "voltly:v2";

const initial = (): AppState => ({
  user: null,
  pendingMobile: "",
  addresses: [suggestions[0]],
  addressId: suggestions[0].id,
  draft: {},
  bookings: [],
});

let state: AppState | null = null;
const listeners = new Set<() => void>();

function read(): AppState {
  if (state) return state;
  try {
    state = { ...initial(), ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
  } catch {
    state = initial();
  }
  return state!;
}

function write(next: AppState) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage unavailable: keep working in memory.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    state = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const update = (patch: (s: AppState) => Partial<AppState>) => {
  const s = read();
  write({ ...s, ...patch(s) });
};

export const actions = {
  requestOtp: (mobile: string) => update(() => ({ pendingMobile: mobile })),
  signIn: () =>
    update((s) => ({
      user: { mobile: s.pendingMobile, name: "Guest User" },
      bookings: s.bookings.length ? s.bookings : seedBookings(),
    })),
  signOut: () => write(initial()),
  rename: (name: string) => update((s) => ({ user: s.user && { ...s.user, name } })),
  selectAddress: (address: Address) =>
    update((s) => ({
      addressId: address.id,
      addresses: s.addresses.some((a) => a.id === address.id) ? s.addresses : [...s.addresses, address],
    })),
  removeAddress: (id: string) =>
    update((s) => ({ addresses: s.addresses.filter((a) => a.id !== id || a.id === s.addressId) })),
  setDraft: (patch: Draft) => update((s) => ({ draft: { ...s.draft, ...patch } })),
  addBooking: (booking: Booking) => update((s) => ({ bookings: [booking, ...s.bookings] })),
  cancelBooking: (id: string) =>
    update((s) => ({ bookings: s.bookings.map((b) => (b.id === id ? { ...b, cancelled: true } : b)) })),
};

/** Null while prerendering and hydrating. */
export const useStore = () => useSyncExternalStore(subscribe, read, () => null);

/** For components rendered inside AppShell, which waits for stored state. */
export function useApp() {
  const s = useStore();
  if (!s) throw new Error("useApp must be rendered inside AppShell");
  const address = s.addresses.find((a) => a.id === s.addressId) ?? suggestions[0];
  return { ...s, address };
}
