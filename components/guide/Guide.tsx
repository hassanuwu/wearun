"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CloseButton } from "@/components/ui/CloseButton";
import { isCutout } from "@/data/products";
import type { Answer } from "@/lib/guide";
import { logoPath } from "@/lib/logo";

const ideas = ["Which shoe is made for long runs?", "Show me something under $100", "What does the carbon plate do?", "Can I really buy these?"];

// While the answer is on its way, a turn only has a question
type Turn = { question: string; answer?: Answer; error?: string };

async function fetchAnswer(question: string, turns: Turn[]): Promise<Pick<Turn, "answer" | "error">> {
  const history = turns.flatMap((turn) => (turn.answer ? [{ question: turn.question, answer: turn.answer.text }] : [])).slice(-6);
  try {
    const response = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, history }),
    });
    const reply = await response.json();
    return response.ok ? { answer: reply } : { error: reply.error };
  } catch {
    return { error: "No connection. Check your internet and ask again." };
  }
}

// The Ask button in the navbar and the panel it opens. The answers come from app/api/ask/route.ts
export function Guide() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const [turns, setTurns] = useState<Turn[]>([]);
  const last = turns.at(-1);
  const isWaiting = last !== undefined && !last.answer && !last.error;
  const close = () => dialog.current?.close();

  function open() {
    dialog.current?.showModal();
    // Not on a phone, there the keyboard would cover half of the panel
    if (window.matchMedia("(pointer: fine)").matches) input.current?.focus();
  }

  async function ask(text: string) {
    const question = text.trim();
    if (!question || isWaiting) return;
    if (input.current) input.current.value = "";
    setTurns([...turns, { question }]);
    const reply = await fetchAnswer(question, turns);
    setTurns([...turns, { question, ...reply }]);
  }

  // The newest question moves to the top, with its answer below it
  useEffect(() => {
    const newest = log.current?.lastElementChild;
    if (newest instanceof HTMLElement) log.current?.scrollTo({ top: newest.offsetTop });
  }, [turns.length]);

  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={open} className="cursor-pointer px-2 py-2.5 font-medium">
        Ask
      </button>

      <dialog
        ref={dialog}
        aria-label="Ask Wearun"
        onClick={(event) => event.target === event.currentTarget && close()} // a click on the dark part next to it
        className="drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-lg bg-background text-base font-normal text-foreground"
      >
        <div className="relative isolate flex h-full flex-col">
          {/* The night run photo steps back once the conversation starts */}
          <div
            aria-hidden="true"
            className={`absolute inset-x-0 top-0 -z-10 h-3/5 transition-opacity duration-1000 motion-reduce:transition-none ${last ? "opacity-0" : ""}`}
          >
            <Image src="/images/run/tunnel.webp" alt="" fill sizes="32rem" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-b from-background/40 via-background/25 via-35% to-background to-90%" />
          </div>

          <div className="flex items-center justify-between py-4 pr-3 pl-6">
            <svg viewBox="18 37 957 475" className="h-5 w-auto fill-current" aria-hidden="true">
              <path d={logoPath} />
            </svg>
            <CloseButton className="hover:bg-white/10" />
          </div>

          <div ref={log} role="log" className="relative flex-1 overflow-y-auto overscroll-contain scroll-smooth px-6 motion-reduce:scroll-auto">
            {turns.map((turn, index) => (
              <article key={index} className="pt-4 pb-12 last:min-h-full">
                <h2 className="reveal font-display text-4xl leading-tight text-balance">{turn.question}</h2>
                {turn.answer && <Reply answer={turn.answer} onLeave={close} />}
                {turn.error && <p className="reveal mt-6 text-lg text-white/70">{turn.error}</p>}
                {!turn.answer && !turn.error && <Thinking />}
              </article>
            ))}

            {!last && (
              <div className="flex min-h-full flex-col justify-end pb-6">
                <h2 className="reveal font-display text-6xl leading-none sm:text-7xl">Ask away</h2>
                <p className="reveal mt-4 max-w-xs text-white/70" style={{ animationDelay: "80ms" }}>
                  The shoes, your size, the story. I know this place by heart.
                </p>
                <ul className="mt-8">
                  {ideas.map((idea, index) => (
                    <li key={idea} className="reveal border-t border-white/15" style={{ animationDelay: `${160 + index * 60}ms` }}>
                      <button type="button" onClick={() => ask(idea)} className="group flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left">
                        <span className="transition-[translate] duration-500 ease-out group-hover:translate-x-2 motion-reduce:transition-none">{idea}</span>
                        <Arrow className="size-5 shrink-0 text-white/50 transition-colors duration-500 group-hover:text-white" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              ask(input.current?.value ?? "");
            }}
            className="px-6 pt-2 pb-5"
          >
            <div className="flex items-center border-b border-white/30 transition-colors focus-within:border-white">
              <input
                ref={input}
                required
                maxLength={300}
                autoComplete="off"
                enterKeyHint="send"
                aria-label="Your question"
                placeholder="Type your question"
                className="min-w-0 flex-1 bg-transparent py-3 text-lg outline-none placeholder:text-white/50"
              />
              <button type="submit" aria-label="Send" disabled={isWaiting} className="grid size-11 cursor-pointer place-items-center disabled:cursor-default disabled:opacity-30">
                <Arrow className="size-6" />
              </button>
            </div>
            <p className="mt-3 text-xs text-white/60">
              Google Gemini writes the answers and they can be wrong. Please leave out personal details.{" "}
              <Link href="/info/privacy" onClick={close} className="underline underline-offset-2 hover:text-white">
                Privacy
              </Link>
            </p>
          </form>
        </div>
      </dialog>
    </>
  );
}

// The words come in one after the other, then the shoes, then the link
function Reply({ answer, onLeave }: { answer: Answer; onLeave: () => void }) {
  const words = answer.text.split(/\s+/);
  const after = words.length * 25;

  return (
    <>
      <p className="mt-6 text-lg leading-relaxed text-white/85">
        {words.map((word, index) => (
          <span key={index}>
            <span className="reveal inline-block" style={{ animationDelay: `${index * 25}ms` }}>
              {word}
            </span>{" "}
          </span>
        ))}
      </p>

      {answer.products.length > 0 && (
        <ul className="mt-8 grid grid-cols-3 gap-3">
          {answer.products.map((product, index) => (
            <li key={product.id} className="reveal" style={{ animationDelay: `${after + index * 90}ms` }}>
              <Link href={`/product/${product.id}`} onClick={onLeave} className="group block text-sm">
                <span className="relative block aspect-square overflow-hidden bg-[#efefef]">
                  <Image
                    src={product.image}
                    alt=""
                    fill
                    sizes="10rem"
                    className={`object-contain transition-[scale] duration-700 ease-out group-hover:scale-108 motion-reduce:transition-none ${isCutout(product) ? "p-2" : ""}`}
                  />
                </span>
                <span className="mt-2 block font-medium">{product.name}</span>
                <span className="block text-white/60">{product.color}</span>
                <span className="block">
                  ${product.price}{" "}
                  {product.was && (
                    <s className="text-white/60">
                      <span className="sr-only">instead of </span>${product.was}
                    </s>
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {answer.link && (
        <p className="reveal mt-8" style={{ animationDelay: `${after + 300}ms` }}>
          <Link href={answer.link.href} onClick={onLeave} className="font-medium underline underline-offset-4 hover:opacity-70">
            {answer.link.label}
          </Link>
        </p>
      )}
    </>
  );
}

// Our W fills up from left to right until the answer is there
function Thinking() {
  return (
    <div className="mt-8">
      <span className="sr-only">Thinking</span>
      <svg viewBox="18 37 957 475" className="h-7 w-auto fill-current" aria-hidden="true">
        <path d={logoPath} className="opacity-20" />
        <path d={logoPath} className="thinking" />
      </svg>
    </div>
  );
}

function Arrow({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`fill-none stroke-current stroke-[1.5] ${className}`} aria-hidden="true">
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}
