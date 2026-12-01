---
name: helper-city-conventions
description: Use when building or editing the Helper City website (Next.js 16 App Router + Sanity, plain JavaScript, global SCSS). Covers pages, components, SCSS, Sanity data, accessibility, seed content and checking work against Figma.
---
 
# Helper City conventions
 
This is the City of Helper, Utah's public website. The design is by Stasia Lutova (New Apology). The code style follows the CB Works principles, adapted for Next.js and Sanity. If this file and the Clean Pages for Dev frames disagree on a visual value, follow the frames, except for the items under "Intentional differences from Figma". If older code in the repo disagrees with this file, follow this file.
 
## Sources of truth
 
- Figma: https://www.figma.com/design/GLFM4mK9nyxdPs0AwfocPF/Helper-city--Copy-
  - **Clean Pages for Dev** (`174:27341`): every page, at desktop (1728px) and iPhone size. These frames win for every visual value: colour, size, spacing, line-height, letter-spacing, radius and border.
  - **Design System** (`145:6226`), especially **04 Developer handoff** (`158:4122`). Use it only for what the frames don't show: states, focus and accessibility.
- If frames disagree, each page's own desktop frame wins on desktop and its mobile frame wins on mobile.
- If a frame uses a detached copy that differs from the component library (`158:3563`), follow the component.
- Read the Figma node with the Figma MCP before you build from it. Don't build from memory or from another page.
- Next 16 changed some APIs. Read `node_modules/next/dist/docs` before writing routing, caching or metadata code, as AGENTS.md says.
## Principles (non-negotiable)
 
- Code must be simple and readable. Keep it DRY, but not at the cost of simplicity.
- Write as little code as possible. If a line isn't needed to achieve the design, delete it.
- **Keep every file to about 100 lines or fewer.** `_global.scss`, `_tokens.scss`, `src/sanity/lib/queries.js` and the content files in `scripts/seed/` are the exceptions.
- When a simpler implementation becomes available, replace the old one.
- If a simple solution isn't obvious, stop and ask.
- The site must be accessible, fast, easy for city staff to edit and free of bugs. Animation comes last.
## Top rules
 
1. **Lay out with utility classes first.** `_global.scss` handles most layout (`flex flex-col gap-20 align-center space-between pos-rel ratio-16-9 m-hide m-flex-col`). A component gets its own partial only when that reduces total code. If a utility is missing, add it to `_global.scss`. Use flex for one-dimensional layouts and grid for two-dimensional ones.
2. **Desktop-first, with one breakpoint:** `@media (max-width: 768px)`, nested last inside its selector. Mobile utilities use the `m-` prefix. Add another breakpoint only when the design breaks without it (the handoff tests 1728, 1280, 1024, 768, 390 and 320px).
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
scripts/seed/      index.js runs one file per singleton and collection; images/ holds the placeholder photos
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
- **Tokens:** `_tokens.scss` holds the values the frames use (`--hc-color-*`, `--hc-space-*`, `--hc-font-*`, radii, containers). The one red is `#8c352b`. Always use `var(--hc-…)`, never a raw hex or px value that already has a token.
- **Type:** `_type.scss` holds the frames' type styles (`.hc-display`, `.hc-heading`, `.hc-statement`, `.hc-section`, `.hc-subhead`, `.hc-title`, `.hc-banner-title`, `.hc-caps`, `.hc-body`, `.hc-lead`, `.hc-small`, `.hc-eyebrow`, `.hc-utility`, `.hc-button`, `.hc-search-input`), with each mobile size nested inside its class. The minimum font size is 12px.
- **Containers:** `.hc-wide` (1668px) and `.hc-focused` (1108px).
- **Values:** use the exact Figma value. Don't round. If a value has no token, use the Figma value and mention it.
- Write in tree format, nest at most 2 levels, and put `@media` last. Every partial starts with a banner (`/*---- ## Name Styling ----*/`).
- Class names: kebab-case (`link-card`), `--` for variants (`button--primary`), plain words for states (`.open`).
- Transition only `opacity`, `transform`, `color`, `background-color` or `border-color`, with `ease`. Never use `all` or `cubic-bezier()`.
- Nothing may cause horizontal scroll at 320px wide.
## Fonts
 
