# Andrés Giraldo · Portfolio

Personal portfolio: UI/UX & Product Designer.

Next.js (App Router) · TypeScript · Tailwind CSS v4 · shadcn/ui · next-themes · Lucide.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000 (TODO placeholders visible)
npm run build   # production build (TODO placeholders hidden)
npm run lint
```

## Where things live

| What | Where |
| --- | --- |
| Design tokens (color, type scale, spacing, motion) | `app/globals.css` (`:root`, `.dark`, `@theme`) |
| Token values for OG image / theme-color | `lib/tokens.ts` (mirror of globals.css) |
| Site copy, skills, education, links | `content/site.ts` |
| Projects and case studies | `content/projects.ts` |
| Project images | `public/work/<slug>/` |
| Case study template | `app/work/[slug]/page.tsx` |
| Unfilled content | `TODO.md` |

### Add a project

1. Put images in `public/work/<slug>/`.
2. Add an entry to the `projects` array in `content/projects.ts`. Use `todo("…")`
   for anything you don't have yet.
3. The home grid, the `/work/<slug>` page, prev/next links and the sitemap update
   automatically.
