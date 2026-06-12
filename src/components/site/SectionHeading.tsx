export function SectionHeading({
  eyebrow, title, subtitle, center = true,
}: { eyebrow?: string; title: string; subtitle?: string; center?: boolean }) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="luxury-divider">{eyebrow}</p>}
      <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl text-foreground">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-base text-muted-foreground leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}