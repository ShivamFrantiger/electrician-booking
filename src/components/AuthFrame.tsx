import Image from "next/image";
import { Logo } from "./Logo";

export function AuthFrame({ children }: { children: React.ReactNode }) {
  return (
    <main className="page-in grid min-h-dvh content-start lg:grid-cols-2 lg:content-stretch">
      <div className="relative h-60 sm:h-80 lg:h-auto">
        <Image src="/images/hero.jpg" alt="Electrician at work" fill preload sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="flex justify-center px-6 py-8 lg:items-center">
        <div className="w-full max-w-sm">
          <Logo className="mb-8" />
          {children}
        </div>
      </div>
    </main>
  );
}
