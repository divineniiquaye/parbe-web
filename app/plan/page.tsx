import type { Metadata } from "next";

import { MarkLetter } from "@/components/mark-letter";
import { PlanBuilder } from "@/components/plan-builder";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { badge } from "@/components/ui";

export const metadata: Metadata = {
  title: "Plan a project",
  description:
    "Answer a few questions and get a requirements document that shows what the Parbe template covers and what remains to build.",
};

// The head is the light hero from DESIGN.md: a bone panel under the floating bar, aubergine type, the mark in
// place of a letter. The planner sits below it on paper.
export default function PlanPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="-mt-[78px] md:-mt-[88px]">
        <header className="bg-bone">
          <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-6 px-6 pb-20 pt-40 text-center md:px-8 md:pb-24 md:pt-48">
            <span className={`enter ${badge}`}>Runs in your browser · nothing is sent</span>
            <h1
              aria-label="Plan your project before you build it."
              className="enter delay-1 max-w-4xl text-[2.75rem] leading-[1.05] tracking-[-1.1px] text-aubergine md:text-heading-lg"
            >
              Plan y<MarkLetter />
              ur project before you build it.
            </h1>
            <p className="enter delay-2 max-w-2xl text-subheading text-obsidian">
              Answer a few questions. The planner writes a requirements document that names what the
              template covers, what you still need to build, and the rules that apply. Keep the
              document in your new repository and build from it.
            </p>
          </div>
        </header>
        <div className="mx-auto max-w-[1200px] px-6 py-16 md:px-8 md:py-24">
          <PlanBuilder />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
