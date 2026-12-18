# Sheelendra | Scripts

A robotics portfolio built from four static HTML pages. Keep the work easy to scan, with concise first-person descriptions, specific engineering decisions and measurable results where available. Use the existing pages as templates. Shared visual rules live in `assets/css/style.css`.

Recruiters and potential collaborators should be able to scan the work on a phone, explore robotics, firmware and web projects on desktop, and find a direct way to get in touch. Keep the copy personal and editable in HTML.

## Code structure

The site opens directly from disk. Keep asset paths relative and use deferred classic scripts except for the early theme setup so the site also works without a build step. For a local HTTP preview, run `python3 serve.py` from the portfolio directory and open `http://127.0.0.1:8180/`.

| File | Responsibility |
| --- | --- |
| `index.html` | Home hero, social and résumé links, featured entries and structured data |
| `projects.html` | Project articles and anchor IDs used by home links |
| `experience.html`, `about.html` | Work history, education and campus roles |
| `assets/css/style.css` | Shared tokens, typography, page layouts, responsive rules and motion |
| `assets/js/theme.js` | All pages. Updates the root class, switch state and browser theme colour together |
| `assets/js/arm.js` | Home only. Contains drawing geometry, SVG rendering and arm controls |
| `assets/js/image-reveal.js` | Detail pages only. Reveals images once with IntersectionObserver |
| `assets/js/sound.js` | All pages. Generates quiet click feedback and handles the brief internal navigation delay |
| `assets/documents/sheelendra_cv.pdf` | Downloadable résumé, served inline at /cv |
| `assets/images/` | Artwork and photos grouped by page |
| `assets/icons/` | Browser and touch icons |
| `docs/screenshots/` | GitHub README previews |
| `docs/PRODUCT.md` | Product context for Impeccable |
| `.impeccable/config.json` | Start new designs with a visual mockup |

## Coding guidelines

- Use two spaces per indentation level, blank lines between logical blocks and one CSS declaration per line. Wrap prose at word boundaries. Keep inline heading spans adjacent so formatting cannot introduce visible spaces.
- Use semantic HTML and real links. The four pages share header markup. Apply navigation, logo and theme control changes to all four while preserving each page’s active link. Keep essential text, links and the fallback arm image usable without JavaScript.
- Group CSS by the existing section comments. Reuse colour and easing variables. Scope page-specific rules to the nearest component. Check the cascade before moving media queries or combining selectors.
- Keep each script’s state private inside its existing function wrapper. Load it with `defer` only where its elements exist. Use descriptive names, name time values in milliseconds and extract a helper when it isolates a distinct responsibility or removes duplication.
- In `assets/js/arm.js`, edit `landscapeArm` and `portraitArm` for geometry. Each joint has `x`, `y`, `angle` and `path`. Keep `renderArm` and its SVG helpers independent of the DOM. Keep media-query changes, event handlers and the release timer in `initArm`. Preserve the shoulder → elbow → wrist nesting and the 740px breakpoint shared with CSS.
- When adding an entry, copy the closest matching article or profile row. Check the image selector in both CSS and `assets/js/image-reveal.js` if you change nesting. Keep the observer’s one-time behaviour and visible fallback.
- Before retiring an asset, check HTML, CSS, JavaScript, social metadata and both viewport variants. Keep scratch files and OS metadata outside the site directory.

## Colour and navigation

Use the CSS variables for both themes. Default to dark on the first visit. Load `theme.js` without `defer` in the head to restore `portfolio-theme` from local storage before first paint. Keep the choice across navigation, tabs and reloads.

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `--paper` | #0c0c0b | #f6f4ed | Page background |
| `--ink` | #f6f2e9 | #1b1a17 | Headings and emphasis |
| `--soft` | #c9c6be | #484740 | Body copy and navigation |
| `--muted` | #a6a39c | #66635a | Dates and supporting text |
| `--line` | #353532 | #ccc9be | Dividers |
| `--accent` | #ef8148 | #ae4213 | Links, current page, focus, title stop and section marks |

Keep the S-shaped robotic arm logo (26px desktop, 21px mobile) on the left, navigation centred and theme control on the right. Set `aria-current="page"` on the active link. Retain visible keyboard focus and accessible names for icon-only controls.

## Typography and optical spacing

