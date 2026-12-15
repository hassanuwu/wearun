# Premium Sneaker Website: Project Brief

> Context file for Claude Code. Read fully before writing any code.

## 1. What we're building
A premium, animation-rich sneaker storefront for an **original fictional brand** (Wearun), built as a
**freelance-style portfolio case study**. Interaction quality inspired by Nike and Apple product pages.

**Goals**
1. A site that looks like real paid client work.
2. The developer (Musa) **understands every line** and can explain, change and debug it. This project
   exists to prove he is not a "vibe coder".
3. **$0 budget.** Free tiers only.

**Non-goals**
- No AI/LLM features, except the Ask guide (Musa decided this on 2026-12-16).
- No Nike/Apple logos, names, product photos or copied source code. Copy *interaction patterns* only.
- No backend until Stage 5 (optional).

## 2. Brand (decided)
- **Vibe:** dark & cinematic.
- **Name:** Wearun.

## 3. Tech stack
| Tool | Role | Notes |
|---|---|---|
| Next.js (App Router) + TypeScript | Framework, routing | React 19 |
| Tailwind CSS | Styling | |
| GSAP + `@gsap/react` (`useGSAP`) | All animation | Free incl. all plugins (ScrollTrigger, SplitText). Register plugins once, top level |
| React Three Fiber **v9** + three (+ drei) | ONE 3D hero scene only | v9 required for React 19. Add `three` to `transpilePackages` if needed |
| Vercel (Hobby) | Hosting | Free, non-commercial |

Products come from a local typed data file (`/data/products.ts`). No database before Stage 5.

## 4. Pages
- **Home:** 3D hero shoe (scroll-driven rotation + drag to spin), featured collection, brand story, footer
- **Collection:** product grid, filters (category, size, color, price), sort
- **Product:** image gallery, colorway switcher, size picker, add to cart
- **Cart:** slide-out drawer (client state, persisted in localStorage)

## 5. Signature interactions
| Interaction | Difficulty | Stage |
|---|---|---|
| Mega dropdown menu | Easy | 2 |
| Sticky navbar (hide on scroll down, show on up) | Easy | 2 |
| Product card hover reveal (2nd image, colorways) | Easy | 2 |
| Fade/slide-in on scroll | Medium | 3 |
| Colorway switcher with smooth image swap | Medium | 3 |
| Slide-out cart drawer | Medium | 3 |
| Pinned scroll storytelling section | Hard | 4 |
| 3D hero shoe driven by scroll | Hard | 4 |

Principle: **few interactions, executed perfectly.** Restraint over quantity. Must stay smooth on mobile.
Respect `prefers-reduced-motion`.

## 6. Stages
0. **Setup:** Next.js + Tailwind + GSAP installed, GitHub repo, deployed "hello world" on Vercel.
1. **Static landing page:** layout and typography, responsive, no animation yet.
2. **Collection + product pages:** data file, routing, easy interactions.
3. **Interactivity:** filters, cart drawer, colorway switcher, scroll reveals.
4. **Premium layer:** pinned scroll story, 3D hero (needs a CC-licensed `.glb` shoe model, e.g. Sketchfab), performance pass.
5. **Optional backend:** Neon Postgres (free, scales to zero; preferred over Supabase, which pauses idle free projects),
   auth, Stripe **test mode** checkout.

Done = deployed, Lighthouse performance ≥ 90 on mobile, no console errors, works on a phone.

## 7. How we work (mandatory)
- **Claude writes the heavy parts; Musa steers, reviews, tests and tweaks.** Periodically hand Musa a
  small piece (hover effect, menu) to build solo.
- **Explain every piece in plain language:** what it does, why, how it connects. Musa is a beginner in web dev.
- **Small steps.** One component or feature per step. Never generate the whole site at once.
- **Commit after every step** with a clear message. The Git history is the proof of real work.
- Check official docs (GSAP, R3F, Next.js) for API details instead of relying on memory.

## 8. Code principles
- Simple beats complex. Don't overengineer.
- One correct way to do things. No fallbacks, no duplicate approaches.
- Fail fast: throw errors when preconditions aren't met.
- Separation of concerns: one responsibility per function/component.
- Surgical changes: minimal, focused edits. Fix root causes, not symptoms.
- Let TypeScript catch errors instead of piling up runtime checks.

