# Helper City conventions

This is the City of Helper, Utah's public website: Next.js 16 App Router, Sanity, plain JavaScript and global SCSS. The design is by Stasia Lutova (New Apology). The code style follows the CB Works principles, adapted for Next.js and Sanity.

## Read first

- **Before changing any UI, read [docs/figma-fidelity.md](docs/figma-fidelity.md).** It is the single source of truth for the Figma page map, the fidelity rules, the tokens and type styles, the deliberate differences from Figma and the open questions. Work from it, not from memory or from another page.
- For every visual value, that doc wins over this file. If older code in the repo disagrees with this file, follow this file.
- Next 16 changed some APIs. Read `node_modules/next/dist/docs` before writing routing, caching or metadata code, as AGENTS.md says.
- Figma is read-only. Never edit the Figma file. If something in it needs changing, tell me.

## Commands

- `npm run dev`: start the dev server.
- `npm run lint` and `npm run build`: run both after each component or page.
- `npm run clean`: delete `.next`.
- `npx sanity exec scripts/seed/index.js --with-user-token`: run the seed. Ask before running it against the dataset.

## Principles (non-negotiable)

- Code must be simple and readable. Keep it DRY, but not at the cost of simplicity.
- Write as little code as possible. If a line isn't needed to achieve the design, delete it.
- **Keep every file to about 100 lines or fewer.** `_global.scss`, `_tokens.scss`, `src/sanity/lib/queries.js` and the content files in `scripts/seed/` are the exceptions.
- When a simpler implementation becomes available, replace the old one.
- If a simple solution isn't obvious, stop and ask.
- The site must be accessible, fast, easy for city staff to edit and free of bugs. Animation comes last.

## Top rules

1. **Lay out with utility classes first.** `_global.scss` handles most layout (`flex flex-col gap-20 align-center space-between pos-rel ratio-16-9 m-hide m-flex-col`). A component gets its own partial only when that reduces total code. If a utility is missing, add it to `_global.scss`. Use flex for one-dimensional layouts and grid for two-dimensional ones.
2. **Desktop-first, with one breakpoint:** `@media (max-width: 768px)`, nested last inside its selector. Mobile utilities use the `m-` prefix. Add another breakpoint only when the design breaks without it (the handoff tests 1728, 1280, 1024, 768, 390 and 320px). During the fidelity pass, don't change how the layout behaves between 1728 and 393 (rule 11 in the doc).
3. **Build desktop first, then mobile, then animation.** Never change desktop while working on mobile.
4. **A page is its fetch plus a list of components.** No logic or markup beyond that in `page.js`.
5. **Components are self-contained.** Each can be deleted without breaking anything else, apart from shared pieces like `linkCard.js`.
6. **Use server components by default.** Add `'use client'` only to small interactive pieces (the mobile menu, the search filter, a carousel, smooth scroll, the page fade, the sal init), and keep the client code small.
7. **All visible copy, images and links come from Sanity.** Don't hard-code content. The only exception is accessibility text that isn't visible in the design, such as the skip link and button aria-labels. Short UI labels such as "Search" and "Menu" can also live in code.
8. **Use real headings.** Unlike CB Works and the Figma layers, use `<h1>`–`<h3>` with type classes (`<h2 className='hc-section'>`). Each page has one `h1`, and headings go in order. Body text goes in `<p>`.
9. **Plain JavaScript, formatted with Prettier:** 4-space indent, no semicolons, single quotes in JSX, long single-line JSX. An element with a single child stays on one line. No TypeScript and no prop-types. Keep the existing ESLint config and don't add rules.
10. **No code comments.** The only exception is the SCSS partial banner. Explain things in chat.

## Project structure

```
src/
  app/            routes mirror the nav; layout.js loads fonts, site.scss, header, footer, skip link
  components/     camelCase.js, one component per file, no folders or index barrels
  styles/         site.scss + _partial.scss (camelCase, e.g. _linkCard.scss)
  sanity/         schemaTypes/, structure.js, lib/ (client, queries, fetch, image, resolveHref)
public/icons/     SVG icons named to match iconOptions
scripts/seed/     index.js runs one file per singleton and collection; images/ holds the placeholder photos
docs/             figma-fidelity.md, the Figma source of truth
```

- Name components clearly: `header`, `footer`, `breadcrumbs`, `pageHero`, `contactCta`, `tileSection`, `cardImageSection`, `linkListSection`, `callout`, `linkCard`, `cmsLink`, `sanityImage`, `blockContent`, `icon`.
- Section components map one-to-one to the Sanity objects with the same names.

## Sanity data

