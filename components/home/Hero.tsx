export function Hero() {
  return (
    <section className="flex min-h-[calc(100dvh-4rem)] flex-col px-4 pb-8 md:px-8">
      {/* Spotlight on an empty stage: the 3D shoe goes here in Stage 4 */}
      <div
        aria-hidden="true"
        className="min-h-64 flex-1 bg-[radial-gradient(closest-side,#333,transparent)]"
      />

      <h1 className="text-6xl leading-[0.9] font-bold tracking-tighter uppercase md:text-[11vw]">
        Run after dark
      </h1>

      <div className="mt-6 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <p className="max-w-md text-lg text-foreground/70">
          Sneakers made for the hours when the city goes quiet.
        </p>
        <a
          href="#collection"
          className="rounded-full bg-foreground px-8 py-4 font-medium text-background transition-opacity hover:opacity-80"
        >
          Shop the collection
        </a>
      </div>
    </section>
  );
}
