// The Parbe mark: a round disc with a horizontal seam. It is a plain shape, not a third party's mascot.
// It is the site's one animated element (DESIGN.md "Motion"): the disc settles in on load, the seam opens to its
// width, and the seam blinks when a link around the logo is hovered or focused. The classes live in global.css.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 text-aubergine ${className}`}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        aria-hidden="true"
        focusable="false"
        className="overflow-visible"
      >
        <g className="logo-mark">
          <rect width="32" height="32" rx="16" className="fill-aubergine" />
          <g className="logo-seam-track">
            <rect x="8" y="13" width="16" height="6" rx="3" className="logo-seam fill-periwinkle" />
          </g>
        </g>
      </svg>
      <span className="text-subheading">Parbe</span>
    </span>
  );
}
