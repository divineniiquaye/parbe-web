"use client";

import Link from "next/link";
import {
  type ChangeEvent,
  type ReactNode,
  useId,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";

import { briefLinkIsLong, briefUrl, normalizePlan } from "@/lib/plan/brief";
import { buildHandoff, isLocalFolder, opensApp, type TargetId, TARGETS } from "@/lib/plan/handoff";
import { detectPlatform, isMobile, type Platform } from "@/lib/plan/platform";
import {
  buildRequirements,
  COMPLIANCE,
  type ComplianceId,
  EMPTY_PLAN,
  FEATURES,
  groupedBuildFeatures,
  HOSTING,
  type HostingId,
  MOBILE_STACKS,
  type MobileStackId,
  planFileName,
  type PlanInput,
  PRODUCT_KINDS,
  type ProductKind,
  SCALE,
  type ScaleId,
  SIGN_UP,
  type SignUpId,
  type StageId,
  STAGES,
} from "@/lib/plan/requirements";

import { button } from "./ui";

const STEPS = ["Basics", "Users", "Features", "Delivery", "Review"] as const;

// Inputs take a fog border: fog is 3.6:1 on paper, above the 3:1 needed to see a control's edge.
const inputClass =
  "w-full min-w-0 rounded-card border border-fog bg-paper-white px-4 py-3 text-body text-obsidian " +
  "placeholder:text-obsidian/60 focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "focus-visible:outline-aubergine aria-invalid:border-obsidian";

const label = "text-body-sm text-obsidian";
const hint = "text-caption text-obsidian";
const errorText = "text-caption text-obsidian underline decoration-2 underline-offset-4";

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    // Each step mounts its own section, so enter-step plays when the reader moves to a step.
    <section className="enter-step flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h2 className="text-heading-sm text-aubergine">{title}</h2>
        {description ? <p className="text-body-sm text-obsidian">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}

function TextField({
  name,
  label: text,
  value,
  onChange,
  hintText,
  error,
  multiline = false,
  rows = 4,
  placeholder,
  maxLength,
}: {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  hintText?: string;
  error?: string;
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
  maxLength?: number;
}) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hintText ? hintId : null, error ? errorId : null].filter(Boolean).join(" ");
  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    onChange(event.target.value);
  const common = {
    id,
    name,
    value,
    placeholder,
    maxLength,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy || undefined,
    className: inputClass,
    onChange: handleChange,
  };

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={label}>
        {text}
      </label>
      {multiline ? <textarea rows={rows} {...common} /> : <input type="text" {...common} />}
      {hintText ? (
        <p id={hintId} className={hint}>
          {hintText}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className={errorText}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

function RadioGroup<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: Record<T, string>;
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-body-sm text-obsidian">{legend}</legend>
      {(Object.keys(options) as T[]).map((option) => (
        <label
          key={option}
          className="flex min-h-11 cursor-pointer items-start gap-3 rounded-card border border-ash bg-paper-white px-4 py-3 text-body-sm text-obsidian has-[:checked]:border-aubergine"
        >
          <input
            type="radio"
            name={name}
            value={option}
            checked={value === option}
            onChange={() => onChange(option)}
            className="mt-1 size-4 shrink-0 accent-aubergine"
          />
          <span>{options[option]}</span>
        </label>
      ))}
    </fieldset>
  );
}

function CheckboxGroup({
  legend,
  options,
  values,
  onChange,
}: {
  legend: string;
  options: readonly { id: string; label: string; note?: string; guide?: string }[];
  values: readonly string[];
  onChange: (values: string[]) => void;
}) {
  const toggle = (id: string) => {
    onChange(values.includes(id) ? values.filter((value) => value !== id) : [...values, id]);
  };

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-body-sm text-obsidian">{legend}</legend>
      {options.map((option) => (
        <label
          key={option.id}
          className="flex min-h-11 cursor-pointer items-start gap-3 rounded-card border border-ash bg-paper-white px-4 py-3 has-[:checked]:border-aubergine"
        >
          <input
            type="checkbox"
            name={option.id}
            checked={values.includes(option.id)}
            onChange={() => toggle(option.id)}
            className="mt-1 size-4 shrink-0 accent-aubergine"
          />
          <span className="flex flex-col gap-1">
            <span className="text-body-sm text-obsidian">{option.label}</span>
            {option.note ? <span className={hint}>{option.note}</span> : null}
            {option.guide ? (
              <Link
                href={option.guide}
                className="text-caption text-aubergine underline underline-offset-4"
              >
                Read the guide
              </Link>
            ) : null}
          </span>
        </label>
      ))}
    </fieldset>
  );
}

