import type { Metadata } from "next";

import { PlanBuilder } from "@/components/plan-builder";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Plan a project",
  description:
    "Answer a few questions and get a requirements document that shows what the Parbe template covers and what remains to build.",
};

export default function PlanPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-[1200px] px-6 pb-24 pt-16 md:px-8">
        <header className="flex max-w-3xl flex-col gap-6">
          <p className="enter text-caption text-obsidian">Plan mode</p>
          <h1 className="enter delay-1 text-[2.5rem] leading-[1.1] text-aubergine md:text-heading-lg">
            Plan the project before you use the template.
          </h1>
          <p className="enter delay-2 text-subheading text-obsidian">
            Answer a few questions. The planner writes a requirements document that names what the
            template covers, what you still need to build, and the rules that apply. Keep the
            document in your new repository and build from it.
          </p>
        </header>
        <div className="mt-16">
          <PlanBuilder />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
