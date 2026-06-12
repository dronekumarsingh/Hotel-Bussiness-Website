import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import heroImg from "@/assets/hero-hotel.jpg";
import lobbyImg from "@/assets/lobby.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Maison Royale" },
      { name: "description", content: "The story, mission and stewards of Maison Royale — a century of heritage hospitality." },
      { property: "og:title", content: "About — Maison Royale" },
      { property: "og:description", content: "A century of heritage hospitality." },
    ],
  }),
  component: AboutPage,
});

const team = [
  { name: "Vikram Singh", role: "Managing Director", initials: "VS" },
  { name: "Anjali Kapoor", role: "Director of Hospitality", initials: "AK" },
  { name: "Chef Marco Rinaldi", role: "Executive Chef", initials: "MR" },
  { name: "Aditya Mehra", role: "Head of Events", initials: "AM" },
];

function AboutPage() {
  return (
    <>
      <PageHero title="Our Story" subtitle="A century of stewardship, hospitality and quiet grace." image={heroImg} />

      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl grid gap-16 lg:grid-cols-2 lg:items-center">
          <img src={lobbyImg} alt="" loading="lazy" className="w-full h-[560px] object-cover" />
          <div>
            <p className="luxury-divider">Since 1923</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">A house of living history.</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Founded in 1923 as the private residence of the Singh-Mahajan
              family, Maison Royale was opened to discerning travellers in 1956
              and has since been the preferred address of royalty, statesmen
              and artists alike.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Today, under the same family's careful stewardship, we continue a
              tradition that places the guest — and their story — at the
              centre of everything.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-[oklch(0.14_0.01_60)]">
        <div className="mx-auto max-w-6xl grid gap-10 md:grid-cols-2">
          {[
            { t: "Our Mission", d: "To create moments of unhurried beauty and quiet luxury that linger long after our guests have departed." },
            { t: "Our Vision", d: "To be the most thoughtful expression of Indian hospitality — a home for the world's most discerning travellers." },
          ].map((b) => (
            <div key={b.t} className="border border-gold/15 p-10">
              <h3 className="font-display text-3xl text-gold">{b.t}</h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">{b.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 px-6">
        <SectionHeading eyebrow="Stewards" title="Our leadership" />
        <div className="mx-auto mt-16 grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <div key={m.name} className="text-center">
              <div className="mx-auto grid h-32 w-32 place-items-center rounded-full bg-gradient-gold text-ink font-display text-3xl">
                {m.initials}
              </div>
              <h3 className="mt-5 font-display text-xl">{m.name}</h3>
              <p className="text-xs uppercase tracking-[0.25em] text-gold mt-1">{m.role}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}