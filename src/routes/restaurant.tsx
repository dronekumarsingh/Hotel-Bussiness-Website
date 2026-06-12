import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import restaurantImg from "@/assets/restaurant.jpg";
import food1 from "@/assets/food-1.jpg";
import food2 from "@/assets/food-2.jpg";
import lobbyImg from "@/assets/lobby.jpg";

export const Route = createFileRoute("/restaurant")({
  head: () => ({
    meta: [
      { title: "Fine Dining — Maison Royale" },
      { name: "description", content: "Four signature restaurants at Maison Royale serving classical Awadhi, modern European, pan-Asian and traditional Indian cuisine." },
      { property: "og:title", content: "Fine Dining — Maison Royale" },
      { property: "og:description", content: "Four signature restaurants by Michelin-trained chefs." },
    ],
  }),
  component: RestaurantPage,
});

const venues = [
  { name: "The Royal Court", cuisine: "Classical Awadhi", desc: "Slow-cooked dum biryani and kebabs of legend." },
  { name: "Maison Atelier", cuisine: "Modern European", desc: "A seven-course tasting journey from our chef's table." },
  { name: "Sakura", cuisine: "Pan-Asian", desc: "Omakase sushi and robatayaki by candlelight." },
  { name: "Verandah Tea Room", cuisine: "Afternoon Tea", desc: "Heritage silverware and a daily pâtisserie selection." },
];

const menu = [
  { course: "Amuse-bouche", dish: "Saffron espuma · 24k gold", price: "—" },
  { course: "Starter", dish: "Galouti Kebab, sheermal", price: "₹ 1,250" },
  { course: "Soup", dish: "Burnt onion bisque, truffle", price: "₹ 980" },
  { course: "Mains", dish: "Dum Biryani, ulte tawe ka paratha", price: "₹ 1,850" },
  { course: "Mains", dish: "Pan-seared sea bass, pickled lime", price: "₹ 2,400" },
  { course: "Dessert", dish: "Rose & cardamom soufflé", price: "₹ 850" },
];

function RestaurantPage() {
  return (
    <>
      <PageHero title="A Culinary Odyssey" subtitle="Four restaurants, one philosophy: cuisine as an art form." image={restaurantImg} />

      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl grid gap-16 lg:grid-cols-2 lg:items-center">
          <img src={restaurantImg} alt="The Royal Court dining room" loading="lazy" className="w-full h-[520px] object-cover" />
          <div>
            <p className="luxury-divider">Signature</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">Where every plate tells a story.</h2>
            <p className="mt-6 text-muted-foreground">
              Helmed by a team of Michelin-trained chefs, our kitchens honour the
              great culinary traditions of the subcontinent while embracing the
              precision of modern technique.
            </p>
            <p className="mt-4 text-muted-foreground">
              Source-driven, season-led, and quietly extraordinary.
            </p>
          </div>
        </div>
      </section>

      {/* Venues */}
      <section className="py-24 px-6 bg-[oklch(0.14_0.01_60)]">
        <SectionHeading eyebrow="Restaurants" title="Four distinct sanctuaries" />
        <div className="mx-auto mt-16 grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-4">
          {venues.map((v) => (
            <div key={v.name} className="border border-gold/15 p-6 hover:border-gold/60 hover-lift bg-card">
              <p className="text-xs uppercase tracking-[0.25em] text-gold">{v.cuisine}</p>
              <h3 className="mt-3 font-display text-2xl">{v.name}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Food gallery */}
      <section className="py-24 px-6">
        <SectionHeading eyebrow="Gallery" title="A feast for the eyes" />
        <div className="mx-auto mt-12 max-w-7xl grid grid-cols-2 md:grid-cols-4 gap-3">
          {[food1, food2, restaurantImg, lobbyImg, food2, food1, restaurantImg, lobbyImg].map((img, i) => (
            <img key={i} src={img} alt="" loading="lazy" className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-500" />
          ))}
        </div>
      </section>

      {/* Menu showcase */}
      <section className="py-24 px-6 bg-[oklch(0.14_0.01_60)]">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="Tasting menu" title="Chef's seven-course journey" />
          <ul className="mt-12 divide-y divide-gold/15">
            {menu.map((m, i) => (
              <li key={i} className="grid grid-cols-[110px_1fr_auto] items-baseline gap-6 py-5">
                <span className="text-xs uppercase tracking-widest text-gold">{m.course}</span>
                <span className="font-display text-xl">{m.dish}</span>
                <span className="text-gold">{m.price}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-xs uppercase tracking-widest text-muted-foreground">Wine pairing available · ₹ 3,500</p>
        </div>
      </section>

      <section className="py-24 px-6 text-center">
        <h3 className="font-display text-3xl md:text-5xl">Reserve a table</h3>
        <p className="mt-4 text-muted-foreground">For private dining, please contact our maître d'.</p>
        <a href="tel:+919876543210" className="mt-8 inline-block bg-gradient-gold px-8 py-3 text-xs uppercase tracking-[0.3em] text-ink">Call to Reserve</a>
      </section>
    </>
  );
}