import assert from "node:assert/strict";
import test from "node:test";
import * as engine from "@engine";
import { computePanchang, computePlanets, type AyanamshaMode } from "../src/engine/panchangam";
import { computeClockData } from "../src/lib/astroClockMath";
import { calculatePanchangaDay } from "../src/lib/panchangaMath";
import { getActiveAyanamshaMode } from "../src/lib/doshas";
import type { City } from "../src/engine/cities";

const HYDERABAD: City = {
  key: "hyderabad",
  name: "Hyderabad",
  telugu: "Hyderabad",
  latitude: 17.385,
  longitude: 78.4867,
  altitude: 542,
  timeZone: "Asia/Kolkata",
};

test("Yukteshwar (7) Daily Panchanga Yoga & planetary positions use Yukteshwar consistently", () => {
  const lahiri = calculatePanchangaDay("2026-06-15", "06:00", HYDERABAD, 1);
  const yukteshwar = calculatePanchangaDay("2026-06-15", "06:00", HYDERABAD, 7);

  // Lahiri baseline unchanged
  assert.ok(Math.abs(lahiri.panchang.ayanamsha - 24.226615) < 1e-4);
  assert.equal(lahiri.panchang.yoga.name, "Shula");
  const lahiriSun = lahiri.panchang.planets.find((p) => p.name === "Sun")!;
  assert.ok(Math.abs(lahiriSun.longitude - 59.7149) < 0.01);

  // Yukteshwar differs from Lahiri by ~1.378° and matches direct engine calculations
  assert.ok(Math.abs(yukteshwar.panchang.ayanamsha - lahiri.panchang.ayanamsha) > 1.0);
  const sunriseJd = yukteshwar.panchang.sunrise / 86_400_000 + 2440587.5;
  const directYoga = engine.calculate_yoga(sunriseJd, 7);
  try {
    assert.equal(yukteshwar.panchang.yoga.name, directYoga.name);
    assert.equal(yukteshwar.panchang.yoga.name, "Ganda");
  } finally {
    directYoga.free();
  }

  // Nakshatra & Yoga end times must use Yukteshwar (not Lahiri)
  const expectedNakEndMs = (engine.nakshatra_end_time(sunriseJd, 7) - 2440587.5) * 86_400_000;
  const expectedYogaEndMs = (engine.yoga_end_time(sunriseJd, 7) - 2440587.5) * 86_400_000;
  assert.ok(yukteshwar.panchang.nakshatra.end !== undefined);
  assert.ok(yukteshwar.panchang.yoga.end !== undefined);
  assert.ok(Math.abs(yukteshwar.panchang.nakshatra.end - expectedNakEndMs) < 1);
  assert.ok(Math.abs(yukteshwar.panchang.yoga.end - expectedYogaEndMs) < 1);
  assert.ok(Math.abs(yukteshwar.panchang.nakshatra.end - (lahiri.panchang.nakshatra.end ?? 0)) > 60_000);
  assert.ok(Math.abs(yukteshwar.panchang.yoga.end - (lahiri.panchang.yoga.end ?? 0)) > 60_000);

  const yukSun = yukteshwar.panchang.planets.find((p) => p.name === "Sun")!;
  const directSun = computePlanets(sunriseJd, 7).find((p) => p.name === "Sun")!;
  assert.ok(Math.abs(yukSun.longitude - directSun.longitude) < 1e-6);
  assert.ok(yukSun.longitude > 60 && yukSun.longitude < 62); // Mithuna (61.09°)

  // Astro Clock at 2026-06-15 06:00 IST with Yukteshwar (7)
  const at0600Ist = new Date("2026-06-15T06:00:00+05:30").getTime();
  const clockYuk = computeClockData(at0600Ist, HYDERABAD, 7);
  assert.equal(clockYuk.panchanga.yoga, "Ganda");
  assert.ok(clockYuk.Su.angle > 60 && clockYuk.Su.angle < 62);
});

test("All 8 Ayanamsha modes in computePanchang use their own ayanamsha (no silent Lahiri fallback)", () => {
  const lahiri = computePanchang(2026, 6, 15, HYDERABAD.latitude, HYDERABAD.longitude, HYDERABAD.altitude, 1);
  const modes: AyanamshaMode[] = [0, 2, 3, 5, 7, 8, 27];
  for (const mode of modes) {
    const snap = computePanchang(2026, 6, 15, HYDERABAD.latitude, HYDERABAD.longitude, HYDERABAD.altitude, mode);
    assert.ok(
      Math.abs(snap.ayanamsha - lahiri.ayanamsha) > 1e-4,
      `Mode ${mode} unexpectedly fell back to Lahiri ayanamsha (${snap.ayanamsha})`,
    );
  }
});

test("getActiveAyanamshaMode reads settings.ayanamsha from localStorage", () => {
  const prevStorage = (globalThis as Record<string, unknown>).localStorage;
  const store = new Map<string, string>();
  (globalThis as Record<string, unknown>).localStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => store.set(k, v),
    removeItem: (k: string) => store.delete(k),
  };
  try {
    store.set("ejataka-settings", JSON.stringify({ ayanamsha: 7 }));
    assert.equal(getActiveAyanamshaMode(), 7);
    store.set("ejataka-settings", JSON.stringify({ ayanamsha: 1 }));
    assert.equal(getActiveAyanamshaMode(), 1);
  } finally {
    (globalThis as Record<string, unknown>).localStorage = prevStorage;
  }
});
