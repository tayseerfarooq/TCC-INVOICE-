import { ReactNode } from "react";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  imageUrl?: string;
  kicker?: string;
  toneStartHsl?: string;
  toneEndHsl?: string;
}

const PageHero = ({ title, subtitle, imageUrl, kicker }: PageHeroProps) => {
  return (
    <section className="relative pt-32 pb-16 px-4 overflow-hidden bg-gradient-to-b from-muted/50 to-background">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-[1.2fr_1fr] items-center gap-10">
          <div className="space-y-5">
            {kicker && (
              <div className="inline-block">
                <div className="bg-accent/10 border border-accent/20 rounded-full px-4 py-1.5">
                  <span className="text-xs font-semibold text-accent uppercase tracking-wider">{kicker}</span>
                </div>
              </div>
            )}
            <h1 className="text-4xl md:text-5xl font-display font-bold leading-tight text-primary">
              {title}
            </h1>
            {subtitle && (
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>

          {imageUrl && (
            <div className="relative">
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