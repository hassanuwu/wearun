import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { infoPages } from "@/data/info";

// Tells Next.js which pages to build: one for every entry in data/info.ts
export function generateStaticParams() {
  return infoPages.map(({ slug }) => ({ slug }));
}

async function findPage(params: PageProps<"/info/[slug]">["params"]) {
  const { slug } = await params;
  return infoPages.find((page) => page.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/info/[slug]">): Promise<Metadata> {
  const { title } = await findPage(params);
  return { title: `${title} | Wearun` };
}

// The white page is ready before you click. Suspense holds the space until the text for this address arrives
export default function InfoPage({ params }: PageProps<"/info/[slug]">) {
  return (
    <main className="flex-1 bg-white px-4 pt-32 pb-24 text-background md:px-8 lg:pt-24">
      <Suspense fallback={<div className="min-h-dvh" />}>
        <InfoText params={params} />
      </Suspense>
    </main>
  );
}

async function InfoText({ params }: Pick<PageProps<"/info/[slug]">, "params">) {
  const { title, intro, details = {}, link } = await findPage(params);

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-display text-5xl text-balance md:text-6xl">{title}</h1>
      <p className="mt-6 text-lg text-pretty">{intro}</p>
      {Object.entries(details).map(([heading, text]) => (
        <section key={heading} className="mt-10">
          <h2 className="font-medium">{heading}</h2>
          <p className="mt-2 text-pretty text-background/70">{text}</p>
        </section>
      ))}
      {link && (
        <Link href={link.href} className="mt-10 inline-block font-medium underline underline-offset-4 hover:opacity-60">
          {link.label}
        </Link>
      )}
    </div>
  );
}
