import assert from "node:assert/strict";
import test from "node:test";
import {
  buildPageUrl,
  getPageDocumentTitle,
  resolvePageFromSearch,
  resolvePanchangaTabFromSearch,
} from "../src/lib/urlNavigation";

test("buildPageUrl updates ?page= while preserving unrelated query parameters", () => {
  const withLessonParams = "https://ejataka.pages.dev/?page=epata&course=jyotisha&lesson=01";
  const next = buildPageUrl(withLessonParams, "jataka");
  const parsed = new URL(next);
  assert.equal(parsed.searchParams.get("page"), "jataka");
  assert.equal(parsed.searchParams.get("course"), "jyotisha");
  assert.equal(parsed.searchParams.get("lesson"), "01");

  const withProfile = "https://ejataka.pages.dev/?page=jataka-analyzer&profileUrl=https%3A%2F%2Fexample.com%2Fp.json";
  const nextMatch = buildPageUrl(withProfile, "match-finder");
  const parsedMatch = new URL(nextMatch);
  assert.equal(parsedMatch.searchParams.get("page"), "match-finder");
  assert.equal(parsedMatch.searchParams.get("profileUrl"), "https://example.com/p.json");
});

test("?page=panchanga&tab=sandhya resolves page, tab, and document.title", () => {
  const sandhyaUrl = buildPageUrl("https://ejataka.pages.dev/?page=home", "panchanga", { tab: "sandhya" });
  const parsed = new URL(sandhyaUrl);
  assert.equal(parsed.searchParams.get("page"), "panchanga");
  assert.equal(parsed.searchParams.get("tab"), "sandhya");

  assert.equal(resolvePageFromSearch(parsed.search), "panchanga");
  assert.equal(resolvePanchangaTabFromSearch(parsed.search), "sandhya");
  assert.match(getPageDocumentTitle("panchanga", { tab: "sandhya" }), /^Sandhya Kala — /);

  // Switching away from panchanga clears tab=sandhya
  const leftUrl = buildPageUrl(sandhyaUrl, "profiles");
  const leftParsed = new URL(leftUrl);
  assert.equal(leftParsed.searchParams.get("page"), "profiles");
  assert.equal(leftParsed.searchParams.get("tab"), null);
});

test("Simulated pushState, browser back/forward (popstate), and refresh preserve active page", () => {
  const historyStack: string[] = ["https://ejataka.pages.dev/"];
  let cursor = 0;

  const pushUrl = (next: string) => {
    historyStack.splice(cursor + 1);
    historyStack.push(next);
    cursor = historyStack.length - 1;
  };
  const back = () => {
    if (cursor > 0) cursor--;
    return historyStack[cursor];
  };
  const forward = () => {
    if (cursor < historyStack.length - 1) cursor++;
    return historyStack[cursor];
  };

  pushUrl(buildPageUrl(historyStack[cursor], "panchanga"));
  pushUrl(buildPageUrl(historyStack[cursor], "panchanga", { tab: "sandhya" }));
  pushUrl(buildPageUrl(historyStack[cursor], "astroclock"));

  // Simulate refresh at astroclock
  const refreshedSearch = new URL(historyStack[cursor]).search;
  assert.equal(resolvePageFromSearch(refreshedSearch), "astroclock");
  assert.match(getPageDocumentTitle("astroclock"), /^Astro Clock — /);

  // Back -> panchanga&tab=sandhya
  const back1 = new URL(back()).search;
  assert.equal(resolvePageFromSearch(back1), "panchanga");
  assert.equal(resolvePanchangaTabFromSearch(back1), "sandhya");

  // Back -> panchanga
  const back2 = new URL(back()).search;
  assert.equal(resolvePageFromSearch(back2), "panchanga");
  assert.equal(resolvePanchangaTabFromSearch(back2), "panchanga");

  // Back -> home
  const back3 = new URL(back()).search;
  assert.equal(resolvePageFromSearch(back3, "home"), "home");

  // Forward -> panchanga
  const fwd1 = new URL(forward()).search;
  assert.equal(resolvePageFromSearch(fwd1), "panchanga");
});
