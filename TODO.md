# Content TODOs

Everything below is a `todo(...)` placeholder (or a `src: null` image) in
[`content/projects.ts`](content/projects.ts).

- **In `npm run dev`** they render as dashed pink "TODO:" blocks.
- **In production builds** every field or section that is still a TODO is hidden.
  To preview them in a production build, set `NEXT_PUBLIC_SHOW_TODOS=true`.

## When a case study goes live

A project gets its `/work/<slug>` page **automatically** once three things are
real content: **problem**, **all process images**, and **outcome** (see
`hasCaseStudy` in `content/projects.ts`). Until then:

- the home card links straight to the project's first live link, in a new tab
  with an external-link icon;
- a project with no public link (Credisuarez) shows a non-clickable card;
- production builds don't generate the page, and it's left out of the sitemap
  and the previous/next links.

In `npm run dev` every draft case study is still reachable at `/work/<slug>`,
so you can fill it in and see the TODOs.

Status today: **no case study is complete yet**, so every card links to its live
site.

To fill one in, replace the `todo("…")` call with a string. For images, drop the
file in `public/work/<slug>/`, import it at the top of `content/projects.ts` and
set it as `src`. Next.js generates the blur placeholder automatically.

## Site-wide

- [ ] `public/resume.pdf`: every "Download résumé" link points to it (Andrés is adding it).

## Every project (all 5)

- [ ] Role (Dental Rush already has one)
- [ ] Timeline
- [ ] Tools
- [ ] The problem (2–3 sentences)
- [ ] Process images: wireframes, Figma design, iterations (3 images)
- [ ] Outcome / what shipped (no invented metrics)
- [ ] What I'd improve next

## Dirua · `/work/dirua`

- [ ] Problem: expand the supplied challenge ("making budgets, savings goals and
      multiple accounts feel simple on a phone") into 2–3 sentences
- [ ] Decision 1 image: chat / voice / receipt-photo logging screens
- [ ] Decision 2 image: draft → one-tap approval screen
- [ ] Decision 3 text: how budgets, goals and accounts stay simple on a phone
- [ ] Decision 3 image: budgets / savings goals / accounts screens
- [ ] Design system: describe the component library, or set `designSystem: null`
- [ ] Optional: English-language screens. The current cover and mobile shot are
      screenshots of the Spanish live site (captioned as such).

## Atlanta Trichology · `/work/atlanta-trichology`

- [ ] Decision 1 image: before / during / after case-study component
- [ ] Decision 2 image: swipeable root-causes guide
- [ ] Decision 3 image: photo-upload and questionnaire steps
- [ ] Design system: components shared by the site and the evaluation tool, or `null`

## Dental clinic websites & landing pages · `/work/dental-clinic-websites`

- [ ] Decision 1 image: the landing-page template's section library
- [ ] Decision 2 image: a landing-page wireframe
- [ ] Decision 3: title, text and image
- [ ] Design system: document the template's sections and components

## Credisuarez · `/work/credisuarez`

- [ ] Cover image: private app, so use an anonymized screen. Until then production
      shows a typographic cover with the project name.
- [ ] Decision 1 image: receipt printing flow
- [ ] Decision 2 image: payment schedule / SMS reminder screen
- [ ] Decision 3 text: what the AI assistant does for staff
- [ ] Decision 3 image: AI assistant screen
- [ ] Design system: describe components used, or `null`

## Dental Rush · `/work/dental-rush`

- [ ] Decision 1 image: QR entry point / waiting-room context
- [ ] Decision 2 image: game-loop diagram or gameplay
- [ ] Decision 3 text: character and environment design choices
- [ ] Decision 3 image: character / environment sheets
- [ ] Outcome: status of the in-development project
