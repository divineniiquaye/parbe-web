// The Parbe mark set inline in a display headline, in place of the letter "o" (DESIGN.md, "Mark in a headline").
// The reference puts its own mascot there; Parbe uses its own round mark instead. The letter stays in the text
// for screen readers, search and copying, and the drawing is hidden from assistive technology.
//
// On light surfaces the mark is aubergine with a periwinkle seam: periwinkle alone is 2.3:1 on paper, too faint for
// a shape that stands for a letter. On aubergine surfaces it is periwinkle (5.0:1) with a paper-white seam.
export function MarkLetter({
  letter = "o",
  tone = "light",
}: {
  letter?: string;
  tone?: "light" | "dark";
}) {
  const disc = tone === "dark" ? "fill-periwinkle" : "fill-aubergine";
  const seam = tone === "dark" ? "fill-paper-white" : "fill-periwinkle";

  return (
    <>
      <span className="sr-only">{letter}</span>
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        focusable="false"
        className="mx-[0.02em] inline-block size-[0.72em] align-[-0.02em]"
      >
        <rect width="32" height="32" rx="16" className={disc} />
        <rect x="8" y="13" width="16" height="6" rx="3" className={seam} />
      </svg>
    </>
  );
}
