"use client";

import { useSyncExternalStore } from "react";
import type { Registration } from "@/types/partner";

// Kept apart from the customer store so that signing out there does not erase it.
const KEY = "voltly:partner";

const initial = (): Registration => ({
  step: 0,
  mobile: "",
  verified: false,
  personal: { name: "", email: "", dob: "", address: "", locality: "", pin: "" },
  work: { experience: "", rate: "", skills: [], areas: [], bio: "" },
  docs: { idType: "Aadhaar", idLast4: "", photo: "", idProof: "", licence: "" },
  slots: {},
  bank: { holder: "", last4: "", ifsc: "" },
  terms: false,
});

let state: Registration | null = null;
const listeners = new Set<() => void>();

function read(): Registration {
  if (state) return state;
  try {
    state = { ...initial(), ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
  } catch {
    state = initial();
  }
  return state!;
}

function write(next: Registration) {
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

type Section = "personal" | "work" | "docs" | "bank";

export const partnerActions = {
  set: (patch: Partial<Registration>) => write({ ...read(), ...patch }),
  edit: <K extends Section>(key: K, patch: Partial<Registration[K]>) => {
    const s = read();
    write({ ...s, [key]: { ...s[key], ...patch } });
  },
  reset: () => write(initial()),
};

/** Null while prerendering and hydrating. */
export const usePartner = () => useSyncExternalStore(subscribe, read, () => null);
