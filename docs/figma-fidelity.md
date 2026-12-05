# Figma fidelity: source of truth

Read this before touching any UI. It records what the Figma file says, so every session works from the same facts instead of re-deriving or guessing them.

- Figma file key: `GLFM4mK9nyxdPs0AwfocPF`
- Page: "Clean Pages for Dev" (node `174:27341`)
- Last verified against Figma: 2026-12-05 (independent re-measure of all ten pages at 1728 and 393)
- Figma is read-only. Never edit the file.

Anything marked **Verified** was checked against a Figma node on the date above. Anything still marked **Open** under [Open questions](#open-questions), and anything marked **Pending comparison** under [Deliberate differences from Figma](#deliberate-differences-from-figma), is undecided: do not pick a side in code.

## Page map

Desktop frames are 1728 wide. Mobile frames are 393 wide.

| Page             | Desktop     | Mobile      |
| ---------------- | ----------- | ----------- |
| Home             | `183:29681` | `252:19570` |
| Services         | `252:19815` | `258:20015` |
| Government       | `238:8598`  | `266:3783`  |
| Community        | `238:13270` | `267:4068`  |
| Visit            | `238:15199` | `267:4471`  |
| Search           | `238:13421` | `268:4621`  |
| Contact          | `238:13616` | `272:5900`  |
| Payments         | `238:16469` | `274:6274`  |
| Community events | `238:16658` | `274:6488`  |
| Swimming pool    | `238:13903` | `274:6720`  |

## Interaction-state frames

Loose frames next to the pages are not pages. They appear to be interaction states. Use them as the reference for those states.

- Home `238:16913`, `238:16933`, `238:16953`: the three slides of the "Why Helper?" image slider
- Home `238:6362`, `238:16972`, `239:17011`, `240:1328`: the four states of the "Make yourself at home" panel
- Community `240:1369`, `240:1376`, `240:1383`, `240:1390`: four states of the same kind of panel
- Home `237:6351` is an image library, and `174:27828` is a copy of the hero cards

## Rules

1. **Figma is the source of truth.** Figma wins unless there is an accessibility or functional reason (see the standing rule under [Deliberate differences from Figma](#deliberate-differences-from-figma)). Don't improve, simplify or normalize the design. If the design looks inconsistent with itself, list it under [Open questions](#open-questions) instead of picking a side.
2. **Never pull a whole page with `get_design_context`.** Use `get_metadata` on the page frame to list its sections, then call `get_design_context` and `get_screenshot` one section at a time. If a response is truncated or comes back as metadata only, go one level deeper.
3. **The generated code from Figma is a reference for values, not code to paste.** Use the project's existing components and tokens.
4. **Every color, font size, line height, letter spacing, radius and spacing value must come from a Figma variable or the node's own properties.** No nearest-Tailwind-default substitutions. The spacing scale is 0, 3, 6, 10, 12, 14, 20, 24, 30, 60, 180. (**Verified:** `space/180` exists on five desktop frames. See [Spacing](#spacing).)
5. **Units. Verified** with `get_design_context` on Search desktop text nodes `238:13429`, `238:13442`, `I238:13443;158:3706` and the nav `238:13423`:
    - `letterSpacing` is a percent of the font size. `-5` on 64px renders as -3.2px, so write `-0.05em`. `1` on 12px renders as 0.12px, so write `0.01em`. Never read it as px.
    - `lineHeight` as a decimal (`1`, `1.04`, `1.1`, `1.2`) is a unitless multiplier. Write `line-height: 1.04`.
    - `lineHeight: 100` is **not** 100%. It is Figma's Auto line height. `get_design_context` returns `leading-[normal]` for these styles, so write `line-height: normal`. This applies to Label 14, Body Foss 30, Utility Inter 14 and Utility Inter 12.
6. **`color/brick` (`#8c352b`) and `surface/brand` (`#8f3626`) are two different tokens.** Keep both tokens (`text/primary` is also `#8f3626`). **Decided 2026-12-05:** until the designer answers question 3, render brick (`#8c352b`) everywhere, including the nodes Figma draws in `#8f3626`. Don't switch a node to `#8f3626` in a page pass. The Contact emergency panel stays as it is now, with a `surface/brand` background and a `text/primary` button label. Each page's list of `#8f3626` nodes is kept under [Open questions](#open-questions) (questions 3 and 17 to 24) so the second red can be applied later. See [Colors](#colors).
7. **Desktop layout facts:** 1728 frame, 30px page gutter (1668 content width), narrow content column 1108 wide and centered, nav 79 tall, the strip under the nav on interior pages 57 tall, page heading block 487 tall. The Home frame is 1718 wide, but its hero image and footer are 1728 wide and start at x = -5. On Home, treat the hero image's edges as the viewport edges for everything: viewport x = frame x + 5. The Home nav frame is also off (1717 wide), so use the nav on any other page as the reference.
8. **Mobile layout facts:** 393 frame. Each mobile frame contains an iOS "Status Bar/Pro" instance (59px). It is not part of the site. The mobile header frame is 121 tall including that status bar, so the real header is 62px. Subtract the status bar from every mobile y position. **Verified** on Contact mobile (`272:5900`): the status bar and header frame both start at y = -2.44, not 0, so site y = frame y - 56.56 there. Read the status bar's own y in each frame before subtracting. On that frame the content starts at site y = 52, 10px above the bottom of the 62px header.
9. **Ignore hidden layers** (for example "Vector 6", `183:29695`).
10. **Deliberate exception:** every full-bleed image hero (Home, Services, Government) is at least 100svh tall (`min-height: 100svh`) instead of the fixed Figma height (1052 desktop, 852 mobile). Decided 2026-12-04. Use `svh`, not `dvh` or `vh`: `dvh` resizes the hero when the mobile address bar hides and makes the page jump. The nav overlays the top of the hero. Content inside the hero is anchored to the bottom edges, not positioned from the top. On Services and Government the breadcrumb strip stays under the nav and the heading block sits at the bottom. The split heroes on the detail and Community events pages are not full-bleed, so this rule does not apply to them. On Home, on desktop, the cards block (607 x 509, `183:29712`) sits bottom-left and the small block (410 x 127, `183:29683`) sits bottom-right. The cards' content starts 30px from the left viewport edge, not 35. The frame draws the block 5px too far right.
11. **Only the 1728 and 393 widths have designs.** Don't change how the layout behaves between them in this pass. If matching either width requires that, stop and ask. **Amended 2026-12-04:** bug fixes between the two designed widths are allowed without asking, for example horizontal overflow. They must not change either designed width. Layout changes between the widths still need the owner's say.
12. **Text and images come from Sanity and may differ from the Figma copy.** That is not a bug. Compare layout, type and spacing.
13. **Tolerance:** font family, weight, size, line height, letter spacing and colors must match exactly. Positions and sizes within 1px. Figma has fractional values like 859.99 and 323.2. Round them, don't chase them.
14. **Until FOSS Modern loads, don't adjust spacing, widths or line breaks on anything set in FOSS Modern.** The site currently renders that text in a Helvetica fallback, so measuring against it means correcting for the wrong font. See [Fonts](#fonts).

## Measuring the site against Figma

**Verified** 2026-12-04 on Home (`183:29681`, `252:19570`) by measuring the running site in Chrome. These explain differences that are not bugs. Don't "fix" them.

- **Text boxes.** Figma adds no letter spacing after the last character of a line. Browsers do. So a Figma text box is one tracking unit wider than the browser's: "City services." (`183:29757`, 64px, `-0.05em`) is 414 in Figma and 410.28 in Chrome, and 410.28 + 3.2 = 413.48. The glyphs are identical: the ink is 406px wide in both. Compare ink or line breaks, not box widths. Centered tracked text sits up to half a tracking unit to the right in the browser (1.6px at 64px), and a line can fit in the browser that wraps in Figma.
- **Line heights.** Figma rounds each line's height to a whole pixel (64 x 1.04 = 66.56 becomes 67, 14 x 1.2 = 16.8 becomes 17). The browser keeps the fraction, so text blocks are up to 1px a line shorter on the site. Keep the unitless line height from the style.
- **Borders.** Chrome snaps `border` widths down to whole device pixels: 1.6px computes to 1px on a 1x screen and 1.5px on a 2x screen. Playwright's `deviceScaleFactor: 2` emulation still reports 1px, so measure 2x with `--force-device-scale-factor=2`. For that reason the outlines of buttons, service cards, the callout tiles and the nav action are inset box-shadows, not borders (`box-shadow: inset 0 0 0 var(--hc-rule-width) …`), since 2026-12-05. A shadow is not snapped, and it is drawn inside the box as Figma's strokes are, so the padding is Figma's own value. In forced-colors mode shadows are removed, so `_global.scss` gives those four a real 1px border there. Rules drawn as gradients (`--hc-rule-top`) are not snapped either. See open question 15.
- **Photos that fill a taller box.** A landscape photo in a box that is taller than the photo is scaled by height, so it needs more pixels than the box is wide. With `sizes='100vw'` the mobile image heroes loaded a 640px file and stretched it 3.6 times (measured 2026-12-04 on Services mobile: 393 x 238 natural in a 393 x 852 box). The heroes now use `sizes='max(100vw, 165vh)'` (165 is the hero photo's 1728 / 1051.64 proportion), and the 1668 / 860 photos that become 353 / 249.6 on mobile use `125vw` there. Check `naturalWidth` against the box when a photo looks soft.
- **Montagu Slab width.** With the optical size pinned at 144, "City services." measures 376.64px. That was the earlier "7 to 9% narrower" report. With the `opsz` axis loaded it is 410.28px. See "Fonts" in `CLAUDE.md`.

## Tokens

Merged from `get_variable_defs` on all 20 page frames in the page map. Code tokens live in `src/styles/_tokens.scss`. Type classes live in `src/styles/_type.scss`.

"All" means every desktop and mobile frame. "d" is desktop, "m" is mobile.

### Colors

| Figma variable    | Value     | Code token                   | Seen on                                                                  |
| ----------------- | --------- | ---------------------------- | ------------------------------------------------------------------------ |
| `color/paper`     | `#fffcf7` | `--hc-color-paper`           | All                                                                      |
| `color/cream`     | `#fbf6ea` | `--hc-color-cream`           | Home, Services, Government (d+m). Mobile only on the other seven pages    |
| `color/off-white` | `#fcfbf9` | `--hc-color-off-white`       | Home, Search (d+m)                                                       |
| `color/sand`      | `#f7efd8` | `--hc-color-sand`            | Visit d                                                                  |
| `color/stone`     | `#c4b3a9` | `--hc-color-stone`           | Home, Search, Payments (d+m)                                             |
| `color/yellow`    | `#ffd87e` | `--hc-color-yellow`          | Search d                                                                 |
| `color/orange`    | `#e06822` | `--hc-color-orange`          | Home (d+m)                                                               |
| `color/brick`     | `#8c352b` | `--hc-color-brick`           | All                                                                      |
| `surface/brand`   | `#8f3626` | `--hc-color-surface-brand`   | Home, Search, Contact (d+m)                                              |
| `text/primary`    | `#8f3626` | `--hc-color-text-primary`    | Every interior page except Services (d+m) and Government m. Not on Home  |
| `text/inverse`    | `#fffcf7` | `--hc-color-text-inverse`    | Services d, Visit d, Search d, Contact (d+m)                             |
| `background/page` | `#fbf6ea` | `--hc-color-background-page` | Desktop only: Community, Visit, Search, Contact, Payments, Events, Pool  |
| `surface/muted`   | `#f7efd8` | `--hc-color-surface-muted`   | Community events (d+m)                                                   |
| `Warm White`      | `#fffef8` | none                         | All mobile frames. It belongs to the iOS status bar, which is not the site |

Which red a node uses is not predictable from the page. **Verified** on Search desktop: the nav bar, page heading, search chips, Contact CTA and footer use `color/brick`. The breadcrumb, result category labels, result titles, result text and result rules use `text/primary`.

Older project tokens are kept as aliases so existing styles keep working. Prefer the Figma-named token for new or corrected code.

| Older token                  | Points to              |
| ---------------------------- | ---------------------- |
| `--hc-color-page`            | `--hc-color-cream`     |
| `--hc-color-surface`         | `--hc-color-paper`     |
| `--hc-color-content`         | `--hc-color-brick`     |
| `--hc-color-brand`           | `--hc-color-brick`     |
| `--hc-color-rule`            | `--hc-color-brick`     |
| `--hc-color-mark`            | `--hc-color-brick`     |
| `--hc-color-muted`           | `--hc-color-sand`      |
| `--hc-color-yellow-observed` | `--hc-color-yellow`    |
| `--hc-color-search-field`    | `--hc-color-off-white` |

`--hc-color-brand` is **not** Figma's `surface/brand`. It holds brick. **Verified** 2026-12-04: the Home welcome card (`174:24647` desktop, `252:18580` mobile) is `surface/brand` at 25%, so it now uses `--hc-color-surface-brand`. The nav bar (`_header.scss`) is brick, as verified above. **Verified** 2026-12-05: the Contact emergency panel (`238:13659` desktop, `274:6231` mobile) is `surface/brand`, and the label of its button is `text/primary`, so `.callout--split` now uses `--hc-color-surface-brand` and `.button--inverse` uses `--hc-color-text-primary`. The split layout is used only on Contact. `--hc-color-brand` is now used only by the nav bar.

These code tokens have no Figma variable. Each needs its value confirmed on the node that uses it, or a decision to keep it as a deliberate difference:

| Code token                 | Value       | Used in                                       |
| -------------------------- | ----------- | --------------------------------------------- |
| `--hc-color-content-hover` | `#6f2a1e`   | Button hover                                  |
| `--hc-color-accent`        | `#9c3900`   | Search placeholder, link card icon, payment note. **Verified** 2026-12-04 for the link card arrow: the circle in the link row and panel components (`158:4535`, `158:4536`) is `#9c3900` at 20% |
| `--hc-color-alert-orange`  | `#bd571b`   | Home alert background. A deliberate difference, row 20 |
| `--hc-color-alert-yellow`  | `#ffc146`   | Home alert, yellow tone                       |
| `--hc-color-inverse-rule`  | `#fffcf780` | Paper at 50%                                  |

### Spacing

| Figma variable | Value | Code token       | Seen on                                             |
| -------------- | ----- | ---------------- | --------------------------------------------------- |
| `space/0`      | 0     | write `0`        | All                                                 |
| `space/3`      | 3     | `--hc-space-3`   | All                                                 |
| `space/6`      | 6     | `--hc-space-6`   | All                                                 |
| `space/10`     | 10    | `--hc-space-10`  | All                                                 |
| `space/12`     | 12    | `--hc-space-12`  | All                                                 |
| `space/14`     | 14    | `--hc-space-14`  | All                                                 |
| `space/20`     | 20    | `--hc-space-20`  | All                                                 |
| `space/24`     | 24    | `--hc-space-24`  | Most frames                                         |
| `space/30`     | 30    | `--hc-space-30`  | All                                                 |
| `space/60`     | 60    | `--hc-space-60`  | All                                                 |
| `space/180`    | 180   | `--hc-space-180` | Desktop: Community, Visit, Search, Contact, Payments |

`--hc-space-90` exists in code but is not a Figma variable. Treat 90 as a raw node value until a node confirms it.

Figma also uses raw spacing values that are not variables. **Verified** examples: button padding 18px horizontal, search field padding 18px vertical, search submit padding 17px and 22px, nav utility action padding 6px top, 8px bottom, 12px horizontal. Use the node's value as is.

### Radii, borders and effects

Figma has no variables for these. They come from node properties. **Verified** so far:

| Value                     | Node                                   | Code                         |
| ------------------------- | -------------------------------------- | ---------------------------- |
| Radius 4                  | Nav bar                                | `--hc-radius-nav`            |
| Radius 47                 | Buttons                                | `--hc-radius-cta`            |
| Radius 22                 | Compact buttons (`158:4523`, `187:5319`) | `--hc-radius-cta`. At 34px tall both draw the same pill |
| Radius 16                 | Nav "Pay a utility bill"               | raw                          |
| Radius 29                 | Search field                           | raw                          |
| Radius 30                 | Search submit                          | raw                          |
| Radius 56                 | Search filter chips                    | raw                          |
| Border and rule 1.6       | Secondary button, rules, nav action    | `--hc-rule-width`            |
| Border 1.4                | Primary button                         | none. The stroke is the fill's own color (`174:26291`), so nothing is drawn. `--hc-cta-border-width` was removed on 2026-12-05 |
| Background blur 20        | Nav bar                                | `--hc-photo-backdrop-blur`   |

`--hc-radius-card` (10) and `--hc-radius-overlay` (20) are not yet verified against a node.

### Fonts

| Family       | Figma weights      | Status in the running site, checked 2026-12-04                                                                   |
| ------------ | ------------------ | ---------------------------------------------------------------------------------------------------------------- |
| Montagu Slab | 400 and 500        | Real webfont. Variable 100 to 700 with the optical size axis. 400 and 500 both render                            |
| Inter        | 700                | Real webfont. Variable 100 to 900. 700 renders                                                                   |
| FOSS Modern  | 700                | **Not loading.** No font file in the repo and no `@font-face`. Body text renders in the system fallback (Helvetica Bold on macOS) |

Every body, lead, small, nav and desktop breadcrumb text is FOSS Modern in Figma (the mobile breadcrumb is Inter, see [Type styles](#type-styles)), so nothing set in it can match until the font files are added. Do not substitute another font. Rule 14 applies until then.

When the FOSS Modern files are in the repo:

1. Add the `@font-face` (the project does this with `next/font/local` in `src/app/fonts/`) and feed it into `--hc-font-body`.
2. Confirm weight 700 renders as the real font, not a synthesized bold.
3. Re-check the computed `font-family` on body text and that the rendered font is FOSS Modern.
4. Update the table above. Only then measure spacing, widths and line breaks on FOSS Modern text.

### Type styles

Letter spacing is shown as Figma gives it (percent) and as CSS.

| Figma style                      | Family       | Weight | Size | Line height | Letter spacing | Code class                                              |
| -------------------------------- | ------------ | ------ | ---- | ----------- | -------------- | ------------------------------------------------------- |
| Display/Montagu Regular 96       | Montagu Slab | 400    | 96   | 1           | -6, `-0.06em`  | `.hc-display` (desktop)                                 |
| Display/Montagu Regular 64       | Montagu Slab | 400    | 64   | 1.04        | -5, `-0.05em`  | `.hc-statement` (desktop), `.hc-display` (mobile)       |
| Heading/Montagu Regular 48       | Montagu Slab | 400    | 48   | 1.1         | -6, `-0.06em`  | `.hc-section` (desktop)                                 |
| Heading/Montagu Regular 36       | Montagu Slab | 400    | 36   | 1.1         | -4, `-0.04em`  | `.hc-subhead`, `.hc-heading` and `.hc-statement` (mobile) |
| Heading/Montagu Regular 32       | Montagu Slab | 400    | 32   | 1.1         | -4, `-0.04em`  | `.hc-title` (desktop), `.hc-section` (mobile)           |
| Title/Montagu Regular 24         | Montagu Slab | 400    | 24   | 1.1         | -4, `-0.04em`  | `.hc-title-24`, `.hc-title` (mobile)                    |
| Title/Montagu Medium 20          | Montagu Slab | 500    | 20   | 1.1         | -2, `-0.02em`  | `.hc-title-20`                                          |
| Title/Montagu Medium 20 All Caps | Montagu Slab | 500    | 20   | 1.1         | 0              | `.hc-banner-title`                                      |
| Label/Montagu Medium 16          | Montagu Slab | 500    | 16   | 1.2         | 0              | `.hc-button`                                            |
| Label/Montagu Medium 14          | Montagu Slab | 500    | 14   | normal      | 0              | `.hc-button--compact`                                   |
| Montagu Medium 16 All Caps       | Montagu Slab | 500    | 16   | 1.2         | 1, `0.01em`    | `.hc-caps`                                              |
| Body/Foss 30                     | FOSS Modern  | 700    | 30   | normal      | -3, `-0.03em`  | `.hc-body-30`                                           |
| Body/Foss 20                     | FOSS Modern  | 700    | 20   | 1.2         | 0              | `.hc-lead` (desktop)                                    |
| Body/Foss 16                     | FOSS Modern  | 700    | 16   | 1.2         | 0              | `.hc-body`, `.hc-lead` (mobile)                         |
| Body/Foss 14                     | FOSS Modern  | 700    | 14   | 1.2         | 0              | `.hc-small`                                             |
| Utility/Inter Bold 14            | Inter        | 700    | 14   | normal      | 0              | `.hc-utility`                                           |
| Utility/Inter Bold 12            | Inter        | 700    | 12   | normal      | 1, `0.01em`    | `.hc-eyebrow`                                           |

Where each style appears, when it is not on every frame:

- Display 96: desktop only, on every interior page except Government and Search
- Heading 48: Home d, Services d, Government d, Community d, Contact (d+m), Events (d+m), Pool m
- Title Medium 20 and Label 14: Home only (d+m)
- Body Foss 30: every desktop frame, no mobile frame
- "Montagu Medium 16 All Caps" has no "Helper City/" prefix in Figma. It is the same style family.

These code classes have no matching Figma text style. Check each against the node it is used on before trusting it:

- `.hc-heading` on desktop (64 / 1.2 / `-0.06em`), used by the panel and plain callouts
- `.hc-display--loose` (line height 1.1 on desktop)
- `.hc-section--loose` (line height 1.2 on desktop)

Text in Figma that is not backed by a text style. Take values from the node. **Verified:**

| Text                           | Node                    | Values                                             |
| ------------------------------ | ----------------------- | -------------------------------------------------- |
| Search field placeholder       | `158:3661`              | Inter 700, 16, normal, `color/stone`. Matches `.hc-search-input` except the color |
| Mobile nav wordmark            | `252:17704`             | FOSS Modern 700, 24, normal, `-0.02em`             |
| Nav "Search" link, active page | `I238:13423;158:3593`   | FOSS Modern 700, 16, normal, `-0.02em`, underlined |
| Breadcrumb                     | `238:13620` desktop; `272:5903`, `267:4238`, `274:6724` mobile | Desktop is Body/Foss 14. Mobile is Utility/Inter Bold 12 (Inter 700, 12, normal, `0.01em`), and the strip is 55 tall. Built in `_breadcrumbs.scss`. **Verified** 2026-12-05 |
| Home hero page numbers         | `183:29687`             | Montagu Slab 500, 16, normal. The rule under each is a zero-height line, so its 1.6px stroke straddles the bottom edge. The "Why Helper?" numbers (`158:3760`) use Label 16 (1.2) with a 1.6px-tall rule |

Text boxes with their own width. **Verified:**

| Text           | Node                                  | Width                                                    |
| -------------- | ------------------------------------- | -------------------------------------------------------- |
| Home statement | `183:29705` desktop, `252:19577` mobile | 1104.95 desktop, 347.1 mobile (22.95 from each edge), not the 1108 and 353 columns. `.statement` in `_statement.scss` |

## Deliberate differences from Figma

**Standing rule, decided 2026-12-04:** Figma wins unless there is an accessibility or functional reason. A hover, placeholder or note color that drops text below WCAG AA contrast counts as a reason. This is a city government site, so AA contrast is a requirement, not a preference. Apply this to any new case, and add a row here when it produces a difference.

The earlier project rules listed the rows below as intentional and told sessions never to change them. That blanket rule no longer applies. Each one now has a status:

- **Keep:** it has an accessibility or functional reason, or it is a hover or focus style on an element with no Figma state frame. Don't change it to match Figma.
- **Match Figma:** the difference has been removed. The row stays as a record. "In part" means the row says what was taken from Figma and what was not.
- **Pending comparison:** the owner is choosing by eye from side-by-side screenshots. Leave the code exactly as it is until they answer. No row has this status at the moment.
- **Ask the designer:** decided for the build, and still to be raised with the designer. Leave the code as it is until the designer answers.
- **Known exception:** it matches Figma even though it fails the standing rule, because the owner chose it. Leave it alone until it is resolved, and do not read it as a precedent for any other case.

Rule 10 (the 100svh hero) is the one deliberate exception that came with this doc. It is not repeated here.

**Verified** about Figma's states: the component library (`158:3563`, "02 Component library") has Hover variants for the primary, secondary and compact buttons, the text link, the nav link, the service tile, the service link row, the service banner and the quick link. Every Hover variant opened (buttons `174:26271`, `174:26267`, `187:5321`; text link `187:7110`; nav link `174:25994`; link row `174:26870`; banner `183:29324`) is the default at 70% opacity. Focus and disabled states exist only as frames named "PROPOSED".

Contrast figures below are calculated from the token values with the WCAG formula. The ones marked "about" are approximate. WCAG AA needs 4.5:1 for this text.

| #   | Difference                                                                                                                                                                                | Where it lives                                                                                                            | Why, per the earlier rules                                                    | Status                                                                                                                                                      |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Real `<h1>` to `<h3>` headings with type classes, where Figma has plain text layers                                                                                                        | Every component, for example `src/components/pageHero.js`                                                                  | Not stated in the list. A separate rule required one `h1` per page and headings in order | **Keep.** Accessibility. No visual effect                                                                                                                    |
| 2   | Text links, nav links and link cards underline on hover. Figma's Hover variants fade to 70%                                                                                                | `.underline-hover` in `_global.scss`; `_linkCard.scss` L29 to L37                                                          | Not stated                                                                    | **Keep. Decided 2026-12-04.** The exception stands: brick text at 70% on cream is about 3.7:1, below AA |
| 3   | The same underline on elements that have no Figma state frame: nav wordmark, breadcrumbs, footer links and phone, search chips                                                             | `header.js`, `breadcrumbs.js`, `footer.js`, `searchForm.js`                                                                | Not stated                                                                    | **Keep.** No state frame exists. Revisit if row 2 changes, so links stay consistent                                                                          |
| 4   | Buttons darken (primary) or fill (secondary, outline) on hover. Figma's Hover variants fade to 70%                                                                                         | `_button.scss` L18 to L20, L26 to L29, L47 to L50, L56 to L59                                                              | "The 70% fade fails contrast"                                                 | **Keep.** Functional. At 70% the primary button is about 3.9:1 and the secondary about 3.7:1                                                                 |
| 5   | Inactive photo cards had an 80% brick backing. Figma uses 25% (Home state frames `238:6362`, `238:16972`, `239:17011`, `240:1328`) | `_cardPanel.scss` L42 to L43. On mobile they are solid, L53 to L55 | Not stated. A separate rule required a backing for text over photos | **Match Figma. Decided 2026-12-04 from side-by-side screenshots, built.** One decision with row 7. Inactive cards have the 25% backing on desktop. On mobile every card is solid brick, as in Figma. **Known exception to the standing rule. Ask the designer.** At 25% the inactive card text (paper, 16px) is not guaranteed AA on desktop: it is 1.5:1 over a white photo (calculated), and passes only over mid-tone or darker photos. The card photos come from Sanity, so this can't be predicted. The fallback is the previous 80% backing, which is 4.8:1 over a white photo. Leave it alone until this is resolved. It is not a precedent for other text over photos (row 9 went the other way for that reason) |
| 6   | Inactive photo-card text stays full color and 16px. Figma uses 50% and 14px                                                                                                                | `.link-card--banner` in `_cardPanel.scss` (no reduced style exists)                                                        | "Keeps contrast, and nothing changes size when a card becomes active"         | **Keep.** Functional                                                                                                                                        |
| 7   | The active photo card's arrow was a solid paper circle with a brick arrow. Figma's is translucent | `_cardPanel.scss` L44 to L46, and L56 to L58 for mobile | "A second cue besides the 100% vs 80% backing" | **Match Figma. Decided 2026-12-04 from side-by-side screenshots, built.** One decision with row 5. Every arrow is the translucent circle: 50% on inactive desktop cards, full strength on the active card and on mobile |
| 8   | The search placeholder is `--hc-color-accent` (`#9c3900`). Figma uses `color/stone` (`158:3661`, verified)                                                                                 | `_search.scss` L9 to L11                                                                                                   | Not stated                                                                    | **Keep. Decided 2026-12-04.** The exception stands: stone on off-white is about 2:1, below AA. The accent is about 6.8:1 |
| 9   | The hero page numbers sit on an 80% brick panel with blur. Figma has no backing behind them (`183:29684`, verified) | `_carousel.scss` L53 to L60 | Not stated. A separate rule required a backing for text over photos | **Keep. Decided 2026-12-04 from side-by-side screenshots.** Functional: hero photos come from Sanity and can't be predicted, so the backing guarantees legibility. Over a pure white photo the paper numbers are still 4.8:1 on the panel |
| 10  | Page numbers (hero and "Why Helper?"). Figma shows the other numbers at 30% opacity with a rule under every number (`158:4539`, `183:29683`, verified). The build takes Figma's structure but not its opacity on the numbers | `_carousel.scss` L26 to L36; `_whyHelper.scss` L30 to L32; the `<span>` in `carousel.js` L35 | Not stated | **Match Figma in part. Decided 2026-12-04 from side-by-side screenshots, built.** Every number has a rule, and the rules of the other numbers are at 30%, as in Figma. The numbers stay at a strength that passes AA on their background. "Why Helper?" (brick on the paper card): 77%, which is 4.5:1, where Figma's 30% is 1.7:1. Hero (paper on the row 9 panel): full strength, because over a white photo the most dimming that still gives 4.5:1 is 95%, which can't be seen. Hovering a number shows its rule at full strength |
| 11  | The payment note uses the eyebrow style in brick. Figma uses stone                                                                                                                         | `paymentOptions.js` L22                                                                                                    | Not stated                                                                    | **Keep. Decided 2026-12-04.** The exception stands: stone on paper is about 2:1, below AA |
| 12  | Phone numbers are `tel:` links                                                                                                                                                             | `telHref` in `src/sanity/lib/resolveHref.js`; `footer.js`, `cityHallCard.js`, `contactCta.js`                              | Not stated in the list. The accessibility rules require it                    | **Keep.** Functional                                                                                                                                        |
| 13  | The alert title is a `<p>`, not a heading | `homeHero.js` L24 | Not stated | **Keep.** Markup only, no visual effect. The alert comes before the page's `h1` |
| 14  | The alert had no close button. Figma shows a 28px close button at its top right (`252:17209` desktop, `272:4237` mobile, verified) | `homeAlert.js`, `_homeAlert.scss` | Not stated | **Match Figma. Decided 2026-12-04, built.** A real `<button>` labelled "Dismiss alert". Dismissal is remembered per alert in `localStorage`, keyed on the alert's title and text, so a new alert shows again. An inline script after the alert hides a dismissed one before the first paint, so returning visitors don't see it flash (the pattern in Next's "Preventing flash before hydration" guide) |
| 15  | The mobile search field stays at 16px. Figma uses 14px                                                                                                                                     | `.hc-search-input` in `_type.scss` (no mobile override)                                                                    | "So iOS doesn't zoom"                                                         | **Keep.** Functional                                                                                                                                        |
| 16  | The search filter chips include "City information". Figma has All, Services, Government, Community, Visit (`238:13433`, verified)                                                          | `SECTION_OPTIONS` in `src/sanity/schemaTypes/constants.js`; `searchForm.js` L8                                             | "So those five pages can be filtered"                                         | **Keep.** Functional                                                                                                                                        |
| 17  | The search filter chips stay on mobile. Figma's mobile frame has none                                                                                                                      | `searchForm.js` L14 to L22                                                                                                 | "So phone users can filter"                                                   | **Keep.** Functional                                                                                                                                        |
| 18  | The gallery arrows and the hero page numbers stay on mobile. Figma has neither | `carousel.js`; `_carousel.scss` L61 to L65; `_gallery.scss` L32 to L34 | "Swipe alone isn't accessible" | **Keep.** Functional |
| 19  | On mobile the alert title has 20px of right padding. Figma has none | `_homeAlert.scss` L23 | Added with the close button (row 14) | **Keep. Decided 2026-12-04.** Functional: a long first line can't run under the close button |
| 20  | The alert background is `--hc-color-alert-orange` (`#bd571b`). Figma uses `color/orange` (`#e06822`) with `color/paper` text and buttons (`252:17248`) | `_tokens.scss` L28; `_homeAlert.scss` L8 | Added 2026-12-04 | **Keep. Decided 2026-12-04. Ask the designer.** Paper on `color/orange` is 3.32:1, below AA for the 14px text and the 14px button labels. The token is the lightest shade of the same hue that reaches 4.5:1 against paper: hue 22° and saturation 75% held in HSL, lightness lowered from 50.6% to 42.4%. `#bd571b` is 4.52:1, and one step lighter (`#be571b`) is 4.49:1. It is used by the alert only, and `--hc-color-orange` is unchanged. Checked: alert text and the outline button label (paper on the background) 4.52:1; the fill button label (brick on paper) 7.7:1; the hover states are the same two pairs; the close button's × 5.1:1 |
| 21  | The Home "All city services" button is 34 tall, the Compact button component (`158:4523`, `187:5319`). On Home, Figma draws it as a detached frame 37.2 tall with its border outside the padding (`183:29797` desktop, `252:19655` mobile) | `servicesSection.js`; `.button--compact` in `_button.scss` | Added 2026-12-04 | **Keep. Decided 2026-12-04.** The component height wins over the detached frame |
| 22  | On mobile all six Home service cards have a 6px gap between the title row and the text. In Figma only the first card does (`272:5892`, 92.2 tall). The other five have 4px (`252:19621` and after, 90.2 tall) | `.link-card--service .link-card-body` in `_linkCard.scss` | Added 2026-12-04 | **Keep. Decided 2026-12-04.** 6px for all six |
| 23  | The Home alert hugs its content. In Figma the desktop alert is fixed at 230 tall, where its content needs 227 (`252:17246`) | `_homeAlert.scss` | Added 2026-12-04 | **Keep. Decided 2026-12-04.** Functional: an alert with other copy, or with no buttons, still fits |
| 24  | Every red renders brick (`#8c352b`), including the nodes Figma draws in `#8f3626` (`text/primary`, `surface/brand`). The Contact emergency panel is the exception and follows Figma | `_tokens.scss`; `.callout--split` in `_callout.scss`; `.button--inverse` in `_button.scss` | Added 2026-12-05 | **Keep until the designer answers. Decided 2026-12-05.** Rule 6 and question 3. Both tokens stay, and each page's list of `#8f3626` nodes is under Open questions |
| 25  | Breadcrumbs mirror the real URL path. Figma reads "Home / Payments" (`238:16473`) where the site reads "Home / Services / Payments", and "Home / Life in Helper / …" on detail pages (`238:16662`, `238:13907`) where the site reads "Home / Community / …" | `breadcrumbs.js`; the `section` passed by each page | Added 2026-12-05 | **Keep. Decided 2026-12-05.** Functional: Payments sits under Services, and detail pages keep the section name |
| 26  | "Christmas Town" is on one line on desktop. Figma breaks it by hand after "Christmas" (`238:16683`) | `featuredEvents.js` | Added 2026-12-05 | **Keep. Decided 2026-12-05.** No hand breaks in CMS text |
| 27  | The Contact page's CTA shows the desktop sentence at both widths. Figma's mobile frame carries the component's default sentence (`274:6222`) | `contactPage` in Sanity; `contactCta.js` | Added 2026-12-05 | **Keep. Decided 2026-12-05.** One sentence from Sanity at both widths |

The earlier list had 17 items. Its "links and cards underline" item is split into rows 2 and 3 here. Rows 19 to 23 were added on 2026-12-04, and rows 24 to 27 on 2026-12-05.

Not a difference: the nav "Pay a utility bill" button and the carousel arrows already use Figma's 70% fade (`.fade`).

## Shared-components sweep

Pending items that belong to shared components, not to one page. Leave them alone in a page pass.

- **Border weight. Done 2026-12-05.** The outlines of buttons, service cards, the callout tiles and the nav action are now inset box-shadows (`_button.scss`, `_linkCard.scss`, `_callout.scss`, `_header.scss`; `_search.scss` only lost its padding correction). Compared against Figma exports of `158:3794`, `238:13618`, `238:13432` and `183:29762` at 1x and at a real 2x. Stroke weight: Figma 1.62, border 1.00 at 1x and 1.50 at 2x, shadow 1.50 to 1.62 at 1x and 1.60 to 1.64 at 2x. Sizes at 1x, Figma / border / shadow: secondary button 314 / 312.64 / 313.86 wide; nav action 127 x 31 / 125.38 x 29.78 / 126.59 x 31; Search button 53.2 / 51.97 / 53.19 tall; service card 102.2 / 101 / 102.19 tall (92.2 / 91 / 92.19 on mobile). Closer at both scales, so kept. See "Borders" under [Measuring the site against Figma](#measuring-the-site-against-figma).

## Open questions

Do not resolve an **Open** item in code. Ask.

1. **Search desktop, result category labels. Resolved 2026-12-04.** Results 1 to 17 (from `238:13441`) use Inter 700, 12, `0.01em`. Results 18 to 39 (from `238:13492`) use FOSS Modern 700, 12, `0.02em`. **Answer:** use Utility/Inter Bold 12 (Inter 700, 12, `0.01em`) for every result. The FOSS Modern variant is leftover in the design.
2. **Home desktop, hero cards block. Resolved 2026-12-04.** The cards block (`183:29712`) starts at frame x = 0 while the hero image starts at x = -5, which would put the cards 35px from the left edge. **Answer:** 30px from the left edge, not 35. The hero image's edges are the viewport edges for everything on Home, and the Home nav frame is not a reference. Recorded in rules 7 and 10.
3. **Two reds. Decided 2026-12-05, waiting for the designer.** `#8c352b` and `#8f3626` are mixed within single pages. Whether the mix is intended or a leftover in the Figma file is a question for the designer. **Answer until then:** render brick everywhere, keep both tokens, and leave the Contact emergency panel as it is (rule 6). Two Home surfaces were already built with `surface/brand` in the Home pass, before this decision: the welcome card at 25% (`_homeHero.scss`) and the alert's close button (`_homeAlert.scss`). The decision doesn't name them, so they are unchanged. **Background, 2026-12-04:** the build does not use `#8f3626` for text. `--hc-color-text-primary` is used only by the Contact panel's button (since 2026-12-05), so all other brick-coloured text, rules and icons render `#8c352b`, including the nodes Figma draws in `#8f3626`. The pattern so far: component instances use `color/brick`, and frames built by hand use `#8f3626`. On Government desktop that is the "Meetings and decisions" label and the three tiles (`238:8616`, `238:8619` to `238:8639`) and the "People and participation" heading and description (`238:8643`), while the link rows, Contact CTA and footer on the same page are brick, and the mobile frame is brick throughout. Matching it means a different red per node and per breakpoint in shared components, for a difference of three units of red. The page passes (questions 17 to 24) list where each page uses `#8f3626`. Keep those lists.
4. **Deliberate differences from Figma. Resolved 2026-12-04.** The earlier project rules listed 17 and said never to change them. **Answer:** don't keep or drop them in bulk. Each is listed with a status under [Deliberate differences from Figma](#deliberate-differences-from-figma). Rows 2, 8, 11 and 14 were decided the same day. Rows 5 and 7 (one decision), 9 and 10 were decided the same day from side-by-side screenshots.
5. **FOSS Modern font files. Resolved 2026-12-04.** Not in the repo. **Answer:** the files are on their way. Until the font loads, rule 14 applies. The steps for when they arrive are under [Fonts](#fonts).
6. **`CLAUDE.md`. Resolved 2026-12-04.** The earlier `CLAUDE.md` was deleted on purpose. **Answer:** don't restore it as it was. The new `CLAUDE.md` carries over everything that is not about Figma fidelity. Where the earlier file conflicts with this doc, this doc wins.
7. **Home alert contrast. Resolved 2026-12-04. Ask the designer.** In Figma the alert's text and buttons are `color/paper` on `color/orange`, which is 3.32:1. That passes for the 24px title (large text needs 3:1) but is below the 4.5:1 AA minimum for the 14px text and the 14px button labels. **Answer:** depart from Figma. The alert has its own background token, `--hc-color-alert-orange`, and the global orange is unchanged. Recorded as row 20 under [Deliberate differences from Figma](#deliberate-differences-from-figma). The designer should be told, and may prefer a different fix.
8. **Photo card contrast. Open: ask the designer.** Rows 5 and 7 match Figma, and that leaves the inactive photo-card text below AA over light photos: 1.5:1 over a white photo, where 4.5:1 is needed. It is a known exception to the standing rule, chosen by eye by the owner. The fallback, if the designer has no better answer, is the previous 80% backing (4.8:1 over a white photo). Don't change the cards until this is resolved, and don't use it as a precedent. **Added 2026-12-04:** on inactive cards Figma also draws the two rules at 50% (`I183:29750;183:29316`), and the site keeps them at full strength. Decided: leave them as they are, and raise them with the designer as part of this question.
9. **Image heroes on Services and Government. Resolved 2026-12-04.** They kept the Figma proportion (`aspect-ratio: 1728 / 1051.64` on desktop, `min-height: 794px` on mobile) while the Home hero followed rule 10. **Answer:** rule 10 applies to every image hero, not only Home. Each is at least 100svh tall, with the nav overlaying the top and the hero content anchored to the bottom edges. Built in `_pageHero.scss`.
10. **Home, News section. Resolved 2026-12-05.** The section is in Figma (`183:29799`, `252:19582`) and does not render on the site. The three seeded news documents have no `date`, and `HOME_PAGE_QUERY` only takes news with a date. Figma shows no dates, so the seed leaves them empty. **Answer:** keep the date requirement in the query. **Resolved 2026-12-05:** leave the section hidden until real dates arrive. Don't add placeholder dates and don't run the seed for this. Measured on 2026-12-04 with the filter relaxed locally: the section matches Figma.
11. **"All city services" button. Resolved 2026-12-04.** On Home it is a detached frame (`183:29797` desktop, `252:19655` mobile) 37.2 tall, with its border outside the padding. The Compact button component used everywhere else (`158:4523`, `187:5319`) is 34 tall. **Answer:** keep 34, the component height. Recorded as row 21 under [Deliberate differences from Figma](#deliberate-differences-from-figma).
12. **Mobile service cards. Resolved 2026-12-04.** The first card is an instance (`272:5892`) 92.2 tall with a 6px gap. The other five (`252:19621` and after) are 90.2 tall with a 4px gap. **Answer:** keep 6px for all six. Recorded as row 22.
13. **Home alert height. Resolved 2026-12-04.** On desktop the alert (`252:17246`) is fixed at 230 tall. Its content needs 227. **Answer:** keep hugging the content, so an alert with other copy or no buttons still fits. Recorded as row 23.
14. **Photo cards, rules. Resolved 2026-12-04.** Leave the rules as they are. The question is now part of question 8.
15. **Border weight. Resolved 2026-12-05.** Figma's 1.6px borders rendered as 1px in Chrome on a 1x screen, so buttons, service cards and the nav "Pay a utility bill" action looked lighter than Figma and measured up to 1.2px smaller. **Answer:** draw those outlines as inset box-shadows. Measurements are under [Shared-components sweep](#shared-components-sweep).
16. **Services, where Figma disagrees with itself. Open: owner.** Measured 2026-12-04 (`252:19815`, `258:20015`). Everything else on the page is within tolerance at both widths. In each case below the site follows the component, and nothing was changed.
    - **Link rows.** In "Safety and assistance" the first desktop row is two component instances (`252:19899`, `252:19900`) 123.2 tall: the two rules are 1.6px rectangles in the flow. The second and third rows (`252:19901`, `252:19920`) are detached frames 120 tall: their rules are zero-height lines. On mobile (`266:3612`) the first three rules are 1.6px rectangles and the last three are zero-height lines. The site draws every row the component's way, so the section is 484.69 tall against 477.2 on desktop and 539.7 against 532.8 on mobile.
    - **Tile titles.** "Payments" is a component instance (`252:19835`) with Heading 48 as the style defines it, `-0.06em`. "Utilities", "Garbage collection" and "Streets and snow" (`252:19837`, `252:19846`, `252:19853`) are detached and carry `-0.04em`. The site uses `-0.06em` on all four.
    - **Inactive photo cards.** On Services they are `rgba(143, 54, 38, 0.25)` (`252:19875`, `252:19885`), which is `#8f3626`. On Home they are `rgba(140, 53, 43, 0.25)` (`183:29750` to `183:29752`), which is brick. The site uses brick on both pages. The inactive titles also carry `-0.02em` (`252:19880`) where the active title has 0. That belongs with row 6: the site keeps one style for both states.
    - **Hero copy.** The copy block (`252:19824`) starts 6.56px from the photo's left edge, so the title is drawn at x = 66.56. The site puts it at 60, the block's own padding. The nav frame is drawn 3.73px lower on Services and Government (`252:19941`, `238:8611`) than the 14px inset the nav component has elsewhere. The site keeps 14.
    - Not a question, for the record: the mobile frame's "Homes, property, and business" section (`258:20102`) still carries the Community copy ("Make yourself at home." with a description), and its third card repeats the second card's text. The site shows the Sanity copy (rule 12).
17. **Government. Measured 2026-12-04** (`238:8598`, `266:3783`). Within tolerance at both widths, with no code changes. Two things to know:
    - **Tile widths. Check when FOSS Modern loads.** On desktop the tall tile is 569 wide and the two beside it are 509 (`238:8618`, `238:8625`), not 539 each. All three are equal flex children. The tall tile's description (`238:8624`, "Find attendance details and the records of a decision.") is set not to wrap, and at 509 wide plus 60 of padding it pushes its tile to 569. The site keeps 539 each and lets the text wrap. In the fallback font the line is 409 wide and fits, so nothing shows yet (rule 14).
    - **Mobile tile height. Check when FOSS Modern loads.** Found 2026-12-05. On mobile the "Notices & updates" tile's description takes two lines in the fallback font and one in Figma (`266:3803`), so the tile is 267.19 tall against 250.42 and the section 889.14 against 872.26 (rule 14).
    - **Reds.** See question 3.
    - The directory rows here are all component instances, 123.2 tall on desktop and with 1.6px rules on mobile (`238:8653`, `266:3828`), which is what the site draws. That is the evidence for the component's side of question 16.
18. **Community. Measured 2026-12-04** (`238:13270`, `267:4068`). Within tolerance at both widths, with no code changes. One open point:
    - **Mobile photo-card text. Open: owner.** The four "Around town" cards on mobile (`267:4110` to `267:4113`) are instances of the mobile banner component (`252:19081`). **Corrected 2026-12-05:** only the fourth (`267:4113`, "Swimming pool") has its description changed to Body/Foss 14 (FOSS Modern 700, 14, 1.2). The first three, the component itself, and its instances on Services and Government mobile (`258:20111`, `266:3825`) use Utility/Inter Bold 14. The site uses Inter on all three pages. In FOSS Modern the fourth card's text fits on one line, so that card is 133.2 tall in Figma and 150.38 on the site, and the section is 17px taller.
    - **Reds.** The page heading (`238:13275`) is `text/primary`, and the two "Getting to know Helper" labels (`238:13294`, `238:13299`) are `#8f3626`. See question 3.
19. **Visit. Measured 2026-12-04** (`238:15199`). Desktop is within tolerance after one fix. Three things need the owner or the designer:
    - **No mobile design. Ask the designer.** The mobile frame in the page map (`267:4471`) is a copy of Community mobile: its breadcrumb reads "Home / Community" and its heading "Life in Helper". The "Plan your visit" panel has no mobile reference, so Visit mobile was not measured against anything. It is built from the shared components and does not overflow at 393 or 320.
    - **"Plan your visit" links have no URLs.** The three tiles and "Visitor information" are external links, and Figma gives no addresses, so the seed leaves them empty and none of them render. Measured with placeholder addresses added locally and then removed: the panel is 471.78 tall against 472.2 (`238:15248`). Fixed in this pass: the tiles row was 994 wide and is now 1106 with three 358.67 tiles (`238:15257`), and a panel whose links are all empty no longer leaves a 60px gap and three empty list items. See question 25.
    - **External mark on the tiles. Open: owner.** `cmsLink.js` adds ↗ to every external link. Figma shows it on "Visitor information ↗" (`238:15279`) and not on the three tiles (`238:15260`, `238:15267`, `238:15273`). Once the tiles have real external addresses they will show the mark.
    - The photo cards (`238:15216`) are the same detached frames as on Services: see question 16 and row 6. **Reds:** the page heading (`238:15204`), "Plan your visit" and its text (`238:15251`, `238:15253`) are `#8f3626`. See question 3.
20. **Search. Measured 2026-12-04** (`238:13421`, `268:4621`). Within tolerance at both widths, with no code changes. The differences that remain are already decided: rows 8, 15, 16 and 17, question 1, and the Search button's outline (question 15: since 2026-12-05 it is 53.19 tall against 53.2 on desktop, and 51 against 51 on mobile). **Reds:** as recorded under [Colors](#colors), the breadcrumb, category labels, result titles, text and rules are `text/primary`. See question 3.
21. **Contact. Measured 2026-12-05** (`238:13616`, `272:5900`). Within tolerance at both widths after four fixes.
    - **Fixed.** The breadcrumb read "Home / Contact the city" and now reads "Home / Contact", as in both frames. The emergency panel background is `surface/brand` and its button label `text/primary` (see [Colors](#colors)). On mobile the panel's text is Utility/Inter Bold 14 (`274:6236`), not the body font at 14px: it is now 51 tall, as in Figma, and the panel is 422.17 against 422.6.
    - **"Official contact information" has no URL.** Figma gives no address for the second button in the City Hall card (`238:13628`, `274:6068`), so the seed leaves it empty and it doesn't render. The card is 429.03 wide on desktop against 576, and 185.97 tall on mobile against 237. Measured with the button added in the browser only: 573.7 by 235.98 against 576 by 238 on desktop, 353 by 235.16 against 353 by 237 on mobile. See question 25.
    - **"Find your meeting" button. Ask the designer.** On desktop it is built by hand (`238:13657`): `#8f3626`, 185 by 56, padding 17 and 22, radius 30, Instrument Sans Bold 16. On mobile it is the Primary button component (`272:5965`), 197 by 43. The build uses the component at both widths, so the desktop section is 215.98 tall against 229 and everything below it sits 11 to 13px higher than in the frame. Instrument Sans is not one of the site's fonts.
    - **Contact CTA text differs between the frames. Resolved 2026-12-05:** keep the desktop sentence at both widths (row 27). Desktop reads "Need a hand finding the right person?". Mobile (`274:6222`) reads "City Hall can help you find the right service or contact.", the component's default, on two lines. The site shows the desktop text at both widths, so the mobile CTA is 191.16 tall against 210.
    - **Address capitals.** Both frames write "58 South main street" in the City Hall card (`274:6065`). The site writes "58 South Main Street", from site settings, as the footer does. Not changed.
    - **One title wraps differently on mobile.** "A room or outdoor space" (`274:6251`) takes two lines in Figma and one on the site: the text is 304.67 wide in a 305.55 column, and Figma measures it about one tracking unit wider. The directory is 708.47 tall against 731.2 for that reason alone. Not changed.
    - The phone number in the emergency text is a `tel:` link with an underline, which Figma doesn't draw (accessibility section of `CLAUDE.md`). On desktop the text wraps differently until FOSS Modern loads (rule 14).
    - **Reds:** the breadcrumb is `#8f3626` at both widths. The heading, City Hall card, directory, "Coming to a meeting?" text and Contact CTA are brick. See question 3.
22. **Payments. Measured 2026-12-05** (`238:16469`, `274:6274`). Within tolerance at both widths, with no code changes, once the two missing buttons are counted.
    - **The two payment buttons have no URLs.** "Open Xpress Bill Pay" (`238:16489`) and "Open court payment service" (`238:16500`) are external links, and Figma gives no addresses, so the seed leaves them empty and neither renders. Each card is 408.98 tall on desktop against 463.42, and 369.58 on mobile against 427.42. Measured with the buttons added in the browser only: 462.17 and 426.77, and the section is 546.17 against 547.42 on desktop and 916.72 against 917.84 on mobile. This is the page's main action. See question 25.
    - **Breadcrumb. Resolved 2026-12-05:** breadcrumbs mirror the real URL path (row 25). Both frames read "Home / Payments" and show no active nav item. The page is not a top-level route: it lives at `/services/payments` (`src/app/(site)/services/payments/page.js`), so the site keeps "Home / Services / Payments" and marks Services as current.
    - **Help links.** Figma writes "Utility and billing help ↗" and "Court information ↗" (`238:16490`, `238:16501`). On the site both are internal links to the service pages, so they carry no mark. Same question as the tiles in question 19.
    - **Contact CTA text.** Both frames read "Hall can help with utility billing…" (`274:6337`). The site reads "City Hall can help with utility billing…". Not changed.
    - The note under each card stays brick (row 11). The icon is 38 against 38.42 (rule 13).
    - **Reds:** the breadcrumb is `#8f3626` at both widths. Everything else is brick, and the heading and card text on desktop are `#9c3900`, as built. See question 3.
23. **Community events. Measured 2026-12-05** (`238:16658`, `274:6488`). Within tolerance at both widths after one fix, once the missing links are counted.
    - **Fixed.** On desktop the two event cards are the same height, but the second card's bottom rule sat 57.6px higher than the first's, because "Christmas Town" takes one line. The link card now fills its card, so both bottom rules line up as in `238:16679` and `238:16683` (203.56 against 204.2).
    - **"Christmas Town" line break. Resolved 2026-12-05:** keep it on one line on desktop, with no hand breaks in CMS text (row 26). Figma breaks the title by hand after "Christmas" (`238:16683`, `274:6703`), so both cards carry two-line titles. The site takes the title from Sanity as one line: it wraps on mobile on its own and stays on one line on desktop.
    - **Three links have no URLs.** "Official community calendar" (`238:16671`) and the two event cards are external, and Figma gives no addresses, so the seed leaves them empty. The button doesn't render, and the cards render without their arrow and are not links. The mobile hero is 608.53 tall against 659.6 for that reason (one 43.19 button and a 6 gap). Measured with the arrows added in the browser only: the mobile cards are 530.36 and 513.36 against 531.2 and 514.2, and the section is 1122.91 against 1124.4. See question 25.
    - **Breadcrumb. Resolved 2026-12-05:** keep "Community" on detail pages (row 25). Desktop reads "Home / Life in Helper / Community events" and mobile reads "Home / Contact". The site reads "Home / Community / Community events", using the section name as every other page does.
    - **Reds:** on desktop the breadcrumb, hero heading and text, "Through the year" and the event card text and rules are `#8f3626`. On mobile only the breadcrumb is. See question 3.
24. **Swimming pool. Measured 2026-12-05** (`238:13903`, `274:6720`). Within tolerance at both widths, with no code changes. This is the reference for every detail page under `/[...slug]`.
    - **"Official recreation information" has no URL.** The hero's second button (`238:13917`, `274:6733`) is external, and Figma gives no address, so the seed leaves it empty and it doesn't render. The mobile hero is 589.34 tall against 640.6 for that reason (one 43.19 button and a 6 gap). See question 25.
    - **Breadcrumb. Resolved 2026-12-05:** keep "Community" (row 25). As on Community events: desktop reads "Home / Life in Helper / Swimming pool", mobile reads "Home / Contact", and the site reads "Home / Community / Swimming pool".
    - The directory is 331.13 tall against 330.4 on desktop, with two half-width rows and one full-width row as in `238:13920`, and 368.13 against 366.4 on mobile.
    - **Reds:** the breadcrumb at both widths and the hero heading and text on desktop are `#8f3626`. The directory, Contact CTA and footer are brick. See question 3.
25. **Links with no URL. With the designer. Decided 2026-12-05:** no code change. Figma gives no addresses for these, the seed leaves them empty, and an empty link renders nothing. Don't invent addresses.
    - Payments: "Open Xpress Bill Pay" and "Open court payment service" (question 22).
    - Contact: "Official contact information" (question 21).
    - Community events: "Official community calendar" and the two event cards (question 23).
    - Swimming pool: "Official recreation information" (question 24).
    - Visit: the three "Plan your visit" tiles and "Visitor information" (question 19).
    - Footer: "Website privacy" and "Official city website".
26. **Shared pieces, where the Figma instances differ between pages. Open: with the designer. Decided 2026-12-05:** keep the site as it is for all four until the designer answers. Don't unify or change any of them in code. Found 2026-12-05 in the independent check. In code each shared piece is one component and measures the same on every page.
    - **Space around the Contact CTA.** On most pages the CTA (`158:4540`, 294 tall) has 180 above and below. On Contact and Payments desktop it sits in a "City Hall assistance" frame 474 tall with 90 above and below, which the site builds with a `my-n90` wrapper in `contact/page.js` and `services/payments/page.js`: the only page-level override of a shared piece. On Visit the frame is 294 with no extra space, and on Search it is 654 with the CTA at y = 180. The instance is 1106 wide under one name and 1108 under another ("Need a person").
    - **Secondary button height.** In the Contact CTA the secondary button is 43 tall (`174:26349`). In the City Hall card and the detail heroes it is 45 tall with the same padding and type (`238:13634`, `238:16672`, `238:13917`; mobile `274:6068`, `274:6505`, `274:6733`). The site draws 43.19 everywhere, so the City Hall card is 235.98 tall against 238.
    - **Active nav link.** The nav component's own active link is 16 / 1.2, underlined (`252:19942`), which is what the site draws on every page. On Contact and Search the active utility link is overridden to line height normal and `-0.02em` (`I238:13618;158:3594`, `I238:13423;158:3593`).
    - **Mobile heading block inset.** On Contact mobile the heading block is inset 30 (333 wide, `272:5905`). On Community mobile it is inset 20 (353 wide). The site uses 20 on every page.
    - Already listed elsewhere: the nav frame's 3.73px offset and the link rows, tile titles and photo-card reds on Services (question 16), and the Home nav frame width (rule 7).
27. **Home content is behind the seed. Waiting for content from the city. Decided 2026-12-05:** don't re-run the seed. The alert buttons and the hero slides wait on the city's content. Found 2026-12-05. The `homePage` document in the dataset has one hero slide and one alert action ("Apply", external, with no URL). The seed file has "Read More" as well. So the alert renders no buttons (156.38 tall against 230 in `252:17246`, and the hero cards block 438.94 against 509), and the hero page numbers (rows 9 and 10) don't render at all with a single slide. Everything else on Home is within tolerance. No code change.