## 9. Suggested structure
```
app/            # routes: page.tsx, collection/, product/[slug]/
components/     # ui/, layout/ (Navbar, MegaMenu, Footer), product/, cart/, three/
data/           # products.ts
lib/            # gsap.ts (plugin registration), cart store
public/         # images, models/shoe.glb
```

## 10. Two Claudes, one folder
Musa uses two Claudes on this project. They do not share a chat, only these files.

| Where you are running | Your role |
|---|---|
| Claude desktop app | **Builder:** writes features, tests, commits, pushes |
| VS Code (panel or terminal) | **Teacher:** explains and quizzes |

Musa can change your role at any time by saying so.

**Teacher rules**
- Do not edit files, commit or push.
- Explain in simple words, line by line: what it does, why, how it connects. Then ask 2-3 quiz questions.
- When Musa is building something alone, give hints first. Show the full answer only if asked.
- If you spot a bug, explain it and let Musa take it to the builder.

**Builder rules**
- Run `git status` before editing. Uncommitted changes may be Musa's own work: ask, never overwrite them.
- Commit after every step, so the teacher and Musa always see finished code.
- Update section 11 when a step is finished or a decision is made.

## 11. Progress
- **Repo:** https://github.com/hassanuwu/wearun
- **Live site:** https://wearun.vercel.app (updates on every push to `main`)
- **Done:** Stage 0 (setup, GitHub, Vercel).
- **In progress:** Stage 1 and 2. Navbar, hero, store pages, product pages, bag and favorites are built.
- **Hero (decided: draft 2):** white opening with a W window, a scroll-driven night run through photos, then the shop
  screen: five colors of our own 3D shoe, sliced APEX letters on dark ribbed glass, liquid glass arrow buttons.
  If 3D fails, a picture of the shoe shows instead. Parts of Stages 3 (color switcher) and 4 (3D, scroll story) are done early.
- **Engineering story (built, after the shop screen):** the same shoe drops to the center and zooms into foam, carbon plate
  (X-ray), grip and knit. Quiet and minimal: soft gray studio light,
  a thin heading bottom left, one small sentence bottom right, the plate is the only color. Text and timing: `data/technology.ts`. Camera shots: `components/three/techStory.ts`.
- **Shoe ad (built, end of the story):** "Apex Runner" in Italiana behind the shoe, price, color dots, details, shop link:
  `components/home/ShoeAd.tsx`. Fonts: Italiana (`font-display`) for names and headings, Geist for the rest.
- **Fluid photos (built, end of the homepage, after a video Musa sent):** photos bend like cloth with the scroll speed and swing back, then white liquid covers them
  and "The next step is yours" leads to the shop. Section and text: `components/home/FluidScene.tsx`. Photo list, bending and liquid: `components/three/FluidCanvas.tsx`.
  It is a second 3D canvas, but only one of the two draws at a time. Without animations or 3D only the white screen with the links shows.
- **Draft 1** (smoky studio, one shoe) is kept on the branch `draft-1`.
- **Store (started 2026-12-15, laid out like a big sneaker store):** pages `/men`, `/women`, `/shop` (all use `components/product/StorePage.tsx`),
  a big dropdown menu (`components/layout/MegaMenu.tsx`) and a type filter kept in the address (`?type=running`). White pages, night run
  photos as tiles. 35 items in 5 types (Running, Glow, Everyday, Training, Accessories) are in `data/products.ts`: one line and one picture in
  `public/images/store` add a color, and the menu, tiles, filter and footer follow.
