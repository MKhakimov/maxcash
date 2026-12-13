# maxcash

Landing page for **maxcash**, a fictional financial analytics service for marketplace sellers.
Built as a portfolio project to demonstrate production-grade frontend work with Astro.

**Live demo:** [maxcash-ruddy.vercel.app](https://maxcash-ruddy.vercel.app)

> maxcash is not a real company. All names, prices, case studies and contacts are fictional,
> and every form on the site runs in demo mode — nothing is sent anywhere.

## Stack

- [Astro 5](https://astro.build) — static site generation, zero JS by default
- TypeScript (strict)
- Scoped CSS with custom properties as design tokens
- Content collections for the blog, RSS and sitemap
- Deployed on Vercel

## Highlights

- Component-based sections with typed props and content kept in `src/content`
- Accessible tabs (ARIA roles, roving tabindex, arrow-key navigation)
- Native `<dialog>` modals and `<details>` accordions with CSS transitions
- Optimised images via `astro:assets`, self-hosted Geist font
- Responsive layout from mobile to wide desktop

## Getting started

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # production build into dist/
pnpm preview   # preview the build
pnpm astro check
```

## Project structure

```text
src/
├── components/   # reusable UI: Button, Heading, Modal, Logo, Icon…
├── sections/     # landing page sections
├── content/      # blog posts and section data (plans, FAQ, cases, features)
├── layouts/
├── pages/        # index, articles/[slug], privacy policy, RSS
├── scripts/      # small client-side helpers
└── styles/
```

## Credits

- Photos from [Unsplash](https://unsplash.com) under the Unsplash License.
- Font: [Geist](https://vercel.com/font) by Vercel, SIL Open Font License.
