import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Voltly Partner · Register as an electrician",
  description: "Demo registration portal for electricians.",
};

export default function PartnerLayout({ children }: LayoutProps<"/partner">) {
  return (
    <>
      <header className="border-b border-line">
        <div className="mx-auto flex h-16 max-w-2xl items-center justify-between px-4">
          <Link href="/partner" className="flex items-center gap-2">
            <Logo />
            <span className="rounded-full bg-brand-soft px-2 py-0.5 text-xs font-semibold text-brand">Partner</span>
          </Link>
          <Link href="/login" className="text-sm font-semibold text-muted">Book an electrician</Link>
        </div>
      </header>
      <main className="page-in mx-auto w-full max-w-2xl px-4 py-6">{children}</main>
    </>
  );
}
