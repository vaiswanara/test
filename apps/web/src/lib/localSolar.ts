import type { City } from "../engine/cities";
import {
  computePanchang,
  computeSunrise,
  computeSunset,
  type AyanamshaMode,
  type MuhuratRow,
  type PanchangSnapshot,
} from "../engine/panchangam";

export const MS_PER_MINUTE = 60_000;
export const MS_PER_HOUR = 3_600_000;
export const MS_PER_DAY = 24 * MS_PER_HOUR;

const VARA_NAMES = [
  "Ravivara",
  "Somavara",
  "Mangalavara",
  "Budhavara",
  "Guruvara",
  "Shukravara",
  "Shanivara",
] as const;

// 1-based octad indices matching engine/src/vedic/muhurat.rs (0=Sunday .. 6=Saturday)
const RAHU_OCTADS = [8, 2, 7, 5, 6, 4, 3] as const;
const YAMA_OCTADS = [5, 4, 3, 2, 1, 7, 6] as const;
const GULIKA_OCTADS = [7, 6, 5, 4, 3, 2, 1] as const;

export function shiftIsoDate(dateStr: string, deltaDays: number): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const utc = Date.UTC(y, m - 1, d + deltaDays);
  return new Date(utc).toISOString().slice(0, 10);
}

export function localIsoDate(epochMs: number, timeZone: string): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(epochMs));
  const map: Record<string, string> = {};
  for (const part of parts) {
    if (part.type !== "literal") map[part.type] = part.value;
  }
  return `${map.year}-${map.month}-${map.day}`;
}

export function localWeekdayIndex(dateStr: string): number {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

function isPolarFallback(
  eventMs: number,
  utcMidnightMs: number,
  lat: number,
  kind: "sunrise" | "sunset",
): boolean {
  const fallbackHour = kind === "sunrise" ? 6 : 18;
  return Math.abs(lat) >= 65 && eventMs === utcMidnightMs + fallbackHour * MS_PER_HOUR;
}

/**
 * Resolves visual sunrise or sunset for a local calendar date in `city.timeZone`.
 * Searches adjacent UTC dates because the WASM engine starts its search at 00:00 UT (sunrise)
 * or 12:00 UT (sunset). Returns null if unavailable (e.g., polar day/night).
 */
export function resolveLocalSolarEvent(
  dateStr: string,
  city: Pick<City, "latitude" | "longitude" | "altitude" | "timeZone">,
  kind: "sunrise" | "sunset",
): number | null {
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return null;
  const baseUtcMidnight = Date.UTC(y, m - 1, d, 0, 0, 0);
  const computeFn = kind === "sunrise" ? computeSunrise : computeSunset;

  for (const offsetDays of [0, -1, 1]) {
    const candidateMs = baseUtcMidnight + offsetDays * MS_PER_DAY;
    const dt = new Date(candidateMs);
    const eventMs = computeFn(
      dt.getUTCFullYear(),
      dt.getUTCMonth() + 1,
      dt.getUTCDate(),
      city.latitude,
      city.longitude,
      city.altitude,
    );
    if (!Number.isFinite(eventMs)) continue;
    if (isPolarFallback(eventMs, candidateMs, city.latitude, kind)) {
      continue;
    }
    if (localIsoDate(eventMs, city.timeZone) === dateStr) {
      return eventMs;
    }
  }
  return null;
}

function buildLocalMuhurats(sunriseMs: number, sunsetMs: number, weekday: number): MuhuratRow[] {
  const duration = sunsetMs - sunriseMs;
  const octad = duration / 8;
  const makeOctad = (name: string, octadIndex: number): MuhuratRow => {
    const start = sunriseMs + (octadIndex - 1) * octad;
    return { name, start, end: start + octad };
  };
  const muhurtaLen = duration / 15;
  return [
    makeOctad("Rahu Kalam", RAHU_OCTADS[weekday] ?? 8),
    makeOctad("Yamaganda", YAMA_OCTADS[weekday] ?? 5),
    makeOctad("Gulika Kalam", GULIKA_OCTADS[weekday] ?? 7),
    { name: "Brahma Muhurta", start: sunriseMs - 5_760_000, end: sunriseMs },
    { name: "Abhijit Muhurta", start: sunriseMs + 7 * muhurtaLen, end: sunriseMs + 8 * muhurtaLen },
  ];
}

/**
 * Computes daily Panchangam for the exact sunrise falling on `dateStr` in `city.timeZone`.
 * Aligns sunset, Vaara, Rahu Kalam, Yamaganda, and Gulika to the local sunrise date
 * without modifying the WASM engine API.
 */
export function computeLocalPanchang(
  dateStr: string,
  city: Pick<City, "latitude" | "longitude" | "altitude" | "timeZone">,
  ayanamsha: AyanamshaMode,
  loadDay: typeof computePanchang = computePanchang,
): PanchangSnapshot {
  const [y, m, d] = dateStr.split("-").map(Number);
  const baseUtcMidnight = Date.UTC(y, m - 1, d, 0, 0, 0);

  let chosenOffset = 0;
  let chosen: PanchangSnapshot | null = null;
  let defaultSnap: PanchangSnapshot | null = null;

  for (const offsetDays of [0, -1, 1]) {
    const candidateMs = baseUtcMidnight + offsetDays * MS_PER_DAY;
    const dt = new Date(candidateMs);
    const snap = loadDay(
      dt.getUTCFullYear(),
      dt.getUTCMonth() + 1,
      dt.getUTCDate(),
      city.latitude,
      city.longitude,
      city.altitude,
      ayanamsha,
    );
    if (offsetDays === 0) {
      defaultSnap = snap;
    }
    if (
      Number.isFinite(snap.sunrise) &&
      !isPolarFallback(snap.sunrise, candidateMs, city.latitude, "sunrise") &&
      localIsoDate(snap.sunrise, city.timeZone) === dateStr
    ) {
      chosenOffset = offsetDays;
      chosen = snap;
      break;
    }
  }

  const base = chosen ?? defaultSnap!;
  let sunset = base.sunset;
  if (
    !Number.isFinite(sunset) ||
    localIsoDate(sunset, city.timeZone) !== dateStr
  ) {
    for (const offsetDays of [chosenOffset, 0, -1, 1]) {
      const candidateMs = baseUtcMidnight + offsetDays * MS_PER_DAY;
      const dt = new Date(candidateMs);
      const s = computeSunset(
        dt.getUTCFullYear(),
        dt.getUTCMonth() + 1,
        dt.getUTCDate(),
        city.latitude,
        city.longitude,
        city.altitude,
      );
      if (
        Number.isFinite(s) &&
        !isPolarFallback(s, candidateMs, city.latitude, "sunset") &&
        localIsoDate(s, city.timeZone) === dateStr
      ) {
        sunset = s;
        break;
      }
    }
  }

  const localWeekday = localWeekdayIndex(dateStr);
  const needsAlign =
    chosenOffset !== 0 ||
    sunset !== base.sunset ||
    base.vara !== VARA_NAMES[localWeekday];

  if (!needsAlign) {
    return base;
  }

  return {
    ...base,
    sunset,
    vara: VARA_NAMES[localWeekday],
    muhurats: buildLocalMuhurats(base.sunrise, sunset, localWeekday),
  };
}
