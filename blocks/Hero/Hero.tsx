import type { HeroProps } from "./schema";

export default function Hero({ heading, subheading, backgroundImage, backgroundVideo, ctaText, ctaLink }: HeroProps) {
  const hasMedia = Boolean(backgroundImage || backgroundVideo);
  return (
    <section className="relative overflow-hidden rounded-card bg-primary text-on-primary">
      {backgroundImage && (
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${backgroundImage})` }} />
      )}
      {backgroundVideo && (
        <video className="motion-safe-bg-video absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline>
          <source src={backgroundVideo} />
        </video>
      )}
      {hasMedia && <div className="absolute inset-0 bg-black/35" />}
      <div className="relative mx-auto max-w-3xl px-6 py-24 text-center sm:py-32">
        <h1 className="text-3xl font-semibold sm:text-5xl">{heading}</h1>
        <div className="mx-auto mt-4 h-0.5 w-16 bg-secondary" />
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
