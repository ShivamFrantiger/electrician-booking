"use client";

import { ArrowLeft, BadgeCheck, Search, Star } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function useGoBack(fallback = "/") {
  const router = useRouter();
  return () => (window.history.length > 1 ? router.back() : router.replace(fallback));
}

export function PageHeader({ title, fallback }: { title: string; fallback?: string }) {
  const back = useGoBack(fallback);
  return (
    <div className="mb-4 flex items-center gap-3">
      <button type="button" onClick={back} aria-label="Go back" className="grid size-10 shrink-0 place-items-center rounded-full border border-line">
        <ArrowLeft className="size-5" />
      </button>
      <h1 className="text-lg font-bold lg:text-2xl">{title}</h1>
    </div>
  );
}

export function Rating({ value, count }: { value: number; count?: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm font-semibold text-ink">
      <Star className="size-3.5 fill-ink" />
      {value.toFixed(1)}
      {count !== undefined && <span className="font-normal text-muted">({count} reviews)</span>}
    </span>
  );
}

export const Verified = () => (
  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
    <BadgeCheck className="size-3.5" /> Verified
  </span>
);

export function SearchBar({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <label className="relative block">
      <span className="sr-only">{placeholder}</span>
      <Search className="absolute top-1/2 left-3 size-4.5 -translate-y-1/2 text-muted" />
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="field min-h-12 pl-10" />
    </label>
  );
}

export function EmptyState({ title, text, href, action, onClick }: { title: string; text: string; href?: string; action: string; onClick?: () => void }) {
  return (
    <div className="mx-auto flex max-w-sm flex-col items-center px-4 py-16 text-center">
      <span className="mb-4 grid size-16 place-items-center rounded-full bg-brand-soft text-brand">
        <Search className="size-7" />
      </span>
      <h2 className="font-bold">{title}</h2>
      <p className="mt-1 mb-5 text-sm text-muted">{text}</p>
      {href ? (
        <Link href={href} className="btn-primary">{action}</Link>
      ) : (
        <button type="button" onClick={onClick} className="btn-primary">{action}</button>
      )}
    </div>
  );
}

/** Fixed to the bottom on small screens, inline on desktop. */
export function StickyBar({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="h-20 lg:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:static lg:mt-6 lg:border-0 lg:p-0">
        <div className="mx-auto flex max-w-2xl items-center gap-3 *:flex-1 lg:max-w-none">{children}</div>
      </div>
    </>
  );
}