Use Helvetica Neue, Arial, sans-serif for body copy at 1rem with 1.55 line height. Use 1.3rem semibold section headings with a vertical accent mark, 1.125rem entry headings and muted 14px metadata. Group each role, organisation and date together. Leave more room between entries than within one.

Use Times New Roman, regular weight, for the single page heading. Keep its 1.08 line height, responsive sizing and accent period from `h1::after`. All four headings share `clamp(2.75rem, min(6.3vw, 8vh), 4.25rem)`. At 740px and below, all use 8.5vw. At a 390px viewport this is 33.15px. Keep the shared rule instead of adding page overrides.

The heading spans adjust specific letter pairs. Preserve their boundaries without adding spaces or line breaks inside words. The base tracking is −0.025em. For new titles, start with the base style and check the rendered letters before adding exceptions.

| Heading | Existing adjustments |
| --- | --- |
| Sheelendra | Keep “Sheele” at base spacing. Wrap “ndra” in `.ending`, “dr” in `.loose` and “d” in `.pair` for extra d–r space. |
| Projects | Apply `.opening` to “Pr” to space P–r and r–o, and `.ending` to “cts”. |
| Experience | Apply `.opening` to “Expe” through the e–r gap, `.pair-ri` to “r” and `.ending` to “ence”. |
| About | Apply `.ending` to “out”. |

## Layout and images

Centre the page at 87% width up to 960px. At 740px and below use 90% width, stack detail entries with images first and stack the home overview sections. The home hero stays side by side.

- **Home** pairs introductory copy and social links with the interactive arm. Below it, align the headings, entries and footer links of two internships and two featured projects. Keep dates right-aligned and project links matched to article IDs.
- **Projects** uses a 28% image column and 6% gap on desktop. Wrap each image in an `.image-link` anchor before the text wrapper. Match the title or organisation link and give the anchor its destination name. Fit the complete image in a 5:3 frame with `object-fit: contain` so diagrams and screenshots remain legible.
- **Experience** uses a 35% photo column and 5% gap. Keep the date below the organisation. Pair ADDVERB with the assembly floor and INMAS with `assets/images/experience/inmas-drdo.png`, keeping the emblem and institute name visible.
- **About** uses the same photo grid with full-width section headings. Academics uses the campus image. Off the Bench pairs ACM with the award photo and TEDx with the team photo. Keep the TEDx title “Founding Licensee and Organizer”.

Use 6px corners on project images and photos. For About and Experience use `img.entry-photo` in a 16:9 frame with `object-fit: cover`. Check faces and labels at both breakpoints. Remove private details from the asset itself before adding it to the site. Supply meaningful alt text for informative images and empty alt text for decorative ones.

### Home robot

Keep the static picture inside `<noscript>` to prevent a flash before the SVG loads. After the fade, let the arm reach once unless the visitor has already interacted or prefers reduced motion. The copy sets the hero height. Anchor the visible pedestal to the bottom of the social icons as the copy wraps. The arm container uses inline size containment. On desktop, the drawing uses `bottom: 13px`, `translate: 0 10%`, `right: -19px` and a height capped at 94cqw. On mobile it uses `bottom: 14px`, `translate: 0 5%`, `right: 0` and a height capped at 258cqw. These offsets account for empty space in the supplied artwork. Keep the complete drawing proportional and check the claw against the copy.

Keep the portrait asset and separate joint geometry in `assets/js/arm.js` for mobile. The hero uses 62% text and 36% artwork with a 2% gap throughout mobile widths. Test the arm control with pointer, touch and keyboard.

Keep body paragraphs justified. The homepage introduction uses 1.55 line height and its bold sentence has .012em tracking. On mobile, the social handle sentence uses start alignment, balanced wrapping and no hyphenation to avoid stretched gaps. It uses .8125rem below 346px and zero bottom margin to group it with the icons. Allow automatic hyphenation only for words of at least nine characters with four characters on each side. Use manual hyphenation where these limits are unsupported.

## Motion

Use the existing `--ease-out` curve. Keep text readable while images arrive. Load `assets/js/image-reveal.js` with `defer` on detail pages. It observes images inside `.image-link` anchors, reveals each once and staggers simultaneous entries by 60ms.

