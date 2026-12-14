// Class strings for the pill controls in DESIGN.md. Every control is at least 44px high.

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-pill px-6 py-3 text-body-sm " +
  "transition-colors duration-150 ease-out no-underline focus-visible:outline-2 " +
  "focus-visible:outline-offset-2 focus-visible:outline-aubergine disabled:opacity-50";

export const button = {
  // Primary action: ghost lavender with the violet halo, aubergine text (9.1:1).
  primary: `${base} bg-ghost-lavender text-aubergine shadow-glow hover:bg-periwinkle`,
  // Secondary action: ash surface, obsidian text (13.9:1).
  secondary: `${base} bg-ash text-obsidian hover:bg-bone`,
  // Pastel accents for groups of actions. Obsidian text on each (4.9:1 minimum).
  buttercream: `${base} bg-buttercream text-obsidian hover:brightness-95`,
  blush: `${base} bg-blush-mist text-obsidian hover:brightness-95`,
  cornflower: `${base} bg-cornflower-pop text-obsidian hover:brightness-95`,
} as const;

export const navLink =
  "inline-flex min-h-11 items-center rounded-pill px-4 text-body-sm text-aubergine no-underline " +
  "transition-colors duration-150 hover:bg-bone focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "focus-visible:outline-aubergine";

export const tag =
  "inline-flex items-center rounded-pill bg-ash px-4 py-2 text-caption text-obsidian no-underline " +
  "transition-colors duration-150 hover:bg-ghost-lavender focus-visible:outline-2 " +
  "focus-visible:outline-offset-2 focus-visible:outline-aubergine";
