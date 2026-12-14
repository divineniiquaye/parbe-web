// The Parbe mark: a rounded square with a horizontal seam. It is a plain shape, not a third party's mascot.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 text-aubergine ${className}`}>
      <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <rect width="32" height="32" rx="16" className="fill-aubergine" />
        <rect x="8" y="13" width="16" height="6" rx="3" className="fill-periwinkle" />
      </svg>
      <span className="text-subheading">Parbe</span>
    </span>
  );
}
