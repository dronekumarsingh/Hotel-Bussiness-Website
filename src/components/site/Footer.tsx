import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from "lucide-react";
import { useState } from "react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subbed, setSubbed] = useState(false);
  return (
    <footer className="border-t border-gold/20 bg-[oklch(0.13_0.01_60)]">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-display text-2xl text-gold">Maison Royale</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              A timeless sanctuary of Indian heritage and modern luxury — set
              amidst landscaped gardens and timeless elegance.
            </p>
            <div className="mt-6 flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" aria-label="social" className="grid h-9 w-9 place-items-center rounded-full border border-gold/40 text-gold/80 hover:bg-gold hover:text-ink transition-colors">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="luxury-divider mb-5">Explore</p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link to="/rooms" className="hover:text-gold">Rooms & Suites</Link></li>
              <li><Link to="/restaurant" className="hover:text-gold">Restaurant</Link></li>
              <li><Link to="/events" className="hover:text-gold">Weddings & Events</Link></li>
              <li><Link to="/gallery" className="hover:text-gold">Gallery</Link></li>
              <li><Link to="/about" className="hover:text-gold">About Us</Link></li>
            </ul>
          </div>

          <div>
            <p className="luxury-divider mb-5">Contact</p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-2"><MapPin size={16} className="text-gold mt-0.5 shrink-0" /> Royal Heritage Marg, Dhanbad, Jharkhand 826001</li>
              <li className="flex gap-2"><Phone size={16} className="text-gold mt-0.5 shrink-0" /> +91 98765 43210</li>
              <li className="flex gap-2"><Mail size={16} className="text-gold mt-0.5 shrink-0" /> reservations@maisonroyale.com</li>
            </ul>
          </div>

          <div>
            <p className="luxury-divider mb-5">Newsletter</p>
            <p className="text-sm text-muted-foreground">Receive curated offers and seasonal experiences.</p>
            <form
              onSubmit={(e) => { e.preventDefault(); if (email) setSubbed(true); }}
              className="mt-4 flex border border-gold/40"
            >
              <input
                type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground/60"
              />
              <button className="bg-gold px-4 text-xs uppercase tracking-widest text-ink hover:opacity-90">Join</button>
            </form>
            {subbed && <p className="mt-2 text-xs text-gold">Thank you — welcome to the Maison.</p>}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-gold/15 pt-6 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} Maison Royale. All rights reserved.</p>
          <p className="tracking-widest uppercase">Crafted with elegance</p>
        </div>
      </div>
    </footer>
  );
}