# Krumbs 🍪

Bilingual (Arabic / English) marketing website for **Krumbs**, a Kuwait-based bakery selling premium cookies and custom cakes. Customers browse the products and order directly through WhatsApp.

**Live:** https://krumbskw.com

| Desktop (Arabic)                            | Mobile (English)                          |
| ------------------------------------------- | ----------------------------------------- |
| ![Desktop](docs/screenshots/desktop-ar.png) | ![Mobile](docs/screenshots/mobile-en.png) |

## Highlights

- **True bilingual routing**: Arabic is the default at `/` (`<html lang="ar" dir="rtl">`) and English lives at `/en` (`lang="en" dir="ltr"`). Each language has its own root layout, so the document language and direction are correct for browsers and screen readers.
- **One page component, two languages**: every string and per-language style (fonts, sizes, hand-placed badges) lives in a typed content file, `lib/content.ts`. The `Content` interface makes the compiler fail if a translation is missing.
- **SEO**: per-language metadata, canonical and `hreflang` alternates, Open Graph tags, `sitemap.xml` and `robots.txt`, all generated with the Next.js Metadata API.
- **WhatsApp ordering**: every call to action opens a WhatsApp order link, and each product card pre-fills a message with the product name.
- **Responsive**: separate hero artwork and layouts for mobile and desktop, plus a collapsible mobile menu.
- **Performance**: `next/image`, `next/font` (Playpen Sans Arabic, Poppins and a local display font), a compressed H.264 video, and static prerendering of both pages.
- **React Compiler** enabled for automatic memoization.

## Tech stack

| Area       | Choice                                                                                                  |
| ---------- | ------------------------------------------------------------------------------------------------------- |
| Framework  | [Next.js 16](https://nextjs.org) (App Router, static prerender)                                         |
| Language   | TypeScript                                                                                              |
| UI         | React 19, [Tailwind CSS v4](https://tailwindcss.com)                                                    |
| Components | shadcn-style `Button` (Radix Slot + class-variance-authority), [lucide-react](https://lucide.dev) icons |
| Tooling    | ESLint 9, React Compiler                                                                                |

## Getting started

Requires Node.js 20 or later.

```bash
git clone https://github.com/ahmed96-sudo/KrumbsKW.git
cd KrumbsKW
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for Arabic or [http://localhost:3000/en](http://localhost:3000/en) for English.

| Command         | Description                |
| --------------- | -------------------------- |
| `npm run dev`   | Start the dev server       |
| `npm run build` | Create a production build  |
| `npm start`     | Serve the production build |
| `npm run lint`  | Run ESLint                 |

## Project structure

```
app/
├── (ar)/             # Arabic root layout + page  → /
├── (en)/en/          # English root layout + page → /en
├── sitemap.ts        # sitemap.xml with hreflang alternates
├── robots.ts         # robots.txt
└── globals.css       # Tailwind setup, theme tokens, marquee animations
components/
├── Home.tsx          # Assembles the page from sections
├── PageShell.tsx     # <html>/<body> + per-language metadata
├── LanguageSwitch.tsx
├── sections/         # Navbar, Hero, About, Products, Feature, Instagram,
│                     # Testimonials, Team, Footer
└── ui/button.tsx
lib/
├── content.ts        # All copy + per-language styling (typed)
├── fonts.ts          # Font setup, per language
└── site.ts           # Locale type, site URL, WhatsApp/Instagram links
public/               # Images, video and fonts
```

### Adding or editing content

Edit `lib/content.ts`. Text, testimonials, product lists and the per-language style tokens are all in one place, so a copy change never touches a component.

## Deployment

Runs on any Node host or on Vercel. On a VPS:

```bash
npm run build
npm start        # serves on port 3000; put Nginx or Caddy in front
```

## License

All rights reserved. The Krumbs name, logo, photography and artwork belong to Krumbs and may not be reused. The source code is shared for portfolio purposes.
