import type { AppPageId } from "../components/Sidebar";
import { APP_DISPLAY_NAME } from "./appVersion";

export type DailyPanchangaTab = "panchanga" | "sandhya";

const VALID_PAGES = new Set<string>([
  "home",
  "matching",
  "matrimony-book",
  "match-finder",
  "profiles",
  "panchanga",
  "advanced-suite",
  "sankalpa",
  "astroclock",
  "muhurtha",
  "finder",
  "muhurtha-finder",
  "settings",
  "about",
  "privacy",
  "support",
  "messages",
  "epata",
  "live-classes",
  "tools",
  "research",
  "prashna",
  "terminal",
  "astrology-fundamentals",
  "student-learning",
  "chart-practice",
  "dasha-gochara-lab",
  "jataka-analyzer",
  "rule-studio",
  "jataka",
  "birth-death",
]);

const PAGE_TITLES: Record<AppPageId, string> = {
  home: `${APP_DISPLAY_NAME} — Vedic Horoscope & Astrology Suite`,
  jataka: `Jataka — ${APP_DISPLAY_NAME}`,
  matching: `Marriage Matching — ${APP_DISPLAY_NAME}`,
  "matrimony-book": `Matrimony Book — ${APP_DISPLAY_NAME}`,
  "match-finder": `Match Finder — ${APP_DISPLAY_NAME}`,
  profiles: `Profiles — ${APP_DISPLAY_NAME}`,
  panchanga: `Daily Panchanga — ${APP_DISPLAY_NAME}`,
  "advanced-suite": `Advanced Suite — ${APP_DISPLAY_NAME}`,
  sankalpa: `Sankalpa — ${APP_DISPLAY_NAME}`,
  astroclock: `Astro Clock — ${APP_DISPLAY_NAME}`,
  muhurtha: `Muhurtha Analyzer — ${APP_DISPLAY_NAME}`,
  finder: `Muhurtha Finder — ${APP_DISPLAY_NAME}`,
  "muhurtha-finder": `Muhurtha Finder — ${APP_DISPLAY_NAME}`,
  settings: `Settings — ${APP_DISPLAY_NAME}`,
  about: `About Me — ${APP_DISPLAY_NAME}`,
  privacy: `Privacy Policy — ${APP_DISPLAY_NAME}`,
  support: `Support — ${APP_DISPLAY_NAME}`,
  messages: `Messages — ${APP_DISPLAY_NAME}`,
  epata: `e-PATA Lessons — ${APP_DISPLAY_NAME}`,
  "live-classes": `Live Classes — ${APP_DISPLAY_NAME}`,
  tools: `Tools — ${APP_DISPLAY_NAME}`,
  research: `Planet Placement Finder — ${APP_DISPLAY_NAME}`,
  prashna: `Prashna — ${APP_DISPLAY_NAME}`,
  terminal: `Astro Terminal — ${APP_DISPLAY_NAME}`,
  "astrology-fundamentals": `Astrology Fundamentals — ${APP_DISPLAY_NAME}`,
  "student-learning": `Bhava Explorer — ${APP_DISPLAY_NAME}`,
  "chart-practice": `Chart Practice — ${APP_DISPLAY_NAME}`,
  "dasha-gochara-lab": `Dasha & Gochara Lab — ${APP_DISPLAY_NAME}`,
  "jataka-analyzer": `Jataka Analyzer — ${APP_DISPLAY_NAME}`,
  "rule-studio": `Rule Studio — ${APP_DISPLAY_NAME}`,
  "birth-death": `Birth & Death — ${APP_DISPLAY_NAME}`,
};

export function resolvePageFromSearch(
  search: string,
  fallbackPage: AppPageId = "home",
): AppPageId {
  try {
    const params = new URLSearchParams(search);
    const p = params.get("page");
    if (p === "epata-home" || p === "jataka-home") return "home";
    if (p === "advanced-muhurtha" || p === "muhurtha-manual" || p === "muhurtha-analyzer") return "muhurtha";
    if (p === "clock") return "astroclock";
    if (p === "book") return "profiles";
    if (p === "sandhya") return "panchanga";
    if (p && VALID_PAGES.has(p)) {
      return p as AppPageId;
    }
    if (
      params.get("b_dob") ||
      params.get("g_dob") ||
      params.get("bride_dob") ||
      params.get("groom_dob")
    ) {
      return "matching";
    }
    if (params.get("profileUrl")) {
      return "jataka-analyzer";
    }
    if (params.get("dob") || params.get("name")) {
      return "jataka";
    }
  } catch { }
  return fallbackPage;
}

export function resolvePanchangaTabFromSearch(search: string): DailyPanchangaTab {
  try {
    const params = new URLSearchParams(search);
    const p = params.get("page");
    const tab = params.get("tab");
    if (p === "sandhya" || p === "sankalpa" || tab === "sandhya") {
      return "sandhya";
    }
  } catch { }
  return "panchanga";
}

export function buildPageUrl(
  currentHref: string,
  pageId: AppPageId,
  options?: { tab?: DailyPanchangaTab },
): string {
  const url = new URL(currentHref);
  url.searchParams.set("page", pageId);
  if (pageId === "panchanga" && options?.tab === "sandhya") {
    url.searchParams.set("tab", "sandhya");
  } else {
    url.searchParams.delete("tab");
  }
  return url.toString();
}

export function getPageDocumentTitle(
  pageId: AppPageId,
  options?: { tab?: DailyPanchangaTab },
): string {
  if (pageId === "panchanga" && options?.tab === "sandhya") {
    return `Sandhya Kala — ${APP_DISPLAY_NAME}`;
  }
  return PAGE_TITLES[pageId] ?? PAGE_TITLES.home;
}
