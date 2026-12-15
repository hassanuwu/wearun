// The small text pages at the bottom of the site. One entry here adds the page and its link in the footer
type InfoPage = {
  slug: string; // the page lives at /info/slug
  title: string;
  intro: string;
  details?: Record<string, string>; // small heading: text
  link?: { label: string; href: string };
};

export const infoSections: { title: string; pages: InfoPage[] }[] = [
  {
    title: "Resources",
    pages: [
      {
        slug: "stores",
        title: "Find a Store",
        intro: "Wearun has no physical stores. Everything we make is on this site.",
        link: { label: "Shop all", href: "/shop" },
      },
      {
        slug: "membership",
        title: "Membership",
        intro: "Accounts are not open yet. You can look at everything without one.",
      },
      {
        slug: "shoe-care",
        title: "Shoe Care",
        intro: "A few minutes after a wet run keeps a pair going for longer.",
        details: {
          Clean: "Take out the laces and insoles. Use a soft brush, cool water and a little mild soap.",
          Dry: "Let them dry in the open air, stuffed with paper. Keep them away from heaters and strong sun.",
          Rest: "Switch between two pairs if you run every day, so the foam has time to recover.",
        },
      },
    ],
  },
  {
    title: "Help",
    pages: [
      {
        slug: "help",
        title: "Get Help",
        intro: "Short answers to the questions people ask first.",
        details: {
          "Can I buy these shoes?": "No. Wearun is a made-up brand and this store is a portfolio project.",
          "How do I find a product?": "Use the search in the navbar, or pick a type such as Running or Training.",
          "Why does the shoe on the homepage not move?": "It needs 3D graphics. If your browser cannot show them, you see a picture instead.",
          "Who can I ask?": "The Ask button at the top. An AI answers there, with what is written on this site. It is not a person, and it can be wrong.",
        },
      },
      {
        slug: "shipping",
        title: "Shipping and Delivery",
        intro: "Nothing is shipped, because nothing here is for sale. You can fill a bag, but no order can be placed on this site.",
      },
      {
        slug: "returns",
        title: "Returns",
        intro: "There are no orders, so there is nothing to send back.",
      },
      {
        slug: "payment",
        title: "Payment Options",
        intro: "This site takes no payments and never asks for card details. The prices are only examples.",
      },
      {
        slug: "contact",
        title: "Contact Us",
        intro: "Found a mistake or have a question about the project? Open an issue on GitHub.",
        link: { label: "Wearun on GitHub", href: "https://github.com/hassanuwu/wearun/issues" },
      },
    ],
  },
  {
    title: "Company",
    pages: [
      {
        slug: "about",
        title: "About Wearun",
        intro: "Wearun is a fictional sneaker brand, made for people who run after dark.",
        details: {
          "The idea": "One shoe, shown properly. The Apex Runner opens the site, turns in 3D and comes apart so you can see how it is built.",
          "The project": "The site is a portfolio case study built with Next.js, Tailwind CSS, GSAP and React Three Fiber.",
        },
      },
      {
        slug: "careers",
        title: "Careers",
        intro: "There are no open jobs. Wearun is a project, not a company.",
      },
      {
        slug: "accessibility",
        title: "Accessibility",
        intro: "The site should work for everyone. This is what we do for that today.",
        details: {
          Motion: "If your device is set to reduce motion, the moving effects are toned down.",
          Keyboard: "The main menu opens with the Tab key and closes with Escape.",
          "Something not working?": "Tell us through the contact page.",
        },
        link: { label: "Contact us", href: "/info/contact" },
      },
    ],
  },
  {
    title: "Legal",
    pages: [
      {
        slug: "terms",
        title: "Terms of Service",
        intro: "By using this site you agree to these terms. They are short, because this is a portfolio project and not a real store.",
        details: {
          "No sales": "Products, prices and discounts are examples. Nothing on this site is an offer to sell, and no order can be placed.",
          "Using the site": "You are free to look around. Please do not try to break the site or disturb other visitors.",
          "Our work": "The Wearun name, logo and design were made for this project. Some photos and other materials belong to others and keep their own licenses.",
          "No guarantee": "The site is offered as it is. It can change, contain mistakes or go offline at any time.",
          Changes: "If these terms change, the new version appears on this page.",
        },
      },
      {
        slug: "privacy",
        title: "Privacy Policy",
        intro: "We do not ask for your name, email or payment details, and the site has no accounts.",
        details: {
          "Bag and favorites": "The products in your bag and your favorites are saved in your own browser. We never receive them. Remove them on the site, or clear your browser data.",
          "What you type": "The words you search for are put in the page address, so they can appear in your browser history and in the host's logs.",
          "The Ask button": "Your question and the last few before it go through our server to Groq, a company in the United States that runs the AI. We do not save them. Groq normally does not keep them either, but it can store them for up to 30 days to fix errors or stop abuse. Please leave out personal details.",
          Hosting: "The site runs on Vercel. Like any web host, it can process technical data such as your IP address and browser type to deliver the pages and keep them safe.",
          "Tracking and ads": "We add no analytics, no ads and no tracking.",
        },
      },
      {
        slug: "cookies",
        title: "Cookies",
        intro: "Wearun sets no cookies of its own. Your bag and favorites are saved in your browser's own storage, and only there.",
      },
    ],
  },
];

export const infoPages = infoSections.flatMap(({ pages }) => pages);