const PLATFORM_NAMES: Record<Platform, string> = {
  ios: "an iPhone or iPad",
  android: "an Android device",
  macos: "a Mac",
  windows: "a Windows computer",
  linux: "a Linux computer",
  other: "a device without a desktop app for these tools",
};

const FOLDER_EXAMPLES: Partial<Record<Platform, string>> = {
  macos: "/Users/you/code/acme",
  windows: "C:\\code\\acme",
  linux: "/home/you/code/acme",
};

// The platform never changes while the page is open, so there is nothing to subscribe to.
const subscribeNever = () => () => {};

function readPlatform(): Platform {
  const hints = navigator as Navigator & { userAgentData?: { platform?: string } };
  return detectPlatform({
    userAgent: navigator.userAgent,
    platform: hints.userAgentData?.platform,
    maxTouchPoints: navigator.maxTouchPoints,
  });
}

function readCanShare(): boolean {
  return typeof navigator.share === "function";
}

function PlanHandoff({
  markdown,
  blocked,
  announce,
}: {
  markdown: string;
  blocked: boolean;
  announce: (message: string) => void;
}) {
  // The static export renders without a browser; the platform is read once the page runs.
  const platform = useSyncExternalStore(subscribeNever, readPlatform, () => null);
  const canShare = useSyncExternalStore(subscribeNever, readCanShare, () => false);
  const [folder, setFolder] = useState("");

  if (platform === null) {
    return null;
  }

  const desktop = FOLDER_EXAMPLES[platform] !== undefined;
  const folderError =
    folder.trim() !== "" && !isLocalFolder(folder.trim())
      ? `Use a full path, such as ${FOLDER_EXAMPLES[platform]}.`
      : undefined;

  // The link follows at once: waiting on the clipboard would lose the click that lets a
  // browser hand a link to an app.
  const send = (tool: string, clipboard: string, next: string, retry: string) => {
    navigator.clipboard.writeText(clipboard).then(
      () => announce(`Opening ${tool}. Plan copied. ${next}${retry}`),
      () =>
        announce(
          `Opening ${tool}. The plan was not copied: select the preview and copy it.${retry}`,
        ),
    );
  };

  // A share sheet needs the click that asked for it, so the page shares first and copies nothing.
  const share = (tool: string, text: string) => {
    navigator.share({ text }).then(
      () => announce(`Plan shared. Send it in ${tool}.`),
      (error: unknown) =>
        announce(
          error instanceof DOMException && error.name === "AbortError"
            ? "Sharing cancelled."
            : `Sharing failed. Use Copy Markdown, then paste the plan into ${tool}.`,
        ),
    );
  };

  return (
    <div className="flex flex-col gap-6 rounded-card border border-ash p-6">
      <div className="flex flex-col gap-2">
        <h3 className="text-body text-aubergine">Start building</h3>
        <p className={hint}>
          You are on {PLATFORM_NAMES[platform]}, so each button opens the{" "}
          {isMobile(platform) ? "phone app" : "desktop app"} where one exists. It copies the plan
          first, and sends it only to the tool you choose.
        </p>
      </div>
      {desktop ? (
        <TextField
          name="folder"
          label="Project folder on this computer (optional)"
          value={folder}
          onChange={setFolder}
          placeholder={FOLDER_EXAMPLES[platform]}
          hintText="Claude Code and Codex open in this folder. OpenCode needs it to fill in the prompt."
          error={folderError}
        />
      ) : null}
      <ul className="grid gap-4 sm:grid-cols-2">
        {(Object.keys(TARGETS) as TargetId[]).map((target) => {
          const name = TARGETS[target];
          const handoff = buildHandoff(target, { platform, markdown, folder, canShare });
          if (blocked || !handoff.available) {
            return (
              <li key={target} className="flex flex-col gap-2">
                <button type="button" disabled className={button.secondary}>
                  {name}
                </button>
                <p className={hint}>
                  {handoff.available
                    ? "Fix the fields on the earlier steps first."
                    : handoff.reason}
                </p>
              </li>
            );
          }
          const app = opensApp(handoff.url);
          const fallback = handoff.fallback;
          const fallbackCopy = fallback?.copy;
          const retry = fallback ? ` If nothing opens, use ${fallback.label}.` : "";
          return (
            <li key={target} className="flex flex-col gap-2">
              <a
                href={handoff.url}
                onClick={(event) => {
                  if (handoff.share === undefined) {
                    send(name, handoff.clipboard, handoff.next, retry);
                    return;
                  }
                  event.preventDefault();
                  share(name, handoff.share);
                }}
                // A web page opens in a new tab so the plan stays here; an app link leaves the page as it is.
                target={app ? undefined : "_blank"}
                rel={app ? undefined : "noopener noreferrer"}
                className={button.secondary}
              >
                {name}
              </a>
              <p className={hint}>
                Opens {handoff.opens}.{" "}
                {handoff.prefilled
                  ? "The prompt is filled in for you."
                  : "Paste the plan from the clipboard."}
              </p>
              {fallback ? (
                <a
                  href={fallback.url}
                  onClick={
                    fallbackCopy
                      ? () =>
                          send(`${name} on the web`, fallbackCopy.clipboard, fallbackCopy.next, "")
                      : undefined
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center self-start text-caption text-aubergine underline underline-offset-4"
                >
                  {fallback.label}
                </a>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function AgentLink({
  plan,
  issues,
  announce,
}: {
  plan: PlanInput;
  issues: readonly { message: string }[];
  announce: (message: string) => void;
}) {
  // A link to a plan with missing answers would send an agent to a document with gaps. The check runs on
  // the plan the link carries, which can differ from the raw answers.
  if (issues.length > 0) {
    return (
      <div className="flex flex-col gap-2 rounded-card border border-ash p-6">
        <h3 className="text-body text-aubergine">Give the plan to an agent</h3>
        <p className={hint}>The link needs these answers fixed first:</p>
        <ul className="list-disc pl-5 text-body-sm text-obsidian">
          {issues.map((issue) => (
            <li key={issue.message}>{issue.message}</li>
          ))}
        </ul>
      </div>
    );
  }

  const url = briefUrl(plan);
  const copy = () => {
    navigator.clipboard.writeText(url).then(
      () => announce("Link copied. Paste it into your agent's prompt."),
      () => announce("Copy failed. Select the link and copy it instead."),
    );
  };

  return (
    <div className="flex flex-col gap-4 rounded-card border border-ash p-6">
      <div className="flex flex-col gap-2">
        <h3 className="text-body text-aubergine">Give the plan to an agent</h3>
        <p className={hint}>
          Paste this link into your agent&apos;s prompt. The agent reads the answers from the link
          and follows the instructions on the page it opens. Opening the link sends its contents to
          GitHub, which hosts this site, so share it only with tools you trust.
        </p>
      </div>
      <input
        readOnly
        value={url}
        aria-label="Link for an agent"
        onFocus={(event) => event.currentTarget.select()}
        className={inputClass}
      />
      {briefLinkIsLong(url) ? (
        <p className={hint}>
          This link is long. Some apps cut long links short, so shorten the records, integrations or
          notes.
        </p>
      ) : null}
      <div>
        <button type="button" onClick={copy} className={button.secondary}>
          Copy the link
        </button>
      </div>
    </div>
  );
}

export function PlanBuilder() {
  const [plan, setPlan] = useState<PlanInput>(EMPTY_PLAN);
  const [step, setStep] = useState(0);
  const [attempted, setAttempted] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const preview = useMemo(() => buildRequirements(plan), [plan]);
  const linkIssues = useMemo(() => buildRequirements(normalizePlan(plan)).issues, [plan]);
  const issueFor = (field: "projectName" | "summary") =>
    attempted ? preview.issues.find((issue) => issue.field === field)?.message : undefined;

  const update = <K extends keyof PlanInput>(key: K, value: PlanInput[K]) =>
    setPlan((current) => ({ ...current, [key]: value }));

  const setCompliance = (next: ComplianceId[]) => {
    // "None identified yet" stands alone: choosing it clears the others, and the others clear it.
    if (next.includes("none") && next.length > 1) {
      const last = next[next.length - 1];
      update("compliance", last === "none" ? ["none"] : next.filter((id) => id !== "none"));
      return;
    }
    update("compliance", next);
  };

  const goTo = (target: number) => {
    setAnnouncement("");
    setStep(target);
  };

  const next = () => {
    if (step === 0) {
      setAttempted(true);
      if (
        preview.issues.some((issue) => issue.field === "projectName" || issue.field === "summary")
      ) {
        setAnnouncement("Fix the highlighted fields before continuing.");
        return;
      }
    }
    goTo(Math.min(step + 1, STEPS.length - 1));
  };

  const documentForDownload = () => buildRequirements(plan, { today: todayIso() });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(documentForDownload().markdown);
      setAnnouncement("Requirements copied to the clipboard.");
    } catch {
      setAnnouncement("Copy failed. Select the preview and copy it instead.");
    }
  };

  const download = () => {
    const { markdown, issues } = documentForDownload();
    if (issues.length > 0) {
      setAnnouncement("Fix the fields on the earlier steps before downloading.");
      return;
    }
    const url = URL.createObjectURL(new Blob([markdown], { type: "text/markdown;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = planFileName(plan.projectName);
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    setAnnouncement("Requirements downloaded.");
  };

  const featureGroups = groupedBuildFeatures();
  // Each group's checkboxes change only that group's ids, and keep every other choice.
  const setGroupFeatures = (groupIds: readonly string[], chosen: string[]) =>
    update("features", [...plan.features.filter((id) => !groupIds.includes(id)), ...chosen]);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-12">
      <nav aria-label="Planner steps" className="lg:sticky lg:top-28 lg:self-start">
        <p className="mb-4 hidden text-caption text-obsidian lg:block">
          Step {step + 1} of {STEPS.length}
        </p>
        <ol className="flex flex-row flex-wrap gap-2 lg:flex-col">
          {STEPS.map((title, index) => (
            <li key={title}>
              <button
                type="button"
                onClick={() => goTo(index)}
                aria-current={index === step ? "step" : undefined}
                className={`flex min-h-11 w-full items-center gap-3 rounded-pill px-4 text-body-sm no-underline transition-colors duration-150 ${
                  index === step
                    ? "bg-aubergine text-paper-white"
                    : "bg-bone text-obsidian hover:bg-ghost-lavender"
                }`}
              >
                <span
                  className={`inline-flex size-6 items-center justify-center rounded-pill text-caption ${
                    index === step ? "bg-periwinkle text-obsidian" : "bg-paper-white text-aubergine"
                  }`}
                >
                  {index + 1}
                </span>
                {title}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <div className="flex min-w-0 flex-col gap-12 rounded-card border border-ash bg-paper-white p-6 md:p-12">
        {step === 0 ? (
          <Section
            title="Basics"
            description="The name and the summary are required. Everything else can be filled in later."
          >
            <TextField
              name="projectName"
              label="Project name"
              value={plan.projectName}
              onChange={(value) => update("projectName", value)}
              placeholder="For example, Field Service"
              maxLength={60}
              error={issueFor("projectName")}
            />
            <TextField
              name="summary"
              label="What the product does"
              value={plan.summary}
              onChange={(value) => update("summary", value)}
              multiline
              rows={5}
              hintText="At least 20 characters. Describe the problem and who has it."
              error={issueFor("summary")}
            />
            <RadioGroup<ProductKind>
              legend="Kind of product"
              name="productKind"
              options={PRODUCT_KINDS}
              value={plan.productKind}
              onChange={(value) => update("productKind", value)}
            />
            <TextField
              name="audience"
              label="Who uses it"
              value={plan.audience}
              onChange={(value) => update("audience", value)}
              placeholder="For example, dispatchers and field crews at service companies"
            />
          </Section>
        ) : null}

        {step === 1 ? (
          <Section
            title="Users and roles"
            description="The template ships owner, admin and member. Add roles only if these three do not fit."
          >
            <RadioGroup<SignUpId>
              legend="How people join"
              name="signUp"
              options={SIGN_UP}
              value={plan.signUp}
              onChange={(value) => update("signUp", value)}
            />
            <TextField
              name="additionalRoles"
              label="Additional roles, one per line"
              value={plan.additionalRoles}
              onChange={(value) => update("additionalRoles", value)}
              multiline
              rows={3}
              hintText="For example, a billing contact who can see invoices but not members."
            />
            <RadioGroup<StageId>
              legend="Stage"
              name="stage"
              options={STAGES}
              value={plan.stage}
              onChange={(value) => update("stage", value)}
            />
            <RadioGroup<ScaleId>
              legend="Expected scale"
              name="scale"
              options={SCALE}
              value={plan.scale}
              onChange={(value) => update("scale", value)}
            />
          </Section>
        ) : null}

        {step === 2 ? (
          <Section
            title="Features"
            description="The template already covers the features listed first. Choose what it does not cover."
          >
            <div className="flex flex-col gap-2">
              <p className="text-body-sm text-obsidian">Included by the template</p>
              <ul className="flex flex-wrap gap-2">
                {FEATURES.filter((feature) => feature.coverage === "template").map((feature) => (
                  <li
                    key={feature.id}
                    className="rounded-pill bg-ghost-lavender px-4 py-2 text-caption text-aubergine"
                  >
                    {feature.label}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-body-sm text-obsidian">Needed beyond the template</p>
              <p className={hint}>
                Every option links to the guide that explains how to add it to the template.
              </p>
            </div>
            {featureGroups.map((group) => {
              const groupIds = group.features.map((feature) => feature.id);
              return (
                <div key={group.id} className="flex flex-col gap-6">
                  <CheckboxGroup
                    legend={group.label}
                    options={group.features}
                    values={plan.features.filter((id) => groupIds.includes(id))}
                    onChange={(values) => setGroupFeatures(groupIds, values)}
                  />
                  {group.id === "platforms" && plan.features.includes("mobile") ? (
                    <RadioGroup<MobileStackId>
                      legend="Mobile stack"
                      name="mobileStack"
                      options={MOBILE_STACKS}
                      value={plan.mobileStack}
                      onChange={(value) => update("mobileStack", value)}
                    />
                  ) : null}
                </div>
              );
            })}
          </Section>
        ) : null}

        {step === 3 ? (
          <Section
            title="Delivery"
            description="Where the data lives, what it touches and where it runs."
          >
            <TextField
              name="records"
              label="Main records, one per line"
              value={plan.records}
              onChange={(value) => update("records", value)}
              multiline
              rows={4}
              hintText="For example, Job, Visit, Technician. Each one becomes a table with an organization column if it belongs to a customer."
            />
            <TextField
              name="integrations"
              label="External services, one per line"
              value={plan.integrations}
              onChange={(value) => update("integrations", value)}
              multiline
              rows={3}
              hintText="For example, a payment processor, a maps API or an accounting system."
            />
            <CheckboxGroup
              legend="Compliance frameworks that apply"
              options={Object.entries(COMPLIANCE).map(([id, text]) => ({ id, label: text }))}
              values={plan.compliance}
              onChange={(values) => setCompliance(values as ComplianceId[])}
            />
            <RadioGroup<HostingId>
              legend="Where it will run"
              name="hosting"
              options={HOSTING}
              value={plan.hosting}
              onChange={(value) => update("hosting", value)}
            />
            <TextField
              name="notes"
              label="Anything else"
              value={plan.notes}
              onChange={(value) => update("notes", value)}
              multiline
              rows={3}
            />
          </Section>
        ) : null}

        {step === 4 ? (
          <Section
            title="Review"
            description="The document is written in your browser. Nothing you type is sent anywhere until you open a tool or a link below."
          >
            {attempted && preview.issues.length > 0 ? (
              <div className="rounded-card border border-obsidian p-6">
                <p className="text-body-sm text-obsidian">Fix these before downloading:</p>
                <ul className="mt-2 list-disc pl-5 text-body-sm text-obsidian">
                  {preview.issues.map((issue) => (
                    <li key={issue.message}>{issue.message}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            {preview.warnings.length > 0 ? (
              <div className="rounded-card border border-ash bg-bone p-6">
                <p className="text-body-sm text-obsidian">Check before you rely on this plan:</p>
                <ul className="mt-2 list-disc pl-5 text-body-sm text-obsidian">
                  {preview.warnings.map((warning) => (
                    <li key={warning}>{warning}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={download}
                className={button.primary}
                disabled={preview.issues.length > 0}
              >
                Download .md
              </button>
              <button type="button" onClick={copy} className={button.secondary}>
                Copy Markdown
              </button>
            </div>
            <textarea
              readOnly
              rows={18}
              value={preview.markdown}
              aria-label="Requirements preview"
              className="w-full resize-y rounded-card border border-fog bg-paper-white p-6 font-mono text-caption leading-[1.5] text-obsidian focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine"
            />
            <PlanHandoff
              markdown={documentForDownload().markdown}
              blocked={preview.issues.length > 0}
              announce={setAnnouncement}
            />
            <AgentLink plan={plan} issues={linkIssues} announce={setAnnouncement} />
          </Section>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ash pt-8">
          <button
            type="button"
            onClick={() => goTo(Math.max(step - 1, 0))}
            disabled={step === 0}
            className={button.secondary}
          >
            Back
          </button>
          {/* Status messages sit next to the action that caused them. The region stays mounted so it announces. */}
          <p
            aria-live="polite"
            className="order-last w-full text-body-sm text-obsidian sm:order-none sm:w-auto sm:flex-1 sm:text-center"
          >
            {announcement}
          </p>
          {step < STEPS.length - 1 ? (
            <button type="button" onClick={next} className={button.primary}>
              Next
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
