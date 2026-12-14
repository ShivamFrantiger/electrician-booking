"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { CITY } from "@/data/locations";

export default function SearchingPage() {
  const router = useRouter();
  const { address } = useApp();

  useEffect(() => {
    const t = setTimeout(() => router.replace("/electricians"), 2600);
    return () => clearTimeout(t);
  }, [router]);

  return (
    <div role="status" className="flex min-h-[70dvh] flex-col items-center justify-center text-center">
      <div className="relative mb-10 grid size-48 place-items-center">
        {[0, 1, 2].map((i) => (
          <motion.span key={i} className="absolute inset-0 rounded-full border-2 border-brand" initial={{ scale: 0.3, opacity: 0 }} animate={{ scale: [0.3, 1], opacity: [0.8, 0] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.65 }} />
        ))}
        <span className="grid size-16 place-items-center rounded-full bg-brand text-white">
          <MapPin className="size-8" />
        </span>
      </div>
      <h1 className="text-xl font-bold">Finding electricians near you...</h1>
      <p className="mt-2 text-sm text-muted">Checking availability around your location.</p>
      <p className="mt-1 text-sm font-semibold">{address.area}, {CITY}</p>
    </div>
  );
}
