import { askGuide, type Turn } from "@/lib/guide";

// The Ask button sends every question here. The key stays on the server, the browser never sees it

// Groq's free tier gives all visitors together about 100 questions a day, so one visitor can not take them all
const MOST = 10;
const MINUTES = 10;

const sorry = (error: string, status: number) => Response.json({ error }, { status });
const isText = (value: unknown, max: number): value is string => typeof value === "string" && value.trim() !== "" && value.length <= max;

// shortcut: every copy of the server counts for itself and forgets on a restart, use a shared store if someone abuses it
let round = 0;
const asked = new Map<string, number>();
function isTooMuch(visitor: string) {
  const now = Math.floor(Date.now() / (MINUTES * 60_000));
  if (now !== round) {
    round = now;
    asked.clear();
  }
  const count = (asked.get(visitor) ?? 0) + 1;
  asked.set(visitor, count);
  return count > MOST;
}

export async function POST(request: Request) {
  // Vercel adds the address of the visitor. On your own computer it is missing
  if (isTooMuch(request.headers.get("x-forwarded-for") ?? "local")) return sorry("That was a lot of questions. Take a short run and ask again in ten minutes.", 429);

  const body = await request.json().catch(() => null);
  const question: unknown = body?.question;
  const history: unknown = body?.history;
  const isHistory = (list: unknown): list is Turn[] =>
    Array.isArray(list) && list.length <= 6 && list.every((turn) => isText(turn?.question, 300) && isText(turn?.answer, 4000));
  if (!isText(question, 300) || !isHistory(history)) return sorry("I could not read that question.", 400);

  const key = process.env.GROQ_API_KEY;
  if (!key) {
    console.error("GROQ_API_KEY is missing. Put it in .env.local, and in the Vercel settings for the live site");
    return sorry("The guide is not connected yet.", 503);
  }

  try {
    return Response.json(await askGuide(key, question, history));
  } catch (error) {
    console.error("The guide could not answer:", error);
    const isBusy = error instanceof Error && error.cause === 429;
    return isBusy ? sorry("A lot of people are asking right now. Please try again a little later.", 429) : sorry("I lost my thread there. Please ask again.", 502);
  }
}
