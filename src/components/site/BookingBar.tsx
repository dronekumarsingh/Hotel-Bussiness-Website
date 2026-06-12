import { useState } from "react";
import { Calendar, Users, Search } from "lucide-react";

export function BookingBar({ className = "" }: { className?: string }) {
  const today = new Date().toISOString().slice(0, 10);
  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(today);
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); alert("Searching availability…"); }}
      className={`glass rounded-sm p-4 md:p-6 ${className}`}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-5 md:items-end">
        <Field icon={<Calendar size={16} />} label="Check-in">
          <input type="date" value={checkIn} min={today} onChange={(e) => setCheckIn(e.target.value)}
            className="w-full bg-transparent text-sm outline-none" />
        </Field>
        <Field icon={<Calendar size={16} />} label="Check-out">
          <input type="date" value={checkOut} min={checkIn} onChange={(e) => setCheckOut(e.target.value)}
            className="w-full bg-transparent text-sm outline-none" />
        </Field>
        <Field icon={<Users size={16} />} label="Guests">
          <select value={guests} onChange={(e) => setGuests(+e.target.value)} className="w-full bg-transparent text-sm outline-none">
            {[1,2,3,4,5,6].map(n => <option key={n} value={n} className="bg-background">{n} Guest{n>1?"s":""}</option>)}
          </select>
        </Field>
        <Field icon={<Users size={16} />} label="Rooms">
          <select value={rooms} onChange={(e) => setRooms(+e.target.value)} className="w-full bg-transparent text-sm outline-none">
            {[1,2,3,4].map(n => <option key={n} value={n} className="bg-background">{n} Room{n>1?"s":""}</option>)}
          </select>
        </Field>
        <button className="inline-flex h-12 items-center justify-center gap-2 bg-gradient-gold text-ink text-xs uppercase tracking-[0.25em] hover:opacity-90 transition-opacity">
          <Search size={16} /> Check Availability
        </button>
      </div>
    </form>
  );
}

function Field({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <label className="block border-b border-gold/30 pb-2">
      <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-gold">{icon}{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}