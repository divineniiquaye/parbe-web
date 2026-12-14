# Design reference

This file holds the visual rules for the Parbe site. The source is the marketing style reference supplied for this project.
The site follows its palette, type rules, pill geometry and surfaces. It departs from the reference in the places listed in
[Deliberate departures](#deliberate-departures), and each departure has a reason.

Tokens live in `app/global.css`. A visual change updates the tokens first, then this file, in the same change.

## Brand

- **Name:** Parbe. The reference's brand name, wordmark and ghost character are not used anywhere on the site.
- **Mark:** an original mark, an aubergine tile with a periwinkle seam (`app/icon.svg`, `components/logo.tsx`).
- **Voice:** plain, factual and specific. The site describes a template and its limits, and does not overstate them.

## Colour

| Token | Value | Role |
| --- | --- | --- |
| `aubergine` | `#3c315b` | Primary brand. Headings, navigation text, focus outlines, dark sections |
| `ghost-lavender` | `#e2dffe` | Primary action fill, with the glow shadow |
| `periwinkle` | `#ab9ff2` | Secondary action hover, decorative fills and the logo seam. Never text on light surfaces |
| `cornflower-pop` | `#4a87f2` | Accent button, used rarely |
| `buttercream` | `#ffffc4` | Accent button |
| `blush-mist` | `#ffdadc` | Accent button |
| `mint-signal` | `#2ec08b` | Status badge |
| `paper-white` | `#fdfcfe` | Page canvas and card surface |
| `obsidian` | `#1c1c1c` | Body text, and text on every light fill |
| `fog` | `#86848d` | Icon strokes and input borders. Never body text |
| `ash` | `#e9e8ea` | Secondary button fill, tags, card border |
| `bone` | `#f4f2f4` | Light section panels, hover fills, footer |

Surfaces, from the base up: paper white (canvas), bone (light panels), ash (quiet containers), ghost lavender (primary action),
aubergine (dark sections). Sections alternate between paper or bone and aubergine.

### Contrast

Ratios are WCAG 2.x contrast ratios, computed for the exact pairs below.

| Pair | Ratio | Use |
| --- | --- | --- |
| obsidian on paper white | 16.7 | Body text |
| aubergine on paper white | 11.5 | Headings and navigation |
| aubergine on ghost lavender | 9.1 | Primary action text |
| obsidian on ghost lavender | 13.2 | Available, not used |
| paper white on aubergine | 11.5 | Text on dark sections |
| aubergine on periwinkle | 5.0 | Available for a hover state |
| obsidian on cornflower pop | 4.9 | Accent button text |
| obsidian on buttercream | 16.5 | Accent button text |
| obsidian on blush mist | 13.2 | Accent button text |
| obsidian on mint signal | 7.3 | Status badge text |
| obsidian on ash | 13.9 | Secondary button and tag text |
| obsidian at 70% on paper white (`#605f60`) | 6.2 | Muted text |

Pairs that fail and must not be used for text:

| Pair | Ratio | What the site does instead |
| --- | --- | --- |
| fog on paper white | 3.6 | Fog is for icons and input borders only. Muted text is obsidian at 70%. |
| paper white on cornflower pop | 3.4 | Obsidian text on cornflower pop |
| white on mint signal | 2.3 | Obsidian text on mint signal |
| periwinkle on paper white | 2.3 | Periwinkle is decorative only |

Input borders use fog (3.6:1 against paper white), not ash. The 3:1 minimum for the boundary of a control applies to inputs,
whose edge is how a person finds them. Cards use the lighter ash border, because a card is identified by its content.

## Typography

- **Family:** Inter, loaded as a variable font through `next/font`. The reference's custom face is not available, so Inter
  stands in at the weights the reference names for its substitute.
- **Weight:** 350 everywhere by default. The reference reserves 400 for body copy that needs more presence; the site uses 350
  for body text too, and applies 400 only where a line must stand out on its own.
- **Tracking:** -0.025em at every size.
- **Scale:**

| Token | Size | Line height | Use |
| --- | --- | --- | --- |
| `text-caption` | 13px | 1.35 | Tags and fine print |
| `text-body-sm` | 15px | 1.4 | Navigation, buttons, dense UI |
| `text-body` | 16px | 1.4 | Body copy |
| `text-subheading` | 20px | 1.35 | Card titles |
| `text-heading-sm` | 24px | 1.25 | Section subheadings |
| `text-heading` | 30px | 1.21 | Section headings |
| `text-heading-lg` | 64px | 1.1 | Page headings from `md` up |
| `text-display` | 96px | 1.0 | Hero headings from `md` up |

Display sizes step down on small screens. Below `md`, the hero heading uses 52px (`text-[3.25rem]`) and the large heading
uses 40px (`text-[2.5rem]`). At 96px a hero line does not fit a 375px screen, so the mobile sizes are a requirement, not a choice.

Line height falls to 1.0 to 1.1 at 64px and above. Body text stays at 1.4, and no line height goes above 1.4 for body copy.

## Shape and layout

- **Pill geometry:** 100px radius for buttons, navigation and tags. The pill is the system's signature.
- **Cards:** 24px radius, with a 1px ash border and no shadow.
- **Links:** 32px radius where a link is shown as a block.
- **Radius floor:** no radius below 24px on cards, and no radius below 16px on any other container.
- **Page width:** 1200px maximum.
- **Section gap:** 64px.
- **Card padding:** 24px below `md`, and 48px from `md` up.
- **Element gap:** 8 to 16px.
- **Base unit:** 4px. Spacing uses multiples of it.
- **Touch targets:** at least 44px high (`min-h-11`), for every control.

## Elevation

The system is flat. The only shadow is the glow on the primary action: `0px 0px 4px 0px rgb(226 223 254)`, the
`shadow-glow` token. Cards and panels separate by border and padding. There are no gradients, no patterns and no background images.

## Components

These classes live in `components/ui.ts`.

- **Primary button:** ghost lavender fill, aubergine text, the glow, and a periwinkle hover. The label is 15px at 350.
- **Secondary button:** ash fill, obsidian text, and a bone hover.
- **Accent buttons:** buttercream, blush mist and cornflower pop fills with obsidian text. Use them in groups of actions, never alone.
- **Navigation link:** aubergine text on a pill, with a bone hover fill.
- **Tag:** ash pill with obsidian caption text, and a ghost lavender hover.
- **Navigation bar:** a sticky paper-white pill, separate from the page, with the logo, the links and the primary action.
- **Form fields:** a fog border, an aubergine focus outline, `aria-invalid` on a failed field and `aria-describedby` linking the error.
- **Status badge:** mint signal fill with obsidian text.

## Accessibility

- Every interactive element has a visible focus ring: a 2px aubergine outline, offset by 2px.
- Colour is never the only signal. An error has text, and a status has a label.
- Motion follows the [Motion](#motion) section. Reduced motion turns every animation off.
- Form errors are announced: each field links its error with `aria-describedby`, and the planner's review step has a live region.
- Headings follow the document order, and each page has one `h1`.

## Motion

The reference supplied for this project has no motion guidance. The motion below is a decision of this site. It is written
here so that it can be reviewed like any other visual rule.

Principles:

- Motion shows order and arrival. It does not decorate.
- Content is visible without script, and an animation starts from its first frame. Nothing waits on an animation to be read.
- Only opacity and transform animate. Nothing animates layout, so nothing shifts while it moves.
- Reduced motion turns every animation off, and each element is shown in its final state.

Tokens, in `app/global.css`:

| Token | Value | Use |
| --- | --- | --- |
| `--ease-standard` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | Every entrance and reveal |
| `--duration-enter` | 720ms | Hero entrance and scroll reveals |
| `--duration-step` | 360ms | A planner step arriving |
| Colour transition | 150ms | Buttons, navigation and tags (`components/ui.ts`) |

Patterns:

| Pattern | Where | How it works |
| --- | --- | --- |
| Entrance | Home hero, plan page head | `.enter`, staggered with `.delay-1` to `.delay-3` (80ms steps) |
| Scroll reveal | Cards, lists and section headings | `.reveal`. A scroll timeline where the browser has one. Elsewhere, `components/reveal-fallback.tsx` uses an IntersectionObserver. |
| Reading progress | Every page | `.scroll-progress`, a 3px periwinkle bar driven by the scroll position. Not shown where scroll timelines are missing. |
| Planner step | Plan page | `.enter-step` on each step section. It plays when the reader moves to a step. |

The fallback is the one place where the page hides content, and only after the script has run. It applies to a `.reveal`
item that is still below the fold, and it is never applied under reduced motion. Without it, a browser with no scroll
timelines would show the content with no motion at all.

Not used: parallax, looping or autoplaying animation, motion on hover beyond the colour transitions, and any animation longer
than 720ms.

## Deliberate departures

| The reference says | The site does | Why |
| --- | --- | --- |
| Brand name, wordmark and ghost character | Not used | They are a third party's identity. The site presents Parbe. |
| A vowel in a headline replaced by the ghost | Not used | Same reason. Headlines are set as plain text. |
| Fog for muted text | Obsidian at 70% | Fog on paper white fails WCAG AA for text (3.6:1). |
| Paper white text on cornflower pop | Obsidian text | Paper white on cornflower pop is 3.4:1, which fails. |
| White text on mint signal | Obsidian text | White on mint signal is 2.3:1, which fails. |
| Ash for input borders | Fog | An input's boundary needs 3:1 against the page. Ash is about 1.2:1. |
| Custom face at weight 350 | Inter at weight 350 | The custom face is not available to the project. |
| 96px display on every screen | 52px below `md` | 96px does not fit a phone width. |
| 48px card padding everywhere | 24px below `md` | 48px on a phone leaves too little width for content. |
| Body copy at 400 | Body copy at 350 | The site keeps one weight for a calm reading surface. Use 400 only for a line that must stand out. |

## Do and do not

Do:

- Use 100px radius for every button, navigation container and tag.
- Set text at weight 350, and at -0.025em tracking.
- Use ghost lavender as the primary action, with its glow.
- Alternate light and aubergine sections.
- Use obsidian text on every light fill, and paper white text on aubergine.
- Use the measured pairs in the contrast table, and no others.
- Animate only opacity and transform, and use the motion tokens for timing.

Do not:

- Add a shadow other than the glow on the primary action.
- Use a weight of 600 or more.
- Use a radius below 24px on a card, or below 16px on a smaller element.
- Use a saturated colour outside the palette above.
- Use gradients, patterns or background images.
- Set body text above 16px, or use a line height above 1.4 for body copy.
- Use fog, periwinkle or cornflower pop as text colour on a light surface.
- Animate width, height, margins or any other layout property, or loop an animation.
- Hide content behind an animation, other than the reveal fallback described in Motion.