Entry text starts at 70ms and visible photos at 130ms. Only initially offscreen photos use the scroll reveal. These images fade in over 250ms and rise from 5% below at 0.97 scale over 280ms. Reduced motion uses a 160ms opacity transition only. Keep images visible without JavaScript. Limit hover motion to devices with hover and a fine pointer. Keep the robot’s joint animation separate from image reveals.

The homepage reveals the name at 0ms, the subtitle at 70ms, the introduction at 100ms, the arm at 130ms, the social handle sentence at 200ms and the complete icon row at 260ms. The introduction lasts 280ms and the last two groups last 250ms. Animate the icon row as one container. Keyboard focus makes the group immediately visible. Reduced motion collapses the text and icon entrances to simultaneous 160ms opacity feedback.

## Contact, résumé and sounds

The homepage links to email, GitHub, LinkedIn, X and the résumé. Display sheelscripts in semibold (600), without an @ prefix. Use the shared orange --accent token for the handle, social icons, résumé icon and their focus outlines. On hover, social icons use --ink. Both themes use the same accent roles. Instagram and phone links are omitted. The résumé icon uses the same size and accent colour as the social icons.

The résumé link targets /cv in a new tab with rel="noopener". It opens the original PDF in the browser viewer, where visitors can download sheelendra_cv.pdf. Its PDF title is sheelendra_cv. There is no custom dialog or zoom interface. Vercel rewrites /cv to assets/documents/sheelendra_cv.pdf and supplies an inline Content-Disposition filename. serve.py mirrors the PDF route and filename locally. The file URL fallback in theme.js points directly to the PDF. The unused assets/js/resume.js and assets/documents/resume-preview.png are legacy assets and are not loaded.

sound.js synthesizes a 24ms damped click with a short noise burst. Small playback-rate differences identify action types. Audio starts only after user input. Mouse clicks, completed touch taps and keyboard activation produce one cue. Hover, scroll and page load stay silent. Same-tab internal navigation allows 50ms before changing pages so playback can finish. Modified clicks and new-tab links retain native navigation. The header contains only the theme control. System and browser audio settings control volume.

## Project content

Use the dates confirmed by the owner. Rovexa is November 2026, Cureva June 2026, Aeronyx March 2026, STM32 January 2026 and ACM November 2025. Keep featured dates on the homepage consistent with Projects. Link Rovexa to github.com/sheelscripts/rovexa. The ACM website description covers the chapter site and release automation with the existing 35% deployment-time result. It does not describe sensor dashboards. Use ADDVERB in uppercase.

## Branding and search

- Use `Sheelendra | Scripts` as the homepage browser title. Prefix detail pages with the page name and a middle dot, as in `Projects · Sheelendra | Scripts`.
- Use `https://sheelscript.dev/` for the home canonical URL and the extensionless paths `/experience`, `/projects` and `/about` for detail pages. Omit theme parameters, preview parameters and fragments from canonical and Open Graph URLs.
- Give each page a specific description and matching social preview metadata. Keep the homepage WebSite and Person JSON-LD consistent with the visible profile. Update `sitemap.xml` when pages change and keep its URL in `robots.txt`.
- Keep the header mark, `assets/icons/favicon.svg`, 48px `assets/icons/favicon.png` and 180px `assets/icons/apple-touch-icon.png` in sync. Preserve the extra padding in the two browser favicons. The header and touch icon use the larger mark.

## Before shipping

1. Check the affected pages in both themes at narrow mobile, 740px, 741px and wide desktop widths. Look for overflow, awkward title spacing, clipped photos and robot drift.
2. Follow internal links, including featured project anchors. Verify focus, dark startup and manual switching, one-time image reveals and reduced motion.
3. When changing CSS, scripts or icons, update the changed file’s version query on every page that loads it. Verify the browser title, icon, canonical URL and preview image after deployment.
4. Run `node --check assets/js/arm.js`, `node --check assets/js/image-reveal.js` `node --check assets/js/theme.js` and `node --check assets/js/sound.js` after script changes. Check the browser console, both robot orientations, repeated arm clicks and image reveals after scrolling. Reload to confirm the selected theme persists.

5. Verify /cv returns application/pdf, opens in a new tab and downloads with the filename sheelendra_cv.pdf. Check one sound per click, including résumé links, without changing system volume.
