import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import heroImg from "@/assets/hero-hotel.jpg";
import { MapPin, Phone, Mail, MessageCircle, ChevronDown } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Maison Royale" },
      { name: "description", content: "Reach Maison Royale's reservations and concierge teams — available 24 hours." },
      { property: "og:title", content: "Contact — Maison Royale" },
      { property: "og:description", content: "Reach our reservations team 24 hours a day." },
    ],
  }),
  component: ContactPage,
});

const faqs = [
  { q: "What time is check-in and check-out?", a: "Check-in is from 2:00 PM and check-out by 12:00 noon. Early arrival and late departure can be arranged subject to availability." },
  { q: "Is airport transfer included?", a: "Complimentary luxury airport transfers are included with all Heritage and Presidential Suite bookings." },
  { q: "Are pets allowed?", a: "Small pets are welcome on request with prior notice. Please contact our concierge for details." },
  { q: "Do you host destination weddings?", a: "Yes. Our events atelier specialises in multi-day destination weddings with bespoke planning." },
  { q: "Is parking available?", a: "Complimentary valet parking is available to all in-house guests." },
];

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      <PageHero title="Contact" subtitle="Our reservations team is at your service, around the clock." image={heroImg} />

      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-3">
          {[
            { Icon: MapPin, t: "Visit Us", d: "Royal Heritage Marg\nDhanbad, Jharkhand 826001" },
            { Icon: Phone, t: "Call Us", d: "+91 98765 43210\n+91 98765 43211" },
            { Icon: Mail, t: "Email Us", d: "reservations@maisonroyale.com\nevents@maisonroyale.com" },
          ].map(({ Icon, t, d }) => (
            <div key={t} className="border border-gold/15 p-8 text-center">
              <Icon className="text-gold mx-auto" size={28} />
              <h3 className="mt-4 font-display text-2xl">{t}</h3>
              <p className="mt-3 text-sm text-muted-foreground whitespace-pre-line">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-2">
          <form onSubmit={(e)=>{e.preventDefault();setSent(true);}} className="glass p-8 grid gap-5">
            <h3 className="font-display text-3xl">Send an enquiry</h3>
            {[
              { label: "Name", type: "text" }, { label: "Email", type: "email" }, { label: "Phone", type: "tel" },
            ].map((f) => (
              <label key={f.label} className="block">
                <span className="text-[10px] uppercase tracking-[0.25em] text-gold">{f.label}</span>
                <input required type={f.type} className="mt-2 w-full border-b border-gold/30 bg-transparent py-2 outline-none focus:border-gold" />
              </label>
            ))}
            <label className="block">
              <span className="text-[10px] uppercase tracking-[0.25em] text-gold">Message</span>
              <textarea rows={5} required className="mt-2 w-full border-b border-gold/30 bg-transparent py-2 outline-none focus:border-gold" />
            </label>
            <button className="bg-gradient-gold py-3 text-xs uppercase tracking-[0.3em] text-ink">Send Message</button>
            <a href="https://wa.me/919876543210" className="inline-flex items-center justify-center gap-2 border border-[#25D366] py-3 text-xs uppercase tracking-[0.3em] text-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors">
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
            {sent && <p className="text-center text-gold">Thank you — we'll respond shortly.</p>}
          </form>

          <div className="overflow-hidden border border-gold/15 min-h-[500px]">
            <iframe
              title="Maison Royale location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=86.40%2C23.78%2C86.46%2C23.82&layer=mapnik"
              className="h-full min-h-[500px] w-full"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-[oklch(0.14_0.01_60)]">
        <SectionHeading eyebrow="FAQ" title="Frequently asked" />
        <div className="mx-auto mt-12 max-w-3xl divide-y divide-gold/15">
          {faqs.map((f, i) => (
            <div key={i} className="py-5">
              <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between text-left">
                <span className="font-display text-xl">{f.q}</span>
                <ChevronDown className={`text-gold transition-transform ${open===i?"rotate-180":""}`} size={20} />
              </button>
              {open === i && <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</p>}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}