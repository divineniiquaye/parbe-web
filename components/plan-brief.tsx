"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";

import { planFromSearch } from "@/lib/plan/brief";
import { buildRequirements } from "@/lib/plan/requirements";

import { button } from "./ui";

const hint = "text-caption text-obsidian";

// The address is the only input, so the page follows it. The server renders with no address; the
// browser reads the real one after it loads.
function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}
const readSearch = () => window.location.search;
const noSearch = () => "";

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function BriefDocument() {
  const search = useSyncExternalStore(subscribe, readSearch, noSearch);
  const [announcement, setAnnouncement] = useState("");

  const read = useMemo(() => planFromSearch(search), [search]);
  // The date is read when the page renders in the browser, as the planner reads it on its Review step.
  const result = useMemo(
    () => (search === "" ? null : buildRequirements(read.plan, { today: todayIso() })),
    [search, read],
  );

  if (result === null) {
    return (
      <p className={hint}>
        This address has no plan in it. Make one in <Link href="/plan/">the planner</Link>, then
        copy its link for an agent.
      </p>
    );
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(result.markdown);
      setAnnouncement("Requirements document copied to the clipboard.");
    } catch {
      setAnnouncement("Copy failed. Select the document and copy it instead.");
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {read.ignored.length > 0 ? (
        <p className={hint}>
          These parts of the address were ignored: {read.ignored.join(", ")}. The rest was used. A
          choice with no valid value is left at the planner's default.
        </p>
      ) : null}
      {result.issues.length > 0 ? (
        <div className="rounded-card border border-obsidian p-6">
          <p className="text-body-sm text-obsidian">The plan is missing required answers:</p>
          <ul className="mt-2 list-disc pl-5 text-body-sm text-obsidian">
            {result.issues.map((issue) => (
              <li key={issue.message}>{issue.message}</li>
            ))}
          </ul>
        </div>
      ) : null}
      {result.warnings.length > 0 ? (
        <div className="rounded-card border border-ash bg-bone p-6">
          <p className="text-body-sm text-obsidian">Check before you rely on this plan:</p>
          <ul className="mt-2 list-disc pl-5 text-body-sm text-obsidian">
            {result.warnings.map((warning) => (
              <li key={warning}>{warning}</li>
            ))}
          </ul>
        </div>
      ) : null}
      <textarea
        readOnly
        rows={24}
        value={result.markdown}
        aria-label="Requirements document"
        className="w-full resize-y rounded-card border border-fog bg-paper-white p-6 font-mono text-caption leading-[1.5] text-obsidian focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine"
      />
      <div>
        <button type="button" onClick={copy} className={button.primary}>
          Copy the document
        </button>
      </div>
      {/* The region stays mounted so the copy result is announced. */}
      <p aria-live="polite" className="text-body-sm text-obsidian">
        {announcement}
      </p>
    </div>
  );
}
