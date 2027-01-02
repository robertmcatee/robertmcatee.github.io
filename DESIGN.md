# The Card (robertmcatee.net) — Design Specification

Live at https://robertmcatee.net/ · Repo: `robertmcatee/robertmcatee.github.io` ·
The page is the static `index.html` at the repo root. This repo also holds
the estate kit itself: `assets/estate/estate.css` and `assets/estate/estate.js`,
served at https://robertmcatee.net/assets/estate/.

## Register

The Card — the estate's front door. Record ground and ink, livery band,
Tobacco Serif display. By rule it carries **no estate ribbon and no grouped
footer**; from the kit it takes fonts and the `.mc` raised-C only.

## Colours (as coded in `index.html`)

| Token / role | Value | Use |
|---|---|---|
| Livery gules | `#86160E` | Top band ground, name, link text, photo outline, Save contact button ground |
| Livery or (gold) | `#BC8A4A` | Band text, photo border, fusils, rule, link underlines, Save contact button text |
| Record paper | `#f7f1e1` | `body` ground |
| Record tile | `#fdfaf1` | `.card` ground |
| Record ink | `#33241a` | `body` text |
| Record muted | `#7a6a55` | Handle, place, foot text |
| Record border | `#c9ba98` | Link separators, foot top border |

The Card's code uses the **consolidated livery pair of 2026-12-27 —
gules `#86160E` / or `#BC8A4A`** — the same pair the kit's ribbon carries.
It does not use the retired pair (burgundy `#58111A` / goldenrod `#DAA520`)
named in the Style of Record's palette table. That retired pair survives
in this repo only in `assets/css/style.scss` (see Kit status).

## Fonts

- **Tobacco Serif** — from the kit only: `index.html` links
  `/assets/estate/estate.css`, whose `@font-face` set serves WOFF2 first,
  then TTF, from `/assets/fonts/` (Regular, Italic, Bold, Bold Italic).
  Used on the page for the band, the name, the Save contact button, and
  the foot (`'Tobacco Serif', Georgia, 'Times New Roman', serif`).
- **Georgia** stack (`Georgia, 'Times New Roman', serif`) — `body` text.
- The raised C is the kit's `.mc` span
  (`.mc{font-size:.44em;position:relative;top:-.72em;margin-right:-.14em}`),
  used in the band and the name (both `Robert MᶜAtee`).
  `<title>` and meta use the ᶜ character itself.

## Load-bearing layout rules (as coded)

- `.card`: max-width 430px, centred, a flex column
  (`display: flex; flex-direction: column`), `min-height: 100vh` with a
  `min-height: 100dvh` line after it, tile ground on the paper body — a
  single calling-card column at every width, full height so the foot
  can pin to the bottom (below).
- `.band`: the card's own top band — gules ground, or text, Tobacco Serif,
  15.5px, padding 12px 14px, name letter-spaced .02em. It carries the name
  only: no Projects / The Log stops. It is local CSS in `index.html`,
  styled with the same values as the kit ribbon (the two were brought
  onto the taller band and the mixed-case name together, on Robert's
  ruling of 2027-01-01), and it is not the estate ribbon (no
  `data-estate-ribbon` placeholder, `estate.js` is not loaded).
- Photo: 132×132px circle, 3px or border plus a 1.5px gules outline
  offset 3px. The portrait is self-hosted: `portrait-132.jpg` and
  `portrait-264.jpg` at the repo root (mechanical resizes of Robert's
  portrait, 132×132 and 264×264), served through a `srcset`
  (`132w`/`264w`, `sizes="132px"`) with `width="132" height="132"`
  on the `img` — the layout does not shift while it loads, and the
  page no longer depends on GitHub's avatar CDN.
