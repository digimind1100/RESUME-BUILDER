import assert from "node:assert/strict";
import test from "node:test";
import { assertPrerenderRoutePath } from "./prerender-route-validation.mjs";

test("accepts an unchanged route pathname", () => {
  assert.doesNotThrow(() =>
    assertPrerenderRoutePath(
      "http://127.0.0.1:4179/content-categories/resume-guides",
      "http://127.0.0.1:4179/content-categories/resume-guides",
    ),
  );
});

test("accepts trailing slash and query or fragment differences", () => {
  assert.doesNotThrow(() =>
    assertPrerenderRoutePath(
      "http://127.0.0.1:4179/content-categories/resume-guides/?source=sitemap",
      "http://127.0.0.1:4179/content-categories/resume-guides#overview",
    ),
  );
});

test("rejects an unknown route redirected to the homepage and reports both URLs", () => {
  assert.throws(
    () =>
      assertPrerenderRoutePath(
        "http://127.0.0.1:4179/not-a-real-sitemap-route",
        "http://127.0.0.1:4179/",
      ),
    (error) =>
      error.message.includes("Requested URL: http://127.0.0.1:4179/not-a-real-sitemap-route") &&
      error.message.includes("Actual final URL: http://127.0.0.1:4179/"),
  );
});

test("keeps path matching case-sensitive", () => {
  assert.throws(() =>
    assertPrerenderRoutePath(
      "http://127.0.0.1:4179/Content-Categories",
      "http://127.0.0.1:4179/content-categories",
    ),
  );
});
