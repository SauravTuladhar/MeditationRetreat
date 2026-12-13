import type { CardGridProps } from "./schema";

export default function CardGrid({ heading, cards }: CardGridProps) {
  return (
    <section>
      {heading && <h2 className="text-2xl font-semibold text-ink sm:text-3xl">{heading}</h2>}
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card, i) => {
          const content = (
            <>
              <div className="overflow-hidden rounded-organic">
                {card.image ? (
                  <img src={card.image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
                ) : (
                  <div className="aspect-[4/3] w-full bg-border" aria-hidden="true" />
                )}
              </div>
              <div className="px-2 pb-2 pt-4">
                <h3 className="text-lg font-semibold text-ink">{card.title}</h3>
                {card.text && <p className="mt-2 text-sm text-muted">{card.text}</p>}
              </div>
            </>
          );
          return card.link ? (
            <a
              key={i}
              href={card.link}
              className="motion-safe-transition block rounded-organic border border-border bg-white/40 p-3 shadow-soft hover:-translate-y-1 hover:shadow-md"
            >
              {content}
            </a>
          ) : (
            <div key={i} className="rounded-organic border border-border bg-white/40 p-3 shadow-soft">
              {content}
            </div>
          );
        })}
      </div>
    </section>
  );
}
