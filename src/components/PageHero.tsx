import { ReactNode } from "react";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  imageUrl?: string;
  kicker?: string;
  toneStartHsl?: string; // e.g., "220 45% 12%"
  toneEndHsl?: string;   // e.g., "220 30% 20%"
}

const PageHero = ({ title, subtitle, imageUrl, kicker, toneStartHsl, toneEndHsl }: PageHeroProps) => {
  const style = {
    ...(toneStartHsl ? ({ ["--hero-gradient-start"]: toneStartHsl } as React.CSSProperties) : {}),
    ...(toneEndHsl ? ({ ["--hero-gradient-end"]: toneEndHsl } as React.CSSProperties) : {}),
  };

  return (
    <section className="relative pt-32 pb-16 px-4 overflow-hidden" style={style}>
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--hero-gradient-start))] to-[hsl(var(--hero-gradient-end))] opacity-10" />
      <div className="container mx-auto relative z-10">
        <div className="grid lg:grid-cols-[1.2fr_1fr] items-center gap-10">
          <div className="space-y-6">
            {kicker && (
              <div className="inline-block">
                <div className="bg-accent/10 border border-accent/20 rounded-full px-4 py-1.5">
                  <span className="text-xs font-medium text-accent">{kicker}</span>
                </div>
              </div>
            )}
            <h1 className="text-4xl md:text-5xl font-display font-bold leading-tight text-primary">
              {title}
            </h1>
            {subtitle && (
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
                {subtitle}
              </p>
            )}
          </div>

          {imageUrl && (
            <div className="relative">
              <div className="absolute -inset-6 bg-[hsl(var(--gold-glow))] opacity-10 blur-3xl rounded-3xl" />
              <img
                src={imageUrl}
                alt=""
                className="relative rounded-2xl border border-border shadow-lg w-full object-cover max-h-[360px]"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PageHero; 