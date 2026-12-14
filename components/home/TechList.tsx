import { parts } from "@/data/technology";

// The engineering story as a plain list, for visitors who turned animations off or have no JavaScript
export function TechList() {
  return (
    <section className="hidden px-4 py-24 motion-reduce:block md:px-8 noscript:block">
      <h2 className="font-display text-5xl md:text-7xl">Inside the Apex Runner</h2>
      <dl className="mt-12 grid gap-10 md:grid-cols-2">
        {parts.map(({ name, text }) => (
          <div key={name}>
            <dt className="font-display text-3xl">{name}</dt>
            <dd className="mt-3 max-w-[50ch] leading-relaxed text-white/80">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
