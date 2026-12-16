// Links that open a finished plan in a coding agent. Pure, like the planner: the page passes the
// platform it detected and the document it built, and gets back a link to put on a button.
//
// Only link formats the vendors document are used. Where a tool documents no way to pass a prompt,
// the link opens the tool and the page puts the plan on the clipboard to paste.
//   Claude Code: https://code.claude.com/docs/en/deep-links and https://code.claude.com/docs/en/mobile
//   Claude Duet: https://support.claude.com/en/articles/17631495-get-started-with-claude-duet
//   OpenCode: packages/desktop/.../deep_links/parse.rs in github.com/anomalyco/opencode, and the
//     share extension and `opencode://` scheme in github.com/anomalyco/opencode-mobile
//   Codex: https://learn.chatgpt.com/docs/reference/commands
//   T3 Code: docs/user/prompt-links.md in github.com/pingdotgg/t3code

import { site } from "../site.ts";
import { isMobile, type Platform } from "./platform.ts";

export const TARGETS = {
  "claude-code": "Claude Code",
  "claude-duet": "Claude Duet",
  opencode: "OpenCode",
  codex: "ChatGPT Codex",
  "t3-code": "T3 Code",
} as const;

export type TargetId = keyof typeof TARGETS;

export type HandoffOptions = {
  platform: Platform;
  markdown: string;
  /** An absolute folder on this computer for the agent to work in. Ignored unless `isLocalFolder` accepts it. */
  folder?: string;
  /** Whether the browser has a system share sheet (`navigator.share`). */
  canShare?: boolean;
};

/** A tool's web version copies its own prompt; a download page copies nothing. */
export type Fallback = { label: string; url: string; copy?: { clipboard: string; next: string } };

export type Handoff =
  | {
      available: true;
      url: string;
      /** Where the link goes, for the button's description. */
      opens: string;
      /** True when the link carries the prompt, so the person only has to send it. */
      prefilled: boolean;
      /** What the page copies before following the link. */
      clipboard: string;
      /** What to do once the tool is open. */
      next: string;
      /**
       * Text for the system share sheet. Where the browser has one, the page shares this instead of
       * following `url`, and the person picks the app; the link is for browsers without one.
       */
      share?: string;
      /** A second link for when the first opens nothing, such as an app that is not installed. */
      fallback?: Fallback;
    }
  | { available: false; reason: string };

// Claude Code documents 5,000 characters for `q`. The other links document no limit, so they get a
// smaller one that browsers and operating systems pass on without trouble.
const CLAUDE_CODE_LIMIT = 5000;
const UNDOCUMENTED_LIMIT = 4000;
// T3 Code documents 8,000 characters for `prompt`, counted before the link is encoded.
const T3_CODE_LIMIT = 8000;

const INTRO =
  `Build this project from the Parbe template (${site.templateRepository}). ` +
  "Follow the template's AGENTS.md, and start with a plan before you change any code.";

const HEADING = "Requirements document:";

/** The prompt for a tool that takes `limit` characters: the whole document when it fits, else a request to paste it. */
export function handoffPrompt(
  markdown: string,
  limit: number,
): { text: string; complete: boolean } {
  const full = `${INTRO}\n\n${HEADING}\n\n${markdown}`;
  if (full.length <= limit) {
    return { text: full, complete: true };
  }
  return { text: `${INTRO}\n\n${HEADING}\n\n`, complete: false };
}

/**
 * An absolute folder on this computer: `/…` or `C:\…`. OpenCode refuses anything else, including
 * relative paths, `..` segments and network shares, so the page checks before building the link.
 */
export function isLocalFolder(folder: string): boolean {
  if (folder.length === 0 || [...folder].some((c) => c.charCodeAt(0) < 0x20 || c === "\u007f")) {
    return false;
  }
  if (/^[/\\]{2}/.test(folder)) {
    return false;
  }
  if (!/^(\/|[A-Za-z]:[/\\])/.test(folder)) {
    return false;
  }
  return !folder.split(/[/\\]/).some((segment) => segment === "." || segment === "..");
}

function query(params: Record<string, string | undefined>): string {
  // encodeURIComponent writes a space as %20, which the Claude Code links require; `+` would stay a plus.
  return Object.entries(params)
    .filter((entry): entry is [string, string] => entry[1] !== undefined && entry[1] !== "")
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join("&");
}

function withPrompt(markdown: string, limit: number) {
  const prompt = handoffPrompt(markdown, limit);
  return {
    prompt: prompt.text,
    clipboard: markdown,
    next: prompt.complete
      ? "Check the prompt, then send it."
      : "The plan is too long for the link. Paste it from the clipboard at the end of the prompt, then send it.",
  };
}

function pasteAll(markdown: string) {
  const prompt = handoffPrompt(markdown, Number.POSITIVE_INFINITY).text;
  return { clipboard: prompt, next: "Paste the prompt from the clipboard and send it." };
}

const DESKTOP: readonly Platform[] = ["macos", "windows", "linux"];

