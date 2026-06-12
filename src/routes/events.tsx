import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import banquetImg from "@/assets/banquet.jpg";
import corporateImg from "@/assets/corporate.jpg";
import lobbyImg from "@/assets/lobby.jpg";
import { useState } from "react";
import { Check } from "lucide-react";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Weddings & Events — Maison Royale" },
      { name: "description", content: "Grand ballrooms, garden venues and conference suites for weddings, corporate events and celebrations at Maison Royale." },
      { property: "og:title", content: "Weddings & Events — Maison Royale" },
      { property: "og:description", content: "Grand ballrooms and garden venues for unforgettable occasions." },
    ],
  }),
  component: EventsPage,
});

function EventsPage() {
  return (
    <>
      <PageHero title="Weddings & Events" subtitle="Celebrations of a lifetime, set against a backdrop of history." image={banquetImg} />

      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-2 lg:items-center">
          <img src={banquetImg} alt="Royal wedding ballroom" loading="lazy" className="w-full h-[520px] object-cover" />
          <div>
            <p className="luxury-divider">Weddings</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">A wedding worthy of legend.</h2>
            <p className="mt-6 text-muted-foreground">
              From the intimacy of a temple ceremony to the grandeur of a thousand-guest baraat,
              our wedding atelier orchestrates every detail with quiet precision.
            </p>
            <ul className="mt-6 space-y-3">
              {["Grand Ballroom — capacity 1,200","Mughal Garden — open-air mandap","Royal Court — intimate ceremonies","In-house décor & florist atelier","Bespoke menu curation"].map(x => (
                <li key={x} className="flex gap-3 text-sm text-muted-foreground"><Check size={16} className="text-gold mt-0.5" />{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-[oklch(0.14_0.01_60)]">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="lg:order-2">
            <img src={corporateImg} alt="Corporate event venue" loading="lazy" className="w-full h-[480px] object-cover" />
          </div>
          <div>
            <p className="luxury-divider">Corporate</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">Boardrooms with gravitas.</h2>
            <p className="mt-6 text-muted-foreground">
              State-of-the-art conference theatres, breakout suites and private dining for
              summits, board meetings and corporate galas.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-4 border-t border-gold/15 pt-6">
              {[["08","Venues"],["1200","Max Capacity"],["24/7","Concierge"]].map(([n,l]) => (
                <div key={l}><p className="font-display text-3xl text-gold">{n}</p><p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{l}</p></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EnquiryForm />
    </>
  );
}

function EnquiryForm() {
  const [sent, setSent] = useState(false);
  return (
    <section className="py-24 px-6">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Plan with us" title="Event enquiry" subtitle="Share a few details and our events team will respond within one business day." />
        <form onSubmit={(e)=>{e.preventDefault();setSent(true);}} className="mt-12 grid gap-6 md:grid-cols-2 glass p-8">
          {[
            { label: "Full Name", type: "text" }, { label: "Email", type: "email" },
            { label: "Phone", type: "tel" }, { label: "Event Date", type: "date" },
          ].map((f) => (
            <label key={f.label} className="block">
              <span className="text-[10px] uppercase tracking-[0.25em] text-gold">{f.label}</span>
              <input required type={f.type} className="mt-2 w-full border-b border-gold/30 bg-transparent py-2 outline-none focus:border-gold" />
            </label>
          ))}
          <label className="block md:col-span-2">
            <span className="text-[10px] uppercase tracking-[0.25em] text-gold">Event Type</span>
            <select className="mt-2 w-full border-b border-gold/30 bg-transparent py-2 outline-none">
              {["Wedding","Corporate","Social Soirée","Other"].map(x=><option key={x} className="bg-background">{x}</option>)}
            </select>
          </label>
          <label className="block md:col-span-2">
            <span className="text-[10px] uppercase tracking-[0.25em] text-gold">Additional Details</span>
            <textarea rows={4} className="mt-2 w-full border-b border-gold/30 bg-transparent py-2 outline-none focus:border-gold" />
          </label>
          <button className="md:col-span-2 bg-gradient-gold py-3 text-xs uppercase tracking-[0.3em] text-ink">Submit Enquiry</button>
          {sent && <p className="md:col-span-2 text-center text-gold">Thank you. Our events team will be in touch.</p>}
        </form>
      </div>
    </section>
  );
}

void lobbyImg;