- Queries live only in `src/sanity/lib/queries.js`, using `defineQuery`. Pages fetch through one `sanityFetch` helper in `lib/fetch.js`.
- Caching uses Next 16 Cache Components (`'use cache'` plus `cacheTag` by document type). A Sanity webhook calls `/api/revalidate`, which runs `revalidateTag`. Check the Next docs before writing this.
- Fetch `siteSettings` (nav, footer, default contact CTA) once in `layout.js`.
- **Metadata:** every page exports `generateMetadata` that runs the page's own query (same tags and params, so the cache shares it) and returns `seoMetadata(page?.seo)` from `lib/metadata.js`. The query's `seo()` fragment does the fallbacks: `seo.title` → `title`, `seo.description` → `description`, `seo.image` → the hero image.
- **Links:** build every href with `resolveHref(doc)` in `lib/resolveHref.js`. Breadcrumbs, search and the active nav item all come from the document's `section`. Render all links through `cmsLink.js`, which uses `next/link` for internal links and `<a>` for external ones.
- **Images:** `sanityImage.js` wraps `next/image` (`fill` + `sizes`) in an aspect-ratio container (`pos-rel ratio-… overflow`). The URL comes from `urlFor` in `lib/image.js`, `object-position` comes from the hotspot, and alt text comes from the field. `cdn.sanity.io` is listed in `images.remotePatterns`. Icons and logos are local SVGs.
- **Rich text:** use `@portabletext/react` with a small components map in `blockContent.js`.
- **Empty fields:** when an optional field is empty, render nothing. Never crash on `null`.
- **Schema:** keep the existing model. If a design needs a new field, add it to the schema in the same task and say so. Field titles are plain English for city staff, with no descriptions.
- Unknown slugs return `<NotFound />` from the page instead of calling `notFound()`, because `notFound()` server-renders an empty body under Next 16 (with or without Cache Components). Recheck this when upgrading Next.

## SCSS

- `src/styles/site.scss` is a list of `@use` lines, imported once in `src/app/layout.js`. When you add a partial, add its `@use` line.
- **Tokens:** `_tokens.scss` holds the tokens (`--hc-color-*`, `--hc-space-*`, `--hc-font-*`, radii, containers). Their names, values and Figma sources are listed in the doc. Always use `var(--hc-…)`, never a raw hex or px value that already has a token.
- **Type:** `_type.scss` holds the type styles (`.hc-display`, `.hc-heading`, `.hc-statement`, `.hc-section`, `.hc-subhead`, `.hc-title`, `.hc-title-24`, `.hc-title-20`, `.hc-banner-title`, `.hc-caps`, `.hc-body-30`, `.hc-body`, `.hc-lead`, `.hc-small`, `.hc-eyebrow`, `.hc-utility`, `.hc-button`, `.hc-search-input`), with each mobile size nested inside its class. The doc maps each one to its Figma style. The minimum font size is 12px.
- **Containers:** `.hc-wide` (1668px) and `.hc-focused` (1108px).
- **Values:** follow rules 4 and 13 in the doc. If a value has no token, use the Figma node's value and mention it.
- Write in tree format, nest at most 2 levels, and put `@media` last. Every partial starts with a banner (`/*---- ## Name Styling ----*/`).
- Class names: kebab-case (`link-card`), `--` for variants (`button--primary`), plain words for states (`.open`).
- Transition only `opacity`, `transform`, `color`, `background-color` or `border-color`, with `ease`. Never use `all` or `cubic-bezier()`.
- Nothing may cause horizontal scroll at 320px wide.

## Fonts

- Montagu Slab and Inter load through `next/font/google`, as CSS variables that feed `--hc-font-editorial` and `--hc-font-utility`.
- Montagu Slab loads with `axes: ['opsz']`. Figma sets its optical size to the font size, and browsers do the same once the axis is loaded. Without it every size renders with the 144pt cut, 6–10% narrower than Figma. Never set `font-optical-sizing: none`.
- FOSS Modern (the body font) is not in the repo yet. The files are on their way. Keep the `--hc-font-body` stack and don't substitute another font. When the files arrive, add them with `next/font/local` in `src/app/fonts/` and follow the steps under "Fonts" in the doc. Until the font loads, rule 14 in the doc applies.

## Accessibility (WCAG 2.2 AA)

"The handoff" below is the board "04 Developer handoff" (`158:4122`) on the Figma file's Design System page (`145:6226`).

- Use landmarks (`header`, `nav`, `main`, `footer`) and add a skip-to-content link.
- Active nav items get `aria-current='page'`. Breadcrumbs go in `<nav aria-label='Breadcrumb'>`.
- Style `:focus-visible` as the handoff specifies (2px outline, 4px offset). Never remove outlines.
- Touch targets are at least 24×24px (WCAG 2.2 AA), 44×44px where the design allows.
- Meaningful images get alt text from Sanity. Decorative images get `alt=''`.
- Mark external links visually as the design does, and give screen readers the same information.
- Phone numbers are `tel:` links, and addresses go in `<address>`.
- Text over photos gets a backing, as in the handoff.
- Respect `prefers-reduced-motion`.

