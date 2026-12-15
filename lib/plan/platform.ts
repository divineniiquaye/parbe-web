// Pure, so the planner can be tested without a browser: the caller passes what `navigator` reports.

export type Platform = "ios" | "android" | "macos" | "windows" | "linux" | "other";

export type PlatformHints = {
  userAgent: string;
  /** `navigator.userAgentData.platform` where the browser offers it, such as "macOS" or "Android". */
  platform?: string;
  /** `navigator.maxTouchPoints`. iPadOS reports a Mac user agent, and only its touch screen tells them apart. */
  maxTouchPoints?: number;
};

export const MOBILE_PLATFORMS: readonly Platform[] = ["ios", "android"];

export function detectPlatform({
  userAgent,
  platform = "",
  maxTouchPoints = 0,
}: PlatformHints): Platform {
  const hint = platform.toLowerCase();
  if (hint === "android" || /Android/i.test(userAgent)) return "android";
  if (hint === "ios" || /iPhone|iPad|iPod/.test(userAgent)) return "ios";
  if (hint === "macos" || /Macintosh|Mac OS X/.test(userAgent)) {
    return maxTouchPoints > 1 ? "ios" : "macos";
  }
  if (hint === "windows" || /Windows/.test(userAgent)) return "windows";
  if (hint === "chrome os" || /CrOS/.test(userAgent)) return "other";
  if (hint === "linux" || /Linux/.test(userAgent)) return "linux";
  return "other";
}

export function isMobile(platform: Platform): boolean {
  return MOBILE_PLATFORMS.includes(platform);
}
