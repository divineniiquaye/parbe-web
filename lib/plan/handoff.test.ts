import assert from "node:assert/strict";
import { test } from "node:test";

import { site } from "../site.ts";
import {
  buildHandoff,
  handoffPrompt,
  isLocalFolder,
  opensApp,
  type TargetId,
  TARGETS,
} from "./handoff.ts";
import type { Platform } from "./platform.ts";
import { buildFeatures, buildRequirements, EMPTY_PLAN, FEATURES } from "./requirements.ts";

const ALL_PLATFORMS: Platform[] = ["ios", "android", "macos", "windows", "linux", "other"];
const TARGET_IDS = Object.keys(TARGETS) as TargetId[];

const small = buildRequirements(
  { ...EMPTY_PLAN, projectName: "Acme", summary: "A portal where suppliers send invoices." },
  { today: "2026-12-15" },
).markdown;
const large = buildRequirements(
  {
    ...EMPTY_PLAN,
    projectName: "Acme",
    summary: "A portal where suppliers send invoices.",
    features: FEATURES.filter((feature) => feature.coverage === "build").map(
      (feature) => feature.id,
    ),
  },
  { today: "2026-12-15" },
).markdown;

function param(url: string, name: string): string | null {
  return new URL(url).searchParams.get(name);
}

function open(target: TargetId, platform: Platform, markdown = small, folder?: string) {
  const handoff = buildHandoff(target, { platform, markdown, folder });
  assert.ok(handoff.available, `${target} should open on ${platform}`);
  return handoff;
}

test("the prompt carries the whole document when it fits, and asks for a paste when it does not", () => {
  const fits = handoffPrompt(small, 5000);
  assert.ok(fits.complete);
  assert.ok(fits.text.includes(site.templateRepository));
  assert.ok(fits.text.endsWith(small));

  const cut = handoffPrompt(large, 5000);
  assert.ok(!cut.complete);
  assert.ok(cut.text.length < 500);
  assert.ok(!cut.text.includes(large));
});

test("Claude Code opens the phone app on a phone and the terminal on a computer", () => {
  for (const platform of ["ios", "android"] as const) {
    const handoff = open("claude-code", platform);
    assert.match(handoff.url, /^https:\/\/claude\.ai\/code\/new\?/);
    assert.equal(param(handoff.url, "mode"), "plan");
    assert.ok(param(handoff.url, "q")?.endsWith(small));
    // The mobile link needs spaces as %20; a `+` would reach the prompt as a plus sign.
    assert.ok(!handoff.url.includes("+"));
  }
  for (const platform of ["macos", "windows", "linux"] as const) {
    const handoff = open("claude-code", platform);
    assert.match(handoff.url, /^claude-cli:\/\/open\?q=/);
    assert.ok(handoff.prefilled);
    assert.match(handoff.fallback?.url ?? "", /^https:\/\/claude\.ai\/code\?prompt=/);
  }
  assert.match(open("claude-code", "other").url, /^https:\/\/claude\.ai\/code\?prompt=/);
});

test("Claude Code keeps q within its documented 5,000 characters", () => {
  const handoff = open("claude-code", "macos", large);
  const q = param(handoff.url.replace("claude-cli:", "https:"), "q") ?? "";
  assert.ok(q.length <= 5000);
  assert.equal(handoff.clipboard, large);
  assert.match(handoff.next, /Paste/);
});

test("a folder reaches the links that take one, and a relative or network path is ignored", () => {
  const cli = open("claude-code", "linux", small, "/home/me/acme");
  assert.equal(
    new URL(cli.url.replace("claude-cli:", "https:")).searchParams.get("cwd"),
    "/home/me/acme",
  );
  const codex = open("codex", "windows", small, "C:\\code\\acme");
  assert.equal(
    new URL(codex.url.replace("codex:", "https:")).searchParams.get("path"),
    "C:\\code\\acme",
  );

  for (const folder of ["acme", "./acme", "/home/../etc", "\\\\server\\share", "//server/share"]) {
    assert.ok(!isLocalFolder(folder), folder);
    assert.ok(!open("claude-code", "linux", small, folder).url.includes("cwd="), folder);
  }
  // A phone has no local folder to open.
  assert.ok(!open("claude-code", "ios", small, "/home/me/acme").url.includes("/home"));
});

test("OpenCode Desktop types the prompt in only when a folder is named", () => {
  const withFolder = open("opencode", "macos", small, "/Users/me/acme");
  assert.match(withFolder.url, /^opencode:\/\/new-session\?directory=%2FUsers%2Fme%2Facme&prompt=/);
  assert.ok(withFolder.prefilled);

  const without = open("opencode", "macos");
  assert.equal(without.url, "opencode://new-session");
  assert.ok(!without.prefilled);
  assert.ok(without.clipboard.endsWith(small));

  assert.equal(buildHandoff("opencode", { platform: "other", markdown: small }).available, false);
});

