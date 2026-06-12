import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Star, Wifi, UtensilsCrossed, Waves, Dumbbell, Sparkles, Car, Quote } from "lucide-react";
import heroImg from "@/assets/hero-hotel.jpg";
import roomPresidential from "@/assets/room-presidential.jpg";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import roomHeritage from "@/assets/room-heritage.jpg";
import poolImg from "@/assets/pool.jpg";
import spaImg from "@/assets/spa.jpg";
import lobbyImg from "@/assets/lobby.jpg";
import restaurantImg from "@/assets/restaurant.jpg";
import banquetImg from "@/assets/banquet.jpg";
import { BookingBar } from "@/components/site/BookingBar";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maison Royale — Luxury Heritage Hotel & Resort" },
      { name: "description", content: "Experience timeless Indian luxury at Maison Royale. Opulent suites, world-class dining, grand wedding venues and bespoke hospitality." },
      { property: "og:title", content: "Maison Royale — Luxury Heritage Hotel" },
      { property: "og:description", content: "Opulent suites, fine dining, grand wedding venues." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative h-screen min-h-[700px] w-full overflow-hidden">
        <img src={heroImg} alt="Maison Royale hotel exterior at twilight" className="absolute inset-0 h-full w-full object-cover scale-105"
          width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center fade-up">
          <p className="luxury-divider">Est. 1923 · Dhanbad, India</p>
          <h1 className="mt-6 font-display text-6xl md:text-8xl lg:text-9xl leading-[0.95] text-gradient-gold">
            Maison Royale
          </h1>
          <p className="mt-6 max-w-2xl text-base md:text-lg text-foreground/85">
            A century of heritage hospitality, redefined. Where palatial grandeur
            meets the quiet refinement of modern luxury.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link to="/rooms" className="bg-gradient-gold px-8 py-3 text-xs uppercase tracking-[0.3em] text-ink hover:opacity-90 transition-opacity">
              Book Your Stay
            </Link>
            <Link to="/gallery" className="border border-gold/60 px-8 py-3 text-xs uppercase tracking-[0.3em] text-gold hover:bg-gold hover:text-ink transition-all">
              Explore Gallery
            </Link>
          </div>
        </div>
        {/* booking bar */}
        <div className="absolute inset-x-0 -bottom-16 z-20 mx-auto max-w-6xl px-6">
          <BookingBar />
        </div>
      </section>

      {/* INTRO */}
      <section className="pt-40 pb-24 px-6">
        <div className="mx-auto max-w-7xl grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="luxury-divider">Welcome</p>
            <h2 className="mt-5 font-display text-4xl md:text-6xl">An estate of timeless elegance.</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Nestled across thirty acres of manicured gardens, Maison Royale is
              a sanctuary where the soul of India's royal past meets a discreetly
              contemporary sensibility. Every corridor, every chandelier, every
              hand-painted fresco tells a story written across a century.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Our 142 suites, four fine-dining restaurants, royal spa and grand
              ballrooms are tended to by a quietly attentive team — the keepers
              of a living tradition.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6 border-t border-gold/20 pt-8">
              {[
                ["142", "Suites & Rooms"],
                ["04", "Fine Dining"],
                ["100+", "Years of Legacy"],
              ].map(([n, l]) => (
                <div key={l}>
                  <p className="font-display text-4xl text-gold">{n}</p>
                  <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{l}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img src={lobbyImg} alt="Grand lobby with crystal chandelier" loading="lazy" width={1280} height={896}
              className="w-full h-[560px] object-cover" />
            <div className="absolute -bottom-6 -left-6 hidden md:block glass p-6 max-w-xs">
              <Quote className="text-gold" size={20} />
              <p className="mt-2 font-display text-lg italic">"The most magnificent hotel in eastern India."</p>
              <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">— Condé Nast Traveler</p>
            </div>
          </div>
        </div>
      </section>

      {/* ROOMS */}
      <section className="py-24 px-6 bg-[oklch(0.14_0.01_60)]">
        <SectionHeading eyebrow="Stay" title="Suites of distinction" subtitle="Three signature accommodations, each a study in restrained opulence." />
        <div className="mx-auto mt-16 grid max-w-7xl gap-8 md:grid-cols-3">
          {[
            { img: roomDeluxe, name: "Deluxe Room", price: "₹ 18,500", desc: "City-view sanctuary with marble bath and curated amenities." },
            { img: roomHeritage, name: "Heritage Suite", price: "₹ 32,000", desc: "Carved teak interiors echoing the grace of a royal era." },
            { img: roomPresidential, name: "Presidential Suite", price: "₹ 75,000", desc: "Our crowning residence — private terrace and butler service." },
          ].map((r) => (
            <article key={r.name} className="group hover-lift overflow-hidden border border-gold/15 bg-card">
              <div className="relative h-72 overflow-hidden">
                <img src={r.img} alt={r.name} loading="lazy" width={1280} height={896}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl">{r.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{r.desc}</p>
                <div className="mt-5 flex items-center justify-between border-t border-gold/15 pt-4">
                  <p className="text-gold"><span className="font-display text-2xl">{r.price}</span><span className="text-xs ml-1 text-muted-foreground">/ night</span></p>
                  <Link to="/rooms" className="text-xs uppercase tracking-[0.25em] text-gold hover:underline">Reserve →</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* AMENITIES */}
      <section className="py-24 px-6">
        <SectionHeading eyebrow="Amenities" title="Indulgence, considered." />
        <div className="mx-auto mt-16 grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { Icon: Waves, t: "Infinity Pool", d: "Heated rooftop pool with skyline vistas." },
            { Icon: Sparkles, t: "Royal Spa", d: "Ayurvedic rituals & couples' suites." },
            { Icon: UtensilsCrossed, t: "Four Restaurants", d: "From classical Awadhi to modern European." },
            { Icon: Dumbbell, t: "24/7 Wellness", d: "Technogym fitness studio & yoga pavilion." },
            { Icon: Car, t: "Chauffeur", d: "Rolls-Royce airport transfers on request." },
            { Icon: Wifi, t: "Connectivity", d: "Complimentary high-speed Wi-Fi throughout." },
            { Icon: Star, t: "Concierge", d: "24-hour butler & bespoke itinerary planning." },
            { Icon: Sparkles, t: "Heritage Tours", d: "Curated palace & cultural excursions." },
          ].map(({ Icon, t, d }) => (
            <div key={t} className="group border border-gold/15 p-6 hover:border-gold/60 transition-colors">
              <Icon className="text-gold" size={28} />
              <h3 className="mt-4 font-display text-xl">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DINING + BANQUET preview */}
      <section className="py-24 px-6 bg-[oklch(0.14_0.01_60)]">
        <div className="mx-auto max-w-7xl grid gap-10 md:grid-cols-2">
          {[
            { img: restaurantImg, eyebrow: "Dine", title: "A culinary odyssey", desc: "Four signature restaurants curated by Michelin-trained chefs.", link: "/restaurant", cta: "Explore Dining" },
            { img: banquetImg, eyebrow: "Celebrate", title: "Royal weddings & soirées", desc: "Grand ballrooms and garden venues for the most cherished occasions.", link: "/events", cta: "Plan an Event" },
          ].map((b) => (
            <Link to={b.link} key={b.title} className="group relative h-[460px] overflow-hidden block">
              <img src={b.img} alt={b.title} loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <p className="luxury-divider">{b.eyebrow}</p>
                <h3 className="mt-4 font-display text-4xl">{b.title}</h3>
                <p className="mt-2 text-muted-foreground max-w-md">{b.desc}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold">{b.cta} →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-6">
        <SectionHeading eyebrow="Praise" title="Words from our guests" />
        <div className="mx-auto mt-16 grid max-w-7xl gap-6 md:grid-cols-3">
          {[
            { q: "An experience reminiscent of staying at a private palace. Service was anticipatory and impeccable.", a: "Aarav Mehta", c: "Mumbai" },
            { q: "From the Rolls-Royce airport pickup to the hand-drawn bath — every detail spoke of true luxury.", a: "Sophie Laurent", c: "Paris" },
            { q: "Our wedding at Maison Royale was a dream. Generations of our family still speak of it.", a: "Priya & Rohan", c: "Kolkata" },
          ].map((t) => (
            <figure key={t.a} className="glass p-8">
              <div className="flex gap-1 text-gold">{Array.from({length:5}).map((_,i)=><Star key={i} size={14} fill="currentColor" />)}</div>
              <blockquote className="mt-5 font-display text-xl leading-snug">"{t.q}"</blockquote>
              <figcaption className="mt-6 text-sm">
                <p className="text-gold">{t.a}</p>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{t.c}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="py-24 px-6 bg-[oklch(0.14_0.01_60)]">
        <SectionHeading eyebrow="Gallery" title="A glimpse within" />
        <div className="mx-auto mt-12 grid max-w-7xl grid-cols-2 md:grid-cols-4 gap-3">
          {[lobbyImg, roomPresidential, poolImg, spaImg, banquetImg, restaurantImg, roomHeritage, roomDeluxe].map((img, i) => (
            <div key={i} className={`overflow-hidden ${i % 5 === 0 ? "row-span-2" : ""}`}>
              <img src={img} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-110 aspect-[4/3]" />
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/gallery" className="inline-block border border-gold px-8 py-3 text-xs uppercase tracking-[0.3em] text-gold hover:bg-gold hover:text-ink transition-all">
            View Full Gallery
          </Link>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <p className="luxury-divider">Reservations</p>
          <h2 className="mt-5 font-display text-4xl md:text-6xl">Begin your Maison Royale story.</h2>
          <p className="mt-5 text-muted-foreground">Speak with our reservations team — available around the clock.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="tel:+919876543210" className="bg-gradient-gold px-8 py-3 text-xs uppercase tracking-[0.3em] text-ink">Call +91 98765 43210</a>
            <Link to="/contact" className="border border-gold px-8 py-3 text-xs uppercase tracking-[0.3em] text-gold hover:bg-gold hover:text-ink transition-all">Send Enquiry</Link>
          </div>
        </div>
      </section>
    </>
  );
}
