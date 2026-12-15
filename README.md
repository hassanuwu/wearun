# Wearun

A store for a sneaker brand that does not exist. I made it as a portfolio project, to build something that feels like real client work.

**Live site: [wearun.vercel.app](https://wearun.vercel.app)**

![The Apex Runner in five colors, with its name on red ribbed glass behind it](docs/hero.jpg)

## What is in it

- **A homepage you scroll through like a film.** The logo opens into a night run, then the Apex Runner appears in 3D. It drops to the center and turns see-through to show its foam, carbon plate, grip and knit.
- **A store** with 35 items in 5 types, filters, search and a sale. The filter is kept in the address, so a filtered page can be shared.
- **Product pages** with colors, sizes, sold out sizes, a size guide and a full screen gallery.
- **A bag and favorites** that are still there after you close the browser.
- **A full screen menu** where the photo changes with the name you point at.

| | |
|---|---|
| ![The shoe turned see-through, with the carbon plate in red](docs/carbon-plate.jpg) | ![The shop page with the green shoe in front of the title](docs/shop.jpg) |
| ![The full screen menu with a runner on a wet road](docs/menu.jpg) | ![The product page of the red Apex Runner](docs/product.jpg) |

## Built with

| Tool | Used for |
|---|---|
| Next.js 16, React 19, TypeScript | Pages and routing |
| Tailwind CSS 4 | Styling |
| GSAP (ScrollTrigger, SplitText) | Animation |
| Three.js, React Three Fiber, drei | The 3D shoe |
| Vercel | Hosting |

There is no database. The products are in one typed file, `data/products.ts`.

## Speed

Lighthouse performance on a simulated phone, live site, December 2026:

| Page | Score |
|---|---|
| Homepage | 98 |
| Shop | 94 to 98 in five runs |
| Product page | 99 |

Things that mattered:

- The shop page first had one scroll watcher per product card, which blocked phones for about a third of a second. One shared `IntersectionObserver` replaced them.
- The 3D shoe went from 132,664 triangles to 40,000. If 3D cannot start, a picture of the shoe shows instead.
- With "reduce motion" turned on, the big scroll animations stay off.

## Run it yourself

```bash
npm install
npm run dev
```

The Ask guide in the navbar needs a [Groq](https://console.groq.com/keys) key. Put it in a file called `.env.local`. Everything else works without it.

```
GROQ_API_KEY=your-key
```

Then open [localhost:3000](http://localhost:3000).

## Where things are

```
app/          the pages
components/   home, layout, product, bag, three (3D) and small ui parts
data/         products, sizes, texts
lib/          bag, favorites, GSAP setup
```

## Good to know

- Nothing can be bought here. The checkout button is off.
- I built this with Claude as my coding partner: I decide the direction and the design, review and test. The steps are in the commit history.
- The runner photos are from Unsplash. Some product photos are public domain, others were generated with AI. They keep their own licenses.