test("OpenCode on a phone shares the whole plan to the app, with no length limit", () => {
  for (const platform of ["ios", "android"] as const) {
    const handoff = buildHandoff("opencode", { platform, markdown: large, canShare: true });
    assert.ok(handoff.available);
    assert.ok(handoff.share?.includes(site.templateRepository));
    assert.ok(handoff.share?.endsWith(large));
    assert.ok(handoff.prefilled);
    assert.match(handoff.opens, /share sheet/);
  }
  assert.match(
    open("opencode", "ios").fallback?.url ?? "",
    /^https:\/\/apps\.apple\.com\/.*\/opencode\//,
  );
  assert.match(open("opencode", "android").fallback?.url ?? "", /id=ai\.opencode\.mobilecode$/);
  // A computer's share sheet does not reach OpenCode Desktop, which takes its prompt from the link.
  const mac = buildHandoff("opencode", { platform: "macos", markdown: small, canShare: true });
  assert.ok(mac.available && mac.share === undefined);
});

test("without a share sheet, OpenCode on a phone opens a new session and says to paste", () => {
  const handoff = open("opencode", "android");
  assert.equal(handoff.url, "opencode://new-session");
  assert.equal(handoff.share, undefined);
  assert.ok(!handoff.prefilled);
  assert.doesNotMatch(handoff.opens, /share sheet/);
  assert.ok(
    handoff.clipboard.includes(site.templateRepository) && handoff.clipboard.endsWith(small),
  );
  assert.match(handoff.next, /Paste/);
});

test("Codex opens the desktop app with the prompt, and the web elsewhere", () => {
  const desktop = open("codex", "macos");
  assert.match(desktop.url, /^codex:\/\/threads\/new\?prompt=/);
  assert.equal(open("codex", "android").url, "https://chatgpt.com/codex");
  assert.ok(!open("codex", "ios").prefilled);
});

test("Duet documents no prompt link, so the whole prompt goes on the clipboard", () => {
  for (const platform of ALL_PLATFORMS) {
    const duet = open("claude-duet", platform);
    assert.equal(duet.url, "https://claude.ai/duet");
    assert.ok(!duet.prefilled);
    assert.ok(duet.clipboard.includes(site.templateRepository) && duet.clipboard.endsWith(small));
  }
});

test("T3 Code takes the plan in its prompt link up to 8,000 characters, then asks for a paste", () => {
  // Eight features is a typical plan; every build feature is the longest one the planner writes.
  const typical = buildRequirements(
    {
      ...EMPTY_PLAN,
      projectName: "Acme",
      summary: "A portal where suppliers send invoices.",
      features: buildFeatures()
        .slice(0, 8)
        .map((feature) => feature.id),
    },
    { today: "2026-12-15" },
  ).markdown;
  assert.ok(handoffPrompt(typical, 8000).complete);
  for (const platform of ALL_PLATFORMS) {
    const handoff = open("t3-code", platform, typical);
    assert.ok(handoff.url.startsWith("https://app.t3.codes/new?prompt="));
    assert.equal(
      new URL(handoff.url).searchParams.get("prompt"),
      handoffPrompt(typical, 8000).text,
    );
    assert.ok(handoff.prefilled);
    assert.equal(handoff.fallback?.url, "https://t3.codes/download");
  }

  assert.ok(!handoffPrompt(large, 8000).complete);
  const full = open("t3-code", "macos", large);
  const prompt = new URL(full.url).searchParams.get("prompt") ?? "";
  assert.ok(!prompt.includes("Acme"));
  assert.match(full.next, /Paste/);
});

test("every target gives each platform a link or a reason, and a phone gets only a scheme its app registers", () => {
  for (const target of TARGET_IDS) {
    for (const platform of ALL_PLATFORMS) {
      for (const canShare of [false, true]) {
        const handoff = buildHandoff(target, { platform, markdown: large, canShare });
        if (!handoff.available) {
          assert.ok(handoff.reason.length > 0);
          continue;
        }
        assert.ok(handoff.clipboard.length > 0 && handoff.next.length > 0);
        // The OpenCode phone apps register opencode://; no other tool's phone app registers a scheme.
        if ((platform === "ios" || platform === "android") && opensApp(handoff.url)) {
          assert.ok(
            handoff.url.startsWith("opencode://"),
            `${target} on ${platform}: ${handoff.url}`,
          );
        }
      }
    }
  }
});

test("a web fallback copies its own prompt, and a download page copies nothing", () => {
  const codex = open("codex", "macos").fallback;
  assert.equal(codex?.url, "https://chatgpt.com/codex");
  assert.ok(codex?.copy?.clipboard.includes(site.templateRepository));
  assert.ok(codex?.copy?.clipboard.endsWith(small));

  const claude = open("claude-code", "linux", large).fallback;
  assert.equal(claude?.copy?.clipboard, large);
  assert.match(claude?.copy?.next ?? "", /Paste/);

  assert.equal(open("opencode", "windows").fallback?.copy, undefined);
});
