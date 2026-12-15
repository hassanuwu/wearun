import { askGuide, type Turn } from "@/lib/guide";

// The Ask button sends every question here. The key stays on the server, the browser never sees it

const PER_MINUTE = 8;
// Google's free tier may not be offered to visitors in the EU, Iceland, Liechtenstein, Norway, Switzerland and the UK.
// With a paid key, take this list out
const CLOSED = "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO CH GB".split(" ");

const sorry = (error: string, status: number) => Response.json({ error }, { status });
const isText = (value: unknown, max: number): value is string => typeof value === "string" && value.trim() !== "" && value.length <= max;

// shortcut: every copy of the server counts for itself and forgets on a restart, use a shared store if someone abuses it
let minute = 0;
const asked = new Map<string, number>();
function isTooFast(visitor: string) {
  const now = Math.floor(Date.now() / 60_000);
  if (now !== minute) {
    minute = now;
    asked.clear();
  }
  const count = (asked.get(visitor) ?? 0) + 1;
  asked.set(visitor, count);
  return count > PER_MINUTE;
}

export async function POST(request: Request) {
  // Vercel adds the country and the address of the visitor. On your own computer they are missing
  if (CLOSED.includes(request.headers.get("x-vercel-ip-country") ?? "")) return sorry("The guide is not open in your country yet. The Help page has the short answers.", 451);
  if (isTooFast(request.headers.get("x-forwarded-for") ?? "local")) return sorry("That was quick. Give me a minute and ask again.", 429);

  const body = await request.json().catch(() => null);
  const question: unknown = body?.question;
  const history: unknown = body?.history;
  const isHistory = (list: unknown): list is Turn[] =>
    Array.isArray(list) && list.length <= 6 && list.every((turn) => isText(turn?.question, 300) && isText(turn?.answer, 4000));
  if (!isText(question, 300) || !isHistory(history)) return sorry("I could not read that question.", 400);

  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    console.error("GEMINI_API_KEY is missing. Put it in .env.local, and in the Vercel settings for the live site");
    return sorry("The guide is not connected yet.", 503);
  }

  try {
    return Response.json(await askGuide(key, question, history));
  } catch (error) {
    console.error("The guide could not answer:", error);
    const isBusy = error instanceof Error && "status" in error && error.status === 429;
    return isBusy ? sorry("A lot of people are asking right now. Try again in a minute.", 429) : sorry("I lost my thread there. Please ask again.", 502);
  }
}