- **Big photos between the products (Musa's own pictures of the WR shoe):** `components/product/Moments.tsx`. The rain photo grows from a card to
  the full screen after 4 products, the gravel photo is a tall tile after 12. After 20 products Musa's four posters slide onto a pile and spread into a row
  (`PosterMoment.tsx`, pictures in `public/images/posters`). The photos show with the filters All and Running only, the posters with All. Products rise in on scroll (`ProductGrid.tsx`).
- **Store header (Musa wanted the layout of a big sneaker store, with our own names):** black bar (`UtilityBar.tsx`, not on the homepage), dark navbar with all types,
  search and icons. Search is `?q=black`, sale is `?type=sale`: a lower price plus `was` in `data/products.ts`.
- **Product pages (layout of a big sneaker store):** `/product/drift-sky`, one per color, all from `app/product/[slug]/page.tsx`. Texts, sizes, sold out sizes and the
  picture list are in `data/details.ts`: a new model needs an entry there or the build stops. Pictures: `Gallery.tsx` (click = full screen), the rest: `BuyPanel.tsx`.
  Only the Apex Runner has real angles (`public/images/apex`, rendered from our own 3D shoe). The others show one photo and two close views of it.
- **Getting to the shop:** Shop, Men, Women and Sale are in the navbar from tablet size, the types join on wide screens (`MegaMenu.tsx`, hover effect in `components/ui/RollText.tsx`).
  Below that width the two lines open a full screen menu with every page, where the photo follows the mouse (`components/layout/FullMenu.tsx`). Both read `links.ts`.
- **Going back:** the arrow in front of the logo (`components/layout/BackButton.tsx`), on every page except home. Next.js keeps the last pages, and
  `ScrollCatchUp.tsx` puts their scroll animations back in place at once. An opening animation that should play only once needs its own check, like `hasPlayed` in `StoreHero.tsx`.
- **Ask (real AI, Groq):** "Ask" in the navbar opens a dark panel (`components/guide/Guide.tsx`). Each question goes to `app/api/ask/route.ts` (limits and errors), then
  `lib/guide.ts` builds the AI's knowledge from the data files, so new products need no extra work. The key is `GROQ_API_KEY`: in `.env.local` here and in the Vercel settings for the live site, never in Git.
  Groq's free tier: about 100 questions a day and 8,000 tokens a minute for all visitors together (your real numbers: console.groq.com/settings/limits). If Groq is ever replaced, the privacy page must change too.
  The floating chat bubble was rejected: it covered shop buttons and looked like AI slop. Small phones have no heart in the navbar, Favorites is in the menu there.
- **Bag and favorites:** saved in the browser (`lib/stored.ts`, `lib/bag.ts`, `lib/favorites.ts`), only the product id, size and count. The drawer is `components/bag/BagDrawer.tsx`,
  the heart opens `/favorites`. The checkout button is off until Stage 5.
- **Footer and text pages (layout of a big sneaker store):** `components/layout/Footer.tsx`. Terms, privacy, about, help and the rest are all in
  `data/info.ts`: one entry there adds the page (`/info/terms`) and its footer link. Join Us and Sign In open the Membership page, there are no accounts.
  Update the shipping, returns, payment, privacy and cookies texts when accounts or checkout are built.
- **Top of the store pages (Musa found the white version too plain):** `components/product/StoreHero.tsx`. The Apex Runner floats in front of the huge page name in a
  glow of its own color (`--aura` in `globals.css`). Men opens in Cobalt, Women in Ember, Shop all in Pine. The color buttons (`ColorDots.tsx`) are shared with the shoe ad. Below it a moving sale line.
- **Where the store pictures come from:** Drift, Court Low, Retro 74 and Form were made in Higgsfield (Musa approved up to 16 credits, 4 used, the
  account has a daily limit), other colors are recolored copies. Glow shoes, Night Cap and Shades are CC0 photos (rawpixel, StockSnap, Flickr), no credit needed.
- **Still to make in Higgsfield** (1:1 pair on light gray, no logos): trail shoes, slides, boots, then clothing (hoodie, tee, shorts, socks).
- **Icon, link preview, README:** `app/favicon.ico`, `app/apple-icon.png` and `app/opengraph-image.jpg` are found by Next.js through their names. README pictures are in `docs/`.
- **Speed (live, 2026-12-15, Lighthouse phone):** home 98, shop 94 to 98, product 99. Many items that appear on scroll share one IntersectionObserver (`ProductGrid.tsx`), not one ScrollTrigger each.
- **Next:** real side and back photos for the shoes that have only one photo.
- **Shopify (not decided):** a free development store could hold the products behind this site. Check first that its password page does not block a test checkout.
- **Also left from Stage 1:** brand story.
- **Shop photos:** 282 openly licensed photos were collected in a temporary folder, none are in the project. Many are not
  product shots or show real brands, and 150 need a photographer credit. Check each one before using it.
- **Open:** test on a real phone.
- **Testing tip:** keep the site open in one place only. Two copies of the 3D share the graphics chip and stutter.
- **Tried and rejected for the story:** glass text cards with dots and lines ("AI slop"), the thin ring behind the shoe,
  giant sliced words behind the shoe ("transformer vibe").
- **Tried and rejected for the hero:** black-screen text intro with Anton, script/serif fonts, plain flat color backgrounds.
