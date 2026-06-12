import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { BookingBar } from "@/components/site/BookingBar";
import { SectionHeading } from "@/components/site/SectionHeading";
import roomPresidential from "@/assets/room-presidential.jpg";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import roomHeritage from "@/assets/room-heritage.jpg";
import heroImg from "@/assets/hero-hotel.jpg";
import { Bed, Maximize, Users, Wifi, Coffee, Bath } from "lucide-react";

export const Route = createFileRoute("/rooms")({
  head: () => ({
    meta: [
      { title: "Rooms & Suites — Maison Royale" },
      { name: "description", content: "Discover Maison Royale's collection of deluxe rooms, heritage suites and presidential residences." },
      { property: "og:title", content: "Rooms & Suites — Maison Royale" },
      { property: "og:description", content: "Deluxe rooms, heritage suites and presidential residences." },
    ],
  }),
  component: RoomsPage,
});

const rooms = [
  {
    img: roomDeluxe, name: "Deluxe Room", price: 18500, size: "45 m²", guests: "2 Adults",
    desc: "An elegant retreat with skyline views, hand-finished marble bathroom and bespoke amenities.",
    features: ["King bed", "City view", "Marble bathroom", "Espresso bar", "Smart climate"],
  },
  {
    img: roomHeritage, name: "Heritage Suite", price: 32000, size: "78 m²", guests: "2 Adults + 1 Child",
    desc: "A tribute to royal craftsmanship — carved teak walls, silk drapery and antique furnishings.",
    features: ["Living room", "Heritage decor", "Private balcony", "Butler on call", "Welcome amenity"],
  },
  {
    img: roomPresidential, name: "Presidential Suite", price: 75000, size: "180 m²", guests: "4 Adults",
    desc: "Our most prestigious residence with private terrace, dining room and dedicated butler service.",
    features: ["Private terrace", "Dining for 8", "Personal butler", "Spa room", "Chauffeur"],
  },
];

function RoomsPage() {
  return (
    <>
      <PageHero title="Rooms & Suites" subtitle="142 accommodations, each a quiet stage for the senses." image={heroImg} />

      <section className="-mt-16 px-6 relative z-20">
        <div className="mx-auto max-w-6xl">
          <BookingBar />
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl space-y-24">
          {rooms.map((r, i) => (
            <article key={r.name} className={`grid gap-12 lg:grid-cols-2 lg:items-center ${i % 2 ? "lg:[&>div:first-child]:order-2" : ""}`}>
              <div className="overflow-hidden">
                <img src={r.img} alt={r.name} loading="lazy" width={1280} height={896}
                  className="w-full h-[480px] object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div>
                <p className="luxury-divider">Suite 0{i + 1}</p>
                <h2 className="mt-4 font-display text-4xl md:text-5xl">{r.name}</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">{r.desc}</p>
                <div className="mt-6 flex flex-wrap gap-6 text-sm text-muted-foreground">
                  <span className="flex items-center gap-2"><Maximize size={16} className="text-gold" />{r.size}</span>
                  <span className="flex items-center gap-2"><Users size={16} className="text-gold" />{r.guests}</span>
                  <span className="flex items-center gap-2"><Bed size={16} className="text-gold" />King size</span>
                </div>
                <ul className="mt-6 grid grid-cols-2 gap-2 text-sm">
                  {r.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-muted-foreground"><span className="h-1 w-1 rounded-full bg-gold" />{f}</li>
                  ))}
                </ul>
                <div className="mt-8 flex items-end justify-between border-t border-gold/15 pt-6">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground">From</p>
                    <p className="font-display text-4xl text-gold">₹ {r.price.toLocaleString("en-IN")}<span className="text-sm text-muted-foreground ml-1">/ night</span></p>
                  </div>
                  <button className="bg-gradient-gold px-8 py-3 text-xs uppercase tracking-[0.3em] text-ink">Book Room</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-24 px-6 bg-[oklch(0.14_0.01_60)]">
        <SectionHeading eyebrow="In every room" title="The Maison standard" />
        <div className="mx-auto mt-12 max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            [Wifi, "High-speed Wi-Fi"], [Bath, "Marble bathroom"], [Coffee, "Nespresso bar"], [Bed, "Egyptian linens"],
          ].map(([Ic, t]) => {
            const Icon = Ic as React.ComponentType<{ className?: string; size?: number }>;
            return (
              <div key={t as string} className="text-center">
                <Icon className="text-gold mx-auto" size={28} />
                <p className="mt-3 text-sm tracking-widest uppercase">{t as string}</p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}