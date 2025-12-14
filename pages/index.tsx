import { useState } from "react";
import Image from "next/image";
import Pill from "@/components/ui/Pill";
import { PROPERTYLISTINGSAMPLE, HERO_IMAGE, FILTER_LABELS } from "@/constants";

export default function Home() {
  const [active, setActive] = useState<string | null>(null);
  const formatPrice = (value: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <section className="relative overflow-hidden rounded-3xl">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/50 via-black/40 to-black/60" />
        <div className="relative z-10 flex h-[420px] items-center justify-center text-center">
          <div className="max-w-3xl px-6 text-white">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Find your favorite place here!</h1>
            <p className="mt-4 text-lg opacity-90">The best prices for over 2 million properties worldwide.</p>
            <div className="mt-6 flex justify-center gap-3">
              <button className="rounded-full bg-white/90 px-5 py-2 text-sm font-medium text-black hover:bg-white">Explore</button>
              <button className="rounded-full border border-white/60 px-5 py-2 text-sm font-medium text-white hover:bg-white/10">Learn more</button>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-4 text-lg font-semibold">Popular filters</div>
        <div className="flex flex-wrap gap-3">
          {FILTER_LABELS.map((label) => (
            <Pill
              key={label}
              label={label}
              selected={active === label}
              onClick={() => setActive(active === label ? null : label)}
            />
          ))}
        </div>
      </section>

      <section className="mt-12">
        <div className="mb-4 text-lg font-semibold">Featured listings</div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {PROPERTYLISTINGSAMPLE.map((p) => (
            <div
              key={`${p.name}-${p.address.city}`}
              className="overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-black"
            >
              <div className="relative h-56 w-full">
                {p.discount && (
                  <div className="absolute right-3 top-3 z-10 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white">-{p.discount}%</div>
                )}
                <Image src={p.image} alt={p.name} fill className="object-cover" unoptimized />
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold">{p.name}</div>
                    <div className="mt-1 text-sm text-foreground/70">{p.address.city}, {p.address.country}</div>
                  </div>
                  <div className="mt-1 text-sm">★ {p.rating.toFixed(2)}</div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.category.slice(0, 3).map((c) => (
                    <span key={c} className="rounded-full border px-2 py-0.5 text-xs text-foreground/80 dark:border-white/20">{c}</span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="text-base font-semibold">{formatPrice(p.price)}</div>
                  <div className="text-xs text-foreground/70">{p.offers.bed} bed • {p.offers.shower} bath • {p.offers.occupants} guests</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