## Differences from Figma

Figma wins unless there is an accessibility or functional reason. A hover, placeholder or note color that drops text below WCAG AA contrast counts as a reason: this is a city government site, so AA contrast is a requirement.

The doc's "Deliberate differences from Figma" table lists every place the build departs from Figma on purpose, with a status. Don't change a "Keep" row to match Figma. Leave a "Pending comparison" row's code exactly as it is until I answer. Leave anything marked "Ask the designer" or "Known exception" as it is until it's resolved, and don't treat it as a precedent.

## Motion

- Every page has the CB Works set: Lenis smooth scroll, a page fade and sal reveals. Hover and focus transitions are done in CSS.
- **Lenis:** `ReactLenis root` goes in the `(site)` layout only, never the Studio. The skip link, anchor links and keyboard scrolling must still work with it.
  Under `prefers-reduced-motion` Lenis isn't mounted at all, because its own reduced-motion option still takes over the mouse wheel.
- **Page fade:** 650ms `ease` on opacity.
- **Reveals:** `className='fade--in' data-sal`, with `delay-100` to stagger.
  A reveal that contains focus shows immediately (`:focus-within`), so a focus ring is never hidden while it waits to fade in.
- All of it turns off under `prefers-reduced-motion`.
- Content stays visible with JavaScript off. Hide elements only once sal has initialised.
- **Carousels** (the Home hero, the gallery and "Why Helper") use Swiper (`swiper/react`) with the Navigation, Pagination, Keyboard and A11y modules, and no autoplay. Use Embla only for autoplay or smooth-scrolling strips.

## Seed content

- `scripts/seed/index.js` runs with `npx sanity exec scripts/seed/index.js --with-user-token`. It uses `createOrReplace` with fixed IDs, so it can run again on an unedited dataset.
- Never re-run the seed after the city starts editing: `createOrReplace` overwrites their changes.
- Copy text exactly from the Figma frames. No lorem ipsum, and no invented facts: if a phone number, address, URL or date isn't in Figma, leave it empty and list it.
- Images: upload Figma exports as placeholders, and list them so they can be swapped for Stasia's originals.
- Ask before running the seed script against the dataset.

## Checking your work

After each component or page:

1. Open it in a browser (Playwright or Chrome) at 1728px and 393px and take screenshots.
2. Compare the screenshots against the Figma frame, one section at a time (`get_screenshot`, rule 2 in the doc). Fix any differences in spacing, type and color before calling it done.
3. Tab through the page to check focus order, focus styles and the skip link.
4. Run `npm run lint` and `npm run build`.

## Workflow

1. Tokens, type and global utilities
2. Layout, header, footer, contact CTA and the section components
3. Seed script
4. Pages, starting with Services and leaving Home for last. Do desktop, then mobile, for each page.
5. Animation
6. Commit only when I ask.

## Handover checklist

- [ ] All links work, with no `#` placeholders
- [ ] Each page matches Figma at 1728px and 393px, and doesn't break at 1280, 1024, 768 or 320px
- [ ] Every item in the handoff's "Implementation acceptance" section (`158:4122`) is checked, except where docs/figma-fidelity.md overrides it
- [ ] With reduced motion on, nothing animates. With JavaScript off, all content is visible
- [ ] Keyboard, focus and heading-order checks pass, and Lighthouse accessibility shows no errors
- [ ] Every page can be edited in the Studio, and its fields are clearly labelled
- [ ] SEO: page titles, descriptions, share image, favicon, sitemap and robots
- [ ] The 404 page works
- [ ] FOSS Modern is loaded, and the placeholder photos are replaced with originals
- [ ] The Sanity webhook revalidates the site
- [ ] Tested in Chrome, in Safari and on a phone
- [ ] A Studio walkthrough is recorded for the city

## Don't

- Don't write files over about 100 lines, put logic in pages, or keep dead code.
- Don't hard-code copy, invent content, or substitute fonts.
- Don't use `.module.scss`, Tailwind, CSS-in-JS, `@import`, SCSS maps, loops or mixins.
- Don't merge or normalize Figma values, and don't use raw values that already have a token. Rounding fractional Figma values is fine (rule 13 in the doc).
- Don't nest SCSS more than 2 levels deep, put `@media` anywhere but last, use `transition: all` or use `cubic-bezier()`.
- Don't use TypeScript, prop-types, context or state libraries.
- Don't add `'use client'` to a whole page.
- Don't use `<p>` in place of headings (the alert title is the one exception), remove focus outlines, or autoplay a Swiper carousel.
- Don't change anything marked "Keep", "Pending comparison", "Ask the designer" or "Known exception" in the doc.
- Don't put credentials in code, commits or docs.
