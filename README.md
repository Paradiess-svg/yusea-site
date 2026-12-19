# YUSEA website — static HTML prototype

Static, responsive build of the YUSEA website, based on the Figma file
"YUSEA-HQ" (section "New Proto"). There is no build step: serve the folder with
any static host, or run a tiny local server for clean URLs.

## Pages

| URL | File | Page |
|---|---|---|
| `/` | `index.html` | Home / landing page |
| `/about/` | `about/index.html` | About Us (Story, Vision & Mission, Theory of Change, Organisation, Partners, Annual Reports, Face of YUSEA) |
| `/programs/` | `programs/index.html` | Flagship Programs (Symposium, Mentorship, URBANovation, COP31 ToT & CED9, Events Gallery, Calendar) |
| `/knowledge/` | `knowledge/index.html` | Knowledge Portal (Hub, 8 thematic areas, numbers, archive with filter, partner CTA) |
| `/chapters/` | `chapters/index.html` | Regional Chapters (SG, PH, ID, VN) |
| `/contact/` | `contact/index.html` | Contact (partnerships, chapters, start a chapter, get involved, social media) |

Each page lives in its own folder with an `index.html`, so links stay clean
(`/about/`, `/about/#vision`) instead of `about.html`.

### Local preview

Clean folder URLs need a server. From this folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/`. Alternatively use VS Code's **Live Server**
extension. Opening `index.html` directly with `file://` will show a directory
listing when you click a menu, because the browser does not resolve folder
index files that way.

## Structure

- `assets/css/style.css`: all styles in one file. Brand colours, fonts,
  container width and section spacing are CSS variables at the top.
  Breakpoints: 1180px, 1100px, 960px, 720px.
- `assets/js/main.js`: no dependencies. It handles the mobile menu, the sticky
  header colour change, the section-tab highlighting + mobile section menu, the
  archive filter, scroll-reveal, and the animated statistics.
- `assets/img/`: city photos and flags exported from Figma. Placeholders until
  real event photos arrive.
- Fonts: Chakra Petch (headings) and Noto Sans (body), from Google Fonts.
- `CONTENT-GUIDE.md`: **where to edit content**, image sizes, placeholder links,
  and how each section maps to Elementor.

## Editing content

Everything that can be changed without touching design is marked with an
`[EDITABLE]` comment in the HTML, for example:

```html
<!-- [EDITABLE] HERO — foto utama, judul, deskripsi, tombol -->
```

Search for `[EDITABLE]` in a page to find the editable blocks. Do not rename
`class`/`id` attributes or restructure tags, because they drive the layout and
animations. See `CONTENT-GUIDE.md` for the full list per page.

## Behaviour added in this revision

- **Sticky header** on every page: transparent over the hero at the top, solid
  white with dark navigation once scrolled.
- **Sticky section tabs** on About, Programs and Knowledge: they stick directly
  below the site header, so both stay visible while scrolling.
- **Mobile/tablet section menu**: below 1100px the tab row becomes a collapsible
  list (no horizontal swiping), showing the current section and opening a
  vertical menu. Without JavaScript it falls back to a scrollable row.
- **Scroll animations**: section blocks slide up as they enter the viewport.
- **Animated numbers**: every `.stat__value` counts up when it becomes visible.
  Both animations respect `prefers-reduced-motion`.

## Still to replace (from the Media Tracker / Links & Info tabs)

Every link that still needs a real URL has `href="#"` and a `data-todo`
attribute naming what it needs. Search the HTML for `data-todo` to find them all.
The other placeholders:

- Event photos marked "Photo TBC" in the Events Gallery, Theory of Change
  graphic (AB-02), partner logos (AB-04), URBANovation logo (FP-04), social
  icons (GL-02), thematic icons (KP-02)
- The "Leave a message" form on `/contact/` is not connected to a mailbox yet
  (`data-todo` on the `<form>`); other "Type of Message" options are unknown
- Chapter Instagram handles for PH / ID / VN (GO-03), chapter emails (GO-02),
  Viet Nam chapter lead, Substack link (ED-01), podcast link (CM-03)
- Upcoming events list for the Calendar
- `singapore-day.jpg` is only 720px wide. Swap in a larger hero photo (LP-01,
  at least 2400px wide).

YUSEA has no Facebook page, so it is not linked anywhere.
