import { parts } from "@/data/technology";

// The engineering story as a plain list, for visitors who turned animations off or have no JavaScript
export function TechList() {
  return (
    <section className="hidden px-4 py-24 motion-reduce:block md:px-8 noscript:block">
      <h2 className="text-4xl font-bold tracking-tight uppercase md:text-6xl">Built from the inside out</h2>
      <dl className="mt-12 grid gap-10 md:grid-cols-2">
        {parts.map(({ name, fact, text }) => (
          <div key={name}>
            <dt className="text-2xl font-bold uppercase">{name}</dt>
            <dd className="mt-1 text-sm text-white/65">{fact}</dd>
            <dd className="mt-3 max-w-[50ch] leading-relaxed text-white/80">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
