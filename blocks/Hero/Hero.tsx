import type { HeroProps } from "./schema";

export default function Hero({ heading, subheading, backgroundImage, ctaText, ctaLink }: HeroProps) {
  return (
    <section
      className="relative overflow-hidden rounded-card bg-primary text-on-primary"
      style={
        backgroundImage
          ? {
              backgroundImage: `linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url(${backgroundImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : undefined
      }
    >
      <div className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-28">
        <h1 className="text-3xl font-semibold sm:text-5xl">{heading}</h1>
        {subheading && <p className="mt-4 text-lg opacity-90 sm:text-xl">{subheading}</p>}
        {ctaText && ctaLink && (
          <a
            href={ctaLink}
            className="motion-safe-transition mt-8 inline-block rounded-full bg-secondary px-6 py-3 font-medium text-on-secondary hover:opacity-90"
          >
            {ctaText}
          </a>
        )}
      </div>
    </section>
  );
}