- Name: 36px Tobacco Serif, gules, `white-space: nowrap`.
- Handle: `@RobertMcAtee` under the name — Record muted, 14px,
  letter-spacing .06em. It is a link to the X profile
  (https://x.com/RobertMcAtee), in the same muted colour, with no
  underline except on hover.
- Ornament: four fusils in or, drawn as inline SVG at 3:1 (9×27px,
  four straight edges — never the `◆` text glyph, whose proportions
  are the font's, not the fusil's; ruled 2027-01-01), gap 13px; rule
  1.5px or, width 62%.
- Links: gules text, no underline, 1px or bottom border; separators in
  Record border colour. All seven destinations are text links — no
  pills or chips. The X destination's label is the `𝕏` logo character
  (&#120143;), not the plain letter — Robert's ruling 2027-01-01,
  reversing the plain-letter change made earlier the same day.
- Action row: after the links block, before the QR block — the page's
  one button beside one text link, separated by the same middot
  separator the links rows use. The button reads `Save contact` and
  links to `/robert-mcatee.vcf` with the `download` attribute: gules
  ground, or text (the band's pairing), Tobacco Serif, 15px, padding
  11px 22px, square corners, no border. The text link reads `Email`
  and points to `mailto:contact@robertmcatee.net`, styled as the links
  rows are (gules text, 1px or bottom border).
- The vCard: `robert-mcatee.vcf` at the repo root, vCard 3.0, CRLF
  line endings. Name Robert McAtee; title "Technology executive in the
  federal judiciary"; email contact@robertmcatee.net; URL
  https://robertmcatee.net/; photo by URI
  (https://robertmcatee.net/portrait-264.jpg — the self-hosted
  portrait, not the GitHub avatar); address locality
  San Antonio, TX, USA, no street; the four profiles (X, LinkedIn,
  GitHub, Facebook) as `itemN.URL` entries with `X-ABLabel`s, at the
  same hrefs the links rows carry.
- Head furniture: `theme-color` is the livery gules (`#86160E`), so
  the browser chrome wears the livery. Share tags mirror the title
  and the meta description: Open Graph (`og:title`, `og:description`,
  `og:type` website, `og:url` https://robertmcatee.net/, `og:image`
  the hosted `portrait-264.jpg` as an absolute URL with its 264×264
  size declared in `og:image:width`/`og:image:height`) and the
  Twitter mirrors (`twitter:card` summary, `twitter:title`,
  `twitter:description`, `twitter:image`).
- Icons: drawn from the page's own ornament — a gold fusil
  (`#BC8A4A`) centred on a crimson ground (`#86160E`), the fusil at
  3:1 as in the ornament row. `favicon.svg` (64×64 viewBox, fusil
  points `32,6 41,32 32,58 23,32` — 52 tall × 18 wide),
  `favicon.ico` (the same drawing rendered at 16/32/48px), and
  `apple-touch-icon.png` (180×180, full-bleed crimson, no
  transparency — iOS rounds the corners itself), all three declared
  in the head.
- QR block: 104×104px, `/qr-code.png`, visible at every width. Its
  purpose is in-person: Robert pulls the page up on his own phone and
  shows the code to others, whose phones scan it off his screen. It
  therefore encodes the vCard —
  `https://robertmcatee.net/robert-mcatee.vcf` — so one scan offers to
  add him as a contact. The PNG is generated at 512×512 or larger with
  a proper quiet zone, well above its 104px display size.
- `.foot`: the motto `INCEPTO NE DESISTAM` alone — Tobacco Serif, muted,
  13px, letter-spacing .14em, over a 1px Record-border top rule.
  `margin-top: auto` pins it to the bottom of the full-height card on
  tall screens. This is the card's own foot, not the grouped footer
  map.

## Kit status

- `index.html`: kit-conformant. It links `estate.css` only (not
  `estate.js`), carries no local `@font-face`, no local `.mc`, no ribbon
  markup, and no footer map. Verified in the local code and in the live
  HTML, 2027-01-01.
- **Local copy elsewhere in this repo:** `assets/css/style.scss` — the
  stylesheet for the Jekyll theme named in `_config.yml`
  (`theme: jekyll-theme-hacker`) — carries its own local `@font-face`
  set for Tobacco Serif (all four styles, OTF only, from
  `/assets/fonts/`) and body rules in the retired livery
  (`background: #58111A`, `color: goldenrod`, both `!important`).
  `index.html` does not link that stylesheet, so the Card never renders
  it; it stands in the repo as a local copy of a kit block and as the
  last surface using the retired pair.

## Night scheme

The Card instances the Record register's canon night scheme
(Style of Record, "The night scheme," ruled 2027-01-02). It began as
a pilot on this page, approved by Robert that day ("Looks good
proceed"); on his approval it was written into the canon and applied
across the Record register, and this page's values are the canon
values. The mechanism is a single
`@media (prefers-color-scheme: dark)` block in the page's local
`<style>` — no toggle, no JavaScript; the page follows the visitor's
own setting. The light scheme is untouched: outside that block the
CSS is byte-for-byte what it was.

| Night token / role | Value | Light counterpart |
|---|---|---|
| Page ground (`body` background) | `#171009` | Record paper `#f7f1e1` |
| Card tile (`.card` background) | `#241a12` | Record tile `#fdfaf1` |
| Ink (`body` text colour, the name) | `#f7f1e1` | Record ink `#33241a` |
| Muted (the handle) | `#b39b72` | Record muted `#7a6a55` |
| Rules and separators (the hairline rules, the middot separators) | `#8a7a58` | Record border `#c9ba98` |

Two rules govern the livery at night:

- **Crimson survives as filled ground only** — the band and the Save
  contact button keep their gules ground and gold lettering,
  unchanged. **Crimson text becomes gold** (`#BC8A4A`) on the night
  ground, because gules `#86160E` on the night tile is ~1.6:1 and
  illegible: the links, the "San Antonio, Texas" line, and the motto
  all take gold. Gold itself never changes, and neither does the
  portrait's gold ring.
- **The QR code keeps its dark-on-light form** for scannability: at
  night the QR image sits on a paper plate — background `#fdfaf1`,
  padding 8px, border-radius 4px — a printed chip on the dark card.
  Light-mode QR styling is unchanged.

`theme-color` stays `#86160E`: the band is crimson in both schemes.

---

Design changes are made in this file first, then in code.
