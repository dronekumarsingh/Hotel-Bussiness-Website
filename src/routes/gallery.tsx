import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { useState } from "react";
import heroImg from "@/assets/hero-hotel.jpg";
import lobbyImg from "@/assets/lobby.jpg";
import poolImg from "@/assets/pool.jpg";
import spaImg from "@/assets/spa.jpg";
import restaurantImg from "@/assets/restaurant.jpg";
import banquetImg from "@/assets/banquet.jpg";
import corporateImg from "@/assets/corporate.jpg";
import roomPresidential from "@/assets/room-presidential.jpg";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import roomHeritage from "@/assets/room-heritage.jpg";
import food1 from "@/assets/food-1.jpg";
import food2 from "@/assets/food-2.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Maison Royale" },
      { name: "description", content: "Browse photographs of Maison Royale's suites, dining, wedding venues and amenities." },
      { property: "og:title", content: "Gallery — Maison Royale" },
      { property: "og:description", content: "A visual tour of our luxury heritage hotel." },
    ],
  }),
  component: GalleryPage,
});

type Cat = "All" | "Rooms" | "Dining" | "Events" | "Amenities";
const items: { src: string; cat: Exclude<Cat, "All"> }[] = [
  { src: roomPresidential, cat: "Rooms" },
  { src: roomDeluxe, cat: "Rooms" },
  { src: roomHeritage, cat: "Rooms" },
  { src: restaurantImg, cat: "Dining" },
  { src: food1, cat: "Dining" },
  { src: food2, cat: "Dining" },
  { src: banquetImg, cat: "Events" },
  { src: corporateImg, cat: "Events" },
  { src: lobbyImg, cat: "Amenities" },
  { src: poolImg, cat: "Amenities" },
  { src: spaImg, cat: "Amenities" },
  { src: heroImg, cat: "Amenities" },
];

function GalleryPage() {
  const [cat, setCat] = useState<Cat>("All");
  const filtered = cat === "All" ? items : items.filter((i) => i.cat === cat);
  return (
    <>
      <PageHero title="Gallery" subtitle="Step into the visual world of Maison Royale." image={lobbyImg} />
      <section className="py-16 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap justify-center gap-3">
            {(["All","Rooms","Dining","Events","Amenities"] as Cat[]).map((c) => (
              <button key={c} onClick={() => setCat(c)}
                className={`px-5 py-2 text-xs uppercase tracking-[0.25em] border transition-all ${cat===c?"bg-gold text-ink border-gold":"border-gold/30 text-muted-foreground hover:text-gold hover:border-gold"}`}>
                {c}
              </button>
            ))}
          </div>

          <div className="mt-12 columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]">
            {filtered.map((it, i) => (
              <div key={i} className="mb-4 break-inside-avoid overflow-hidden group">
                <img src={it.src} alt="" loading="lazy"
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/3]"}`} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}