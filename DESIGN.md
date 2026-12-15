# Design reference

This file holds the visual rules for the Parbe site. The source is the marketing style reference supplied for this project
("lavender candy shop at dusk": a monochromatic violet world of soft pills on a near-white plane, with pastel highlights).
The site follows its palette, type scale, pill geometry, surfaces, hero modes and components. It departs from the reference
only where listed in [Deliberate departures](#deliberate-departures), and each departure has a reason.

Tokens live in `app/global.css`. A visual change updates the tokens first, then this file, in the same change.

## Brand

- **Name:** Parbe. The reference's brand name, wordmark and ghost character are not used anywhere on the site.
- **Mark:** an original mark, a round aubergine disc with a periwinkle seam (`app/icon.svg`, `components/logo.tsx`).
  It plays the part the reference gives its mascot: see [Mark in a headline](#mark-in-a-headline).
- **Voice:** plain, factual and specific. The site describes a template and its limits, and does not overstate them.

## Colour

| Token | Value | Role |
| --- | --- | --- |
| `aubergine` | `#3c315b` | Primary brand. Headings, navigation text, focus outlines, dark sections, the mark |
| `ghost-lavender` | `#e2dffe` | Primary action fill, with the glow shadow. Step numbers |
| `periwinkle` | `#ab9ff2` | Primary action hover, the seam of the mark, the mark on dark surfaces, the reading-progress bar. Never text on light surfaces |
| `cornflower-pop` | `#4a87f2` | Accent button, used rarely |
| `buttercream` | `#ffffc4` | Accent button |
| `blush-mist` | `#ffdadc` | Accent button |
| `mint-signal` | `#2ec08b` | Status badge |
| `paper-white` | `#fdfcfe` | Page canvas, card surface, the navigation pill, text on dark surfaces |
| `obsidian` | `#1c1c1c` | Body text, and text on every light fill |
| `fog` | `#86848d` | Icon strokes and input borders. Never body text |
| `ash` | `#e9e8ea` | Secondary button fill, tags, card and navigation border |
| `bone` | `#f4f2f4` | Light section panels, the light hero, hover fills, footer |
| `dusk` | `#615b74` | The muted gray-violet panel. Aubergine and fog mixed 50/50, so it adds no new hue |

Surfaces, from the base up: paper white (canvas), bone (light panels), ash (quiet containers), ghost lavender (primary
action), dusk (tonal bridge), aubergine (dark sections). Sections alternate between light and dusk or aubergine.

### Contrast

Ratios are WCAG 2.x contrast ratios, computed for the exact pairs below.

| Pair | Ratio | Use |
| --- | --- | --- |
| obsidian on paper white | 16.7 | Body text |
| aubergine on paper white | 11.5 | Headings, navigation, the mark on light surfaces |
| aubergine on ghost lavender | 9.1 | Primary action text |
| paper white on aubergine | 11.5 | Text on dark sections |
| paper white on dusk | 6.3 | Text on the dusk panel |
| ghost lavender against dusk | 5.0 | Edge of the primary action on the dusk panel |
| periwinkle on aubergine | 5.0 | The mark on dark sections |
| aubergine on periwinkle | 5.0 | Primary action text on hover |
| obsidian on cornflower pop | 4.9 | Accent button text |
| obsidian on buttercream | 16.5 | Accent button text |
| obsidian on blush mist | 13.2 | Accent button text |
| obsidian on mint signal | 7.3 | Status badge text |
| obsidian on ash | 13.9 | Secondary button and tag text |
| obsidian at 70% on paper white (`#605f60`) | 6.2 | Muted text in the docs |
| dusk on paper white | 6.3 | File name on the plan sketch |
| paper white on the window surface (`#463b63`) | 9.9 | Repository window text in the hero |
| paper white at 80% on the window surface | 7.0 | Window title and caption |
| paper white at 70% on the window surface | 5.8 | Notes in the repository tree |
| ghost lavender on the window surface | 7.9 | Top-level folders in the repository tree |

Pairs that fail and must not be used for text or for a shape that carries meaning:

| Pair | Ratio | What the site does instead |
| --- | --- | --- |
| fog on paper white | 3.6 | Fog is for icons and input borders only. Muted text is obsidian at 70%. |
| paper white on cornflower pop | 3.4 | Obsidian text on cornflower pop |
| white on mint signal | 2.3 | Obsidian text on mint signal |
| periwinkle on paper white | 2.3 | Periwinkle is decorative on light surfaces. The mark there is aubergine. |

Input borders use fog (3.6:1 against paper white), not ash. The 3:1 minimum for the boundary of a control applies to inputs,
whose edge is how a person finds them. Cards use the lighter ash border, because a card is identified by its content.

## Typography

- **Family:** Inter, loaded as a variable font through `next/font`. The reference's custom face is not available, so Inter
  stands in, as the reference itself suggests.
- **Weight:** 350 by default, for display and interface text. 400 for body copy that needs more presence: the body text of
  cards uses 400 (`font-normal`). Nothing is set at 600 or more.
- **Tracking:** -0.025em at every size. Each size token carries its letter spacing in pixels.
- **Scale:**

| Token | Size | Line height | Tracking | Use |
| --- | --- | --- | --- | --- |
| `text-caption` | 13px | 1.35 | -0.325px | Tags, badges, eyebrows, fine print |
| `text-body-sm` | 15px | 1.4 | -0.375px | Navigation, buttons, dense UI |
| `text-body` | 16px | 1.4 | -0.4px | Body copy, card text, the header and hero actions |
| `text-subheading` | 20px | 1.35 | -0.5px | Lead paragraphs |
| `text-heading-sm` | 24px | 1.25 | -0.6px | Planner section headings |
| `text-heading` | 30px | 1.21 | -0.75px | Card titles |
| `text-heading-lg` | 64px | 1.1 | -1.6px | Section headings and page headings from `md` up |
| `text-display-md` | 80px | 1.1 | -2px | Hero headlines from `md` up |
| `text-display` | 96px | 1.0 | -2.4px | Reserved for a single-line hero |

Display sizes step down on small screens: hero headlines use 44 to 52px below `md`, and section headings use 40px.
At 80px and above a hero line does not fit a 375px screen, so the mobile sizes are a requirement, not a choice.

Line height falls to 1.0 to 1.1 at 64px and above. Body text stays at 1.4, and no line height goes above 1.4 for body copy.

## Shape and layout

- **Pill geometry:** 100px radius for buttons, navigation and tags. The pill is the system's signature.
- **Cards:** 24px radius, a 1px ash border, no shadow.
- **Links:** 32px radius where a link is shown as a block.
- **Radius floor:** no radius below 24px on cards, and no radius below 16px on any other container.
- **Page width:** 1200px maximum.
- **Section padding:** 96px vertical, 128px from `md` up. Hero sections are taller.
- **Card padding:** 24px below `md`, and 48px from `md` up.
- **Element gap:** 8 to 16px.
- **Base unit:** 4px. Spacing uses multiples of it.
- **Touch targets:** at least 44px high (`min-h-11`), for every control.

## Elevation

The system is flat. The only shadow is the glow on the primary action: `0px 0px 4px 0px rgb(226 223 254)`, the
`shadow-glow` token. Cards and panels separate by border and padding. There are no gradients, no patterns and no background images.

The one layered surface is the repository window in the dark hero: paper white at 5% over aubergine (`#463b63`), with a
paper white border at 15%. Depth elsewhere comes from the page stack in [Motion](#motion), not from shadows.

## Imagery

No photography, no screenshots and no abstract graphics. Type carries the page. The mark is the only recurring drawn
element, and it appears inline within headlines.

Two drawings show real content, and nothing else is drawn:

- **Repository window** (`components/repo-window.tsx`): the template's folders and three of its rules, in the dark hero.
  Every path in it exists in the template repository, so update it when the layout changes.
- **Plan sketch** (in `app/page.tsx`): a sheet with the section headings the planner really writes and grey lines for the
  text, on a periwinkle sheet set behind it. It is an illustration, hidden from assistive technology.

Icons are lucide line icons at 20px, stroke 1.75, aubergine on a 48px ghost lavender circle (the icon chip). They mark
capability cards and extension links, and they are hidden from assistive technology because the text beside them says the same.

## Components

The class strings live in `components/ui.ts`; the components are named below.

- **Pill navigation bar** (`site-header.tsx`, `site-nav.tsx`): a sticky paper-white capsule with an ash border, apart from
  the page. The logo sits on the left, then the links at 15px in aubergine, the search button and the header action, with
  24 to 48px between the groups. Links that open a menu carry a small chevron; the chevron turns when the menu is open.
  Menus are disclosure panels: paper-white cards with pill links, closed by Escape, by a click outside or by choosing a link.
  On the home and plan pages the bar floats over the hero.
- **Search button:** an aubergine magnifying glass with no fill and no border. It opens the docs search.
- **Header action** (`button.header`): ghost lavender, aubergine text, 16px 32px padding at 16px, with the glow.
- **Hero action** (`button.hero`): the same fill, 16px 48px padding at 16px, centred under a hero headline.
- **Action** (`button.primary`): the same fill, 16px 32px padding at 15px.
- **Secondary action** (`button.secondary`): ash fill, obsidian text, a bone hover.
- **Pastel accent set** (`button.buttercream`, `button.blush`, `button.cornflower`): the same size, obsidian text. Used in
  groups with an 8px gap, never alone.
- **See more link** (`see-more.tsx`): ghost lavender pill, 12px 24px padding at 15px, followed by a small diagonal arrow.
  The secondary way out of a section.
- **Dark hero:** aubergine, paper-white headline at 80px, centred on two or three lines, a badge above and the hero action below.
- **Light hero:** paper white or bone, aubergine headline at 64 to 80px with the mark in place of a letter, and a see more
  link or a lead paragraph below. The plan page head is a light hero.
- **Dusk panel:** the tonal bridge between light and dark: paper-white text on dusk with one hero action, beside the plan
  sketch from two columns up.
- **Logo lockup** (`logo.tsx`): the round mark and the word Parbe in aubergine.
- **Success badge** (`badge`): mint signal, 8px 16px padding at 13px, obsidian text.
- **Card surface** (`card`): paper white, 24px radius, 1px ash border, 48px padding from `md` up. Title at 30px, body at
  16px weight 400. A capability card starts with an icon chip; its border turns periwinkle on hover.
- **Section head:** the eyebrow and heading on the left and the section's see more link on the right, aligned to the
  heading's last line. On small screens the link sits below the heading.
- **Extension link card:** a 24px radius paper-white card with an icon chip, the name, and a small diagonal arrow that
  moves up and right on hover.
- **Planner:** the steps are bone pills with a numbered paper-white dot; the current step is aubergine with a periwinkle
  dot. From `lg` up the steps stay in view while the form scrolls. The form sits on a card, and status messages appear
  between Back and Next, where the reader acted.
- **Tag** (`tag`): ash pill with obsidian caption text, a ghost lavender hover.
- **Form fields:** a fog border, an aubergine focus outline, `aria-invalid` on a failed field and `aria-describedby` linking the error.

### Mark in a headline

The reference replaces a vowel in a display headline with its mascot. The site does the same with its own mark
(`components/mark-letter.tsx`), always in place of the letter "o", whose shape it shares.

- Use it once per screen, in a display or large headline only.
- The heading carries its whole text in `aria-label`, so screen readers read the word whole. The letter also stays in the
  text, hidden visually, for search and copying. The drawing is hidden from assistive technology.
- On light surfaces the mark is aubergine with a periwinkle seam. On aubergine it is periwinkle with a paper-white seam.

## Accessibility

- Every interactive element has a visible focus ring: a 2px aubergine outline, offset by 2px.
- Colour is never the only signal. An error has text, and a status has a label.
- Menus expose `aria-expanded` and `aria-controls`, and Escape returns focus to the button that opened them.
- Motion follows the [Motion](#motion) section. Reduced motion turns every animation off.
- Form errors are announced: each field links its error with `aria-describedby`, and the planner's review step has a live region.
- Headings follow the document order, and each page has one `h1`.

## Motion

The reference supplied for this project has no motion guidance. The motion below is a decision of this site. It is written
here so that it can be reviewed like any other visual rule.

Principles:

- Motion shows order and arrival. It does not decorate.
- Content is visible without script, and an animation starts from its first frame. Nothing waits on an animation to be read.
- Only opacity and transform animate, plus brightness on a page leaving the stack. Nothing animates layout, so nothing
  shifts while it moves.
- Reduced motion turns every animation off, and each element is shown in its final state.

Tokens, in `app/global.css`:

| Token | Value | Use |
| --- | --- | --- |
| `--ease-standard` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | Every entrance and reveal |
| `--duration-enter` | 720ms | Hero entrance and scroll reveals |
| `--duration-step` | 360ms | A planner step arriving |
| Menu drop | 160ms | A navigation menu opening |
| Colour transition | 150ms | Buttons, navigation and tags (`components/ui.ts`) |

Patterns:

| Pattern | Where | How it works |
| --- | --- | --- |
| Entrance | Home hero, plan page head | `.enter`, staggered with `.delay-1` to `.delay-3` (80ms steps) |
| Scroll reveal | Cards, lists, section headings and links | `.reveal`: the item unrolls from its top edge, turning down from -38 degrees as it fades in, like a sheet folded down onto the page. A scroll timeline where the browser has one. Elsewhere, `components/reveal-fallback.tsx` uses an IntersectionObserver. |
| Page stack | Home page bands | `.page`: each band is a sheet that overlaps the one before by 40px, with 40px rounded top corners. As a band leaves through the top it tips back from its top edge (9 degrees), shrinks to 93% and dims, so the next sheet rolls over it. The obsidian backdrop shows at the edges. Scroll timelines only; without them the bands stay stacked and still. |
| Reading progress | Every page | `.scroll-progress`, a 3px periwinkle bar driven by the scroll position. Not shown where scroll timelines are missing. |
| Planner step | Plan page | `.enter-step` on each step section. It plays when the reader moves to a step. |
| Menu | Navigation | `.menu-panel` drops 8px into place when it opens. |

The fallback is the one place where the page hides content, and only after the script has run. It applies to a `.reveal`
item that is still below the fold, and it is never applied under reduced motion.

Not used: parallax (the page stack follows the scroll one to one), looping or autoplaying animation, motion on hover beyond the colour transitions, and any animation longer
than 720ms.

## Deliberate departures

| The reference says | The site does | Why |
| --- | --- | --- |
| Brand name, wordmark and ghost character | Not used | They are a third party's identity. The site presents Parbe. |
| The ghost replaces a vowel, in periwinkle | The Parbe mark replaces an "o", in aubergine on light surfaces | The ghost is a third party's mascot. Periwinkle on paper is 2.3:1, too faint for a shape that stands for a letter. |
| Fog for muted text | Obsidian at 70% | Fog on paper white fails WCAG AA for text (3.6:1). |
| White text on the success badge | Obsidian text | White on mint signal is 2.3:1, which fails. |
| Paper white text on cornflower pop | Obsidian text | Paper white on cornflower pop is 3.4:1, which fails. |
| Ash for input borders | Fog | An input's boundary needs 3:1 against the page. Ash is about 1.2:1. |
| A chevron on every navigation link | A chevron only on links that open a menu | A chevron promises a menu. "Plan" goes straight to its page. |
| A 32px search button | A 44px search button | Every control is at least 44px high, for touch. |
| A muted purple panel, colour unspecified | `dusk`, aubergine and fog mixed 50/50 | The reference names the panel but not its value. The mix stays inside the palette and carries paper-white text at 6.3:1. |
| Custom face at weight 350 | Inter at weight 350 | The custom face is not available to the project. |
| 80 to 96px display on every screen | 44 to 52px below `md` | A display line does not fit a phone width. |
| 48px card padding everywhere | 24px below `md` | 48px on a phone leaves too little width for content. |

## Do and do not

Do:

- Use 100px radius for every button, navigation container and tag.
- Set text at weight 350, card body text at 400, and -0.025em tracking at every size.
- Use ghost lavender as the primary action, with its glow.
- Alternate light and dark sections: paper or bone, then dusk or aubergine.
- Use obsidian text on every light fill, and paper white text on aubergine and dusk.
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
- Put the mark in more than one headline per screen, or in body text.
- Animate width, height, margins or any other layout property, or loop an animation.
- Hide content behind an animation, other than the reveal fallback described in Motion.
