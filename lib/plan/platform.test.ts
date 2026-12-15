import assert from "node:assert/strict";
import { test } from "node:test";

import { detectPlatform, isMobile } from "./platform.ts";

const UA = {
  iphone:
    "Mozilla/5.0 (iPhone; CPU iPhone OS 19_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/19.2 Mobile/15E148 Safari/604.1",
  ipad: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/19.2 Safari/605.1.15",
  android:
    "Mozilla/5.0 (Linux; Android 16; Pixel 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36",
  mac: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36",
  windows:
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36",
  linux:
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36",
  chromebook:
    "Mozilla/5.0 (X11; CrOS x86_64 16181.0.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36",
};

test("phones and tablets are mobile, including an iPad that reports a Mac", () => {
  assert.equal(detectPlatform({ userAgent: UA.iphone }), "ios");
  assert.equal(detectPlatform({ userAgent: UA.ipad, maxTouchPoints: 5 }), "ios");
  assert.equal(detectPlatform({ userAgent: UA.android }), "android");
  assert.ok(isMobile("ios") && isMobile("android"));
});

test("desktops are told apart by operating system", () => {
  assert.equal(detectPlatform({ userAgent: UA.mac }), "macos");
  assert.equal(detectPlatform({ userAgent: UA.windows }), "windows");
  assert.equal(detectPlatform({ userAgent: UA.linux }), "linux");
  assert.ok(!isMobile("macos"));
});

test("the client hint wins over the user agent", () => {
  assert.equal(detectPlatform({ userAgent: UA.linux, platform: "Android" }), "android");
  assert.equal(detectPlatform({ userAgent: "", platform: "Windows" }), "windows");
});

test("a Chromebook or an unknown agent is neither a phone nor a known desktop", () => {
  assert.equal(detectPlatform({ userAgent: UA.chromebook }), "other");
  assert.equal(detectPlatform({ userAgent: "" }), "other");
});