export function buildHandoff(
  target: TargetId,
  { platform, markdown, folder = "", canShare = false }: HandoffOptions,
): Handoff {
  const mobile = isMobile(platform);
  const desktop = DESKTOP.includes(platform);
  const dir = desktop && isLocalFolder(folder.trim()) ? folder.trim() : undefined;

  switch (target) {
    case "claude-code": {
      const { prompt, clipboard, next } = withPrompt(markdown, CLAUDE_CODE_LIMIT);
      const web = `https://claude.ai/code?${query({ prompt })}`;
      if (mobile) {
        return {
          available: true,
          url: `https://claude.ai/code/new?${query({ q: prompt, mode: "plan" })}`,
          opens: "the Claude app, or claude.ai if it is not installed",
          prefilled: true,
          clipboard,
          next,
        };
      }
      if (desktop) {
        return {
          available: true,
          url: `claude-cli://open?${query({ q: prompt, cwd: dir })}`,
          opens: "Claude Code in your terminal",
          prefilled: true,
          clipboard,
          next,
          // The claude-cli link works only after Claude Code has run once on this computer.
          fallback: { label: "Open Claude Code on the web", url: web, copy: { clipboard, next } },
        };
      }
      return {
        available: true,
        url: web,
        opens: "Claude Code on the web",
        prefilled: true,
        clipboard,
        next,
      };
    }

    case "claude-duet": {
      // Duet documents its web address and apps, but no way to pass a prompt.
      return {
        available: true,
        url: "https://claude.ai/duet",
        opens: mobile
          ? "Claude Duet, in the app if your phone hands the link to it"
          : "Claude Duet on the web",
        prefilled: false,
        ...pasteAll(markdown),
        fallback: mobile
          ? { label: "Get the Claude Duet app", url: "https://claude.ai/get-duet" }
          : undefined,
      };
    }

    case "opencode": {
      if (mobile) {
        // The phone apps take a prompt only through the share sheet: `opencode://new-session` opens an
        // empty draft. The share sheet carries the whole plan, so no length limit applies.
        const fallback = {
          label: "Get the OpenCode app",
          url:
            platform === "ios"
              ? "https://apps.apple.com/us/app/opencode/id6788226734"
              : "https://play.google.com/store/apps/details?id=ai.opencode.mobilecode",
        };
        if (canShare) {
          const prompt = handoffPrompt(markdown, Number.POSITIVE_INFINITY).text;
          return {
            available: true,
            url: "opencode://new-session",
            opens: "the share sheet. Pick OpenCode, choose a project and send",
            prefilled: true,
            share: prompt,
            clipboard: prompt,
            next: "Pick OpenCode in the share sheet.",
            fallback,
          };
        }
        return {
          available: true,
          url: "opencode://new-session",
          opens: "a new session in the OpenCode app",
          prefilled: false,
          ...pasteAll(markdown),
          fallback,
        };
      }
      if (!desktop) {
        return {
          available: false,
          reason:
            "OpenCode has apps for macOS, Windows, Linux, iPhone and Android, but not for this device.",
        };
      }
      // OpenCode Desktop types a link's prompt in only when the link also names a folder to open.
      const download = { label: "Get OpenCode Desktop", url: "https://opencode.ai/download" };
      if (dir) {
        const { prompt, clipboard, next } = withPrompt(markdown, UNDOCUMENTED_LIMIT);
        return {
          available: true,
          url: `opencode://new-session?${query({ directory: dir, prompt })}`,
          opens: "OpenCode Desktop, in the folder you named",
          prefilled: true,
          clipboard,
          next,
          fallback: download,
        };
      }
      return {
        available: true,
        url: "opencode://new-session",
        opens: "a new session in OpenCode Desktop",
        prefilled: false,
        ...pasteAll(markdown),
        fallback: download,
      };
    }

    case "codex": {
      const web = "https://chatgpt.com/codex";
      if (desktop) {
        const { prompt, clipboard, next } = withPrompt(markdown, UNDOCUMENTED_LIMIT);
        return {
          available: true,
          url: `codex://threads/new?${query({ prompt, path: dir })}`,
          opens: "a new chat in the ChatGPT desktop app",
          prefilled: true,
          clipboard,
          next,
          fallback: { label: "Open Codex on the web", url: web, copy: pasteAll(markdown) },
        };
      }
      // No documented link passes a prompt to Codex on the web or in the phone apps.
      return {
        available: true,
        url: web,
        opens: mobile
          ? "Codex, in the ChatGPT app if your phone hands the link to it"
          : "Codex on the web",
        prefilled: false,
        ...pasteAll(markdown),
      };
    }
    case "t3-code": {
      // The documented prompt link. app.t3.codes asks whether to open the desktop or mobile app, the
      // browser or the download page, and the phone apps claim the link when they are installed.
      const { prompt, clipboard, next } = withPrompt(markdown, T3_CODE_LIMIT);
      return {
        available: true,
        url: `https://app.t3.codes/new?${query({ prompt })}`,
        opens: mobile
          ? "T3 Code in its app, if it is installed; otherwise the browser or the download page"
          : "T3 Code, where you choose the desktop app, the browser or the download page",
        prefilled: true,
        clipboard,
        next,
        fallback: { label: "Get T3 Code", url: "https://t3.codes/download" },
      };
    }
  }
}

/** Whether a link leaves the browser for an app (a custom scheme) rather than loading a web page. */
export function opensApp(url: string): boolean {
  return !url.startsWith("https://");
}