- Montagu Slab and Inter load through `next/font/google`, as CSS variables that feed `--hc-font-editorial` and `--hc-font-utility`.
- Montagu Slab loads with `axes: ['opsz']`. Figma sets its optical size to the font size, and browsers do the same once the axis is loaded. Without it every size renders with the 144pt cut, 6–10% narrower than Figma. Never set `font-optical-sizing: none`.
- FOSS Modern (the body font) is still pending from Stasia. Keep the handoff's `--hc-font-body` stack. When the files arrive, add them with `next/font/local` in `src/app/fonts/`. Don't substitute another font.
## Accessibility (WCAG 2.2 AA)
 
- Use landmarks (`header`, `nav`, `main`, `footer`) and add a skip-to-content link.
- Active nav items get `aria-current='page'`. Breadcrumbs go in `<nav aria-label='Breadcrumb'>`.
- Style `:focus-visible` as the handoff specifies (2px outline, 4px offset). Never remove outlines.
- Touch targets are at least 24×24px (WCAG 2.2 AA), 44×44px where the design allows.
- Meaningful images get alt text from Sanity. Decorative images get `alt=''`.
- Mark external links visually as the design does, and give screen readers the same information.
- Phone numbers are `tel:` links, and addresses go in `<address>`.
- Text over photos gets a backing, as in the handoff.
- Respect `prefers-reduced-motion`.
## Intentional differences from Figma
 
These are deliberate. Never change them to match Figma.
 
- Semantic `<h1>`–`<h3>` headings.
- Text links and cards underline on hover, instead of the 70% fade.
- Buttons darken or fill on hover, instead of the 70% fade, which fails contrast.
- Inactive photo cards get an 80% rust backing (`--hc-color-content` at 80%), not Figma's 25%.
- Inactive photo-card text stays full colour and 16px, not Figma's 50% and 14px. This keeps contrast, and nothing changes size when a card becomes active.
- The active photo card's arrow is a solid paper circle with a rust arrow, not Figma's translucent one. It's a second cue besides the 100% vs 80% backing.
- The search placeholder is accent-coloured (`--hc-color-accent`), not Figma's stone.
- The hero page numbers sit on a rust panel (`--hc-color-content` at 80%). Only the hero has it.
- The Why Helper page numbers sit on the paper caption card at full strength. Only the rule marks the current one, with no fade on the others.
- The payment note uses the eyebrow style (`.hc-eyebrow`, in the content colour), not Figma's stone.
- Phone numbers are `tel:` links.
- The alert title is a `<p>`.
- The alert has no close button.
- The mobile search field stays at 16px, not Figma's 14px, so iOS doesn't zoom.
- The search filter chips include "City information", which Figma omits, so those five pages can be filtered.
- The search filter chips stay on mobile, though Figma's mobile frame has none, so phone users can filter.
- The gallery arrows and the hero page numbers stay on mobile. Figma has neither, but swipe alone isn't accessible.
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
1. Open it in a browser (Playwright or Chrome) at 1728px and 390px and take screenshots.
2. Compare the screenshots against the Figma frame (`get_screenshot`). Fix any differences in spacing, type and color before calling it done.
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
- [ ] Each page matches Figma at 1728px and 390px, and doesn't break at 1280, 1024, 768 or 320px
- [ ] Every item in the handoff's "Implementation acceptance" section (`158:4122`) is checked, except where the frames or the intentional differences override it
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
- Don't round or merge Figma values, and don't use raw values that already have a token.
- Don't nest SCSS more than 2 levels deep, put `@media` anywhere but last, use `transition: all` or use `cubic-bezier()`.
- Don't use TypeScript, prop-types, context or state libraries.
- Don't add `'use client'` to a whole page.
- Don't use `<p>` in place of headings (the alert title is the one exception), remove focus outlines, or autoplay a Swiper carousel.
- Don't revert anything under "Intentional differences from Figma".
- Don't put credentials in code, commits or docs.

- Figma is read-only. Never edit the Figma file; if something in it needs changing, tell me.