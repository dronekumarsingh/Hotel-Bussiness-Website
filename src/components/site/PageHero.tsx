export function PageHero({ title, subtitle, image }: { title: string; subtitle?: string; image: string }) {
  return (
    <section className="relative h-[55vh] min-h-[420px] w-full overflow-hidden">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" loading="eager" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
      <div className="relative z-10 flex h-full items-end pb-16">
        <div className="mx-auto max-w-7xl w-full px-6">
          <p className="luxury-divider">Maison Royale</p>
          <h1 className="mt-4 font-display text-5xl md:text-7xl text-gradient-gold">{title}</h1>
          {subtitle && <p className="mt-4 max-w-2xl text-muted-foreground">{subtitle}</p>}
        </div>
      </div>
    </section>
  );
}