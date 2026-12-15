// Class strings for the pill controls in DESIGN.md. Every control is at least 44px high.

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine";

const pill =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-pill no-underline " +
  `transition-colors duration-150 ease-out disabled:opacity-50 ${focus}`;

// Sizes from the reference: actions are 16px 32px at 15px; the header and hero actions are larger.
const action = `${pill} px-8 py-4 text-body-sm`;
const large = `${pill} px-8 py-4 text-body`;
const hero = `${pill} px-12 py-4 text-body`;

const primaryFill = "bg-ghost-lavender text-aubergine shadow-glow hover:bg-periwinkle";

export const button = {
  // Primary action: ghost lavender with the violet halo, aubergine text (9.1:1).
  primary: `${action} ${primaryFill}`,
  // The header action: 16px 32px padding at 16px.
  header: `${large} ${primaryFill}`,
  // The centred action under a hero headline: 16px 48px padding at 16px.
  hero: `${hero} ${primaryFill}`,
  // Secondary action: ash surface, obsidian text (13.9:1).
  secondary: `${action} bg-ash text-obsidian hover:bg-bone`,
  // Pastel accents, used in groups. Obsidian text on each (4.9:1 minimum).
  buttercream: `${action} bg-buttercream text-obsidian hover:brightness-95`,
  blush: `${action} bg-blush-mist text-obsidian hover:brightness-95`,
  cornflower: `${action} bg-cornflower-pop text-obsidian hover:brightness-95`,
} as const;

// "See more" link: ghost lavender, 12px 24px at 15px, followed by a small diagonal arrow (SeeMore in see-more.tsx).
export const seeMore = `${pill} px-6 py-3 text-body-sm ${primaryFill}`;

export const navLink =
  "inline-flex min-h-11 items-center gap-1 rounded-pill px-4 text-body-sm text-aubergine no-underline " +
  `transition-colors duration-150 hover:bg-bone ${focus}`;

export const tag =
  "inline-flex items-center rounded-pill bg-ash px-4 py-2 text-caption text-obsidian no-underline " +
  `transition-colors duration-150 hover:bg-ghost-lavender ${focus}`;

// Success badge: mint signal, 8px 16px at 13px. Obsidian text, because white on mint is 2.3:1.
export const badge =
  "inline-flex items-center rounded-pill bg-mint-signal px-4 py-2 text-caption text-obsidian";

// Card surface: paper white, 24px radius, 1px ash border, 48px padding from md up. No shadow.
export const card = "rounded-card border border-ash bg-paper-white p-6 md:p-12";

// Eyebrow above a section heading.
export const eyebrow = "text-caption text-obsidian";
