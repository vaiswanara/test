import assert from "node:assert/strict";
import test from "node:test";
import { computePanchang } from "../src/engine/panchangam";
import { computeClockData } from "../src/lib/astroClockMath";
import { computeLocalPanchang, localIsoDate } from "../src/lib/localSolar";
import { calculatePanchangaDay } from "../src/lib/panchangaMath";
import type { City } from "../src/engine/cities";

const SINGAPORE: City = {
  key: "singapore",
  name: "Singapore",
  telugu: "Singapore",
  latitude: 1.3521,
  longitude: 103.8198,
  altitude: 15,
  timeZone: "Asia/Singapore",
};

const DELHI: City = {
  key: "delhi",
  name: "New Delhi",
  telugu: "New Delhi",
  latitude: 28.6139,
  longitude: 77.209,
  altitude: 225,
  timeZone: "Asia/Kolkata",
};

const ITANAGAR: City = {
  key: "itanagar",
  name: "Itanagar",
  telugu: "Itanagar",
  latitude: 27.0844,
  longitude: 93.6053,
  altitude: 320,
  timeZone: "Asia/Kolkata",
};

const BENGALURU: City = {
  key: "bengaluru",
  name: "Bengaluru",
  telugu: "Bengaluru",
  latitude: 12.9716,
  longitude: 77.5946,
  altitude: 920,
  timeZone: "Asia/Kolkata",
};

const HYDERABAD: City = {
  key: "hyderabad",
  name: "Hyderabad",
  telugu: "Hyderabad",
  latitude: 17.385,
  longitude: 78.4867,
  altitude: 542,
  timeZone: "Asia/Kolkata",
};

test("Singapore 2026-06-15 selects local sunrise, local sunset, Monday Vaara & Rahu Kalam", () => {
  const dateStr = "2026-06-15"; // Monday
  const daily = calculatePanchangaDay(dateStr, "08:00", SINGAPORE, 1);
  const p = daily.panchang;

  assert.equal(localIsoDate(p.sunrise, SINGAPORE.timeZone), dateStr);
  assert.equal(localIsoDate(p.sunset, SINGAPORE.timeZone), dateStr);
  assert.ok(p.sunset > p.sunrise);
  assert.equal(p.tithi.name, "Amavasya");
  assert.equal(p.nakshatra.name, "Mrigashirsha");
  assert.equal(p.vara, "Somavara");

  // Monday Rahu Kalam = 2nd octad of daytime
  const octad = (p.sunset - p.sunrise) / 8;
  const rahu = p.muhurats.find((m) => m.name === "Rahu Kalam");
  assert.ok(rahu);
  assert.ok(Math.abs(rahu.start - (p.sunrise + octad)) < 1);
  assert.ok(Math.abs(rahu.end - (p.sunrise + 2 * octad)) < 1);

  // Monday Yamaganda = 4th octad, Gulika = 6th octad
  const yama = p.muhurats.find((m) => m.name === "Yamaganda");
  const gulika = p.muhurats.find((m) => m.name === "Gulika Kalam");
  assert.ok(yama && Math.abs(yama.start - (p.sunrise + 3 * octad)) < 1);
  assert.ok(gulika && Math.abs(gulika.start - (p.sunrise + 5 * octad)) < 1);

  // Astro Clock at 08:00 SGT (after sunrise): Vaara = Somavara, 1st Hora = Chandra (Monday)
  const at0800 = new Date("2026-06-15T08:00:00+08:00").getTime();
  const clock0800 = computeClockData(at0800, SINGAPORE, 1);
  assert.equal(localIsoDate(clock0800.sunrise, SINGAPORE.timeZone), dateStr);
  assert.equal(clock0800.panchanga.vaara, "Somavara");
  assert.equal(clock0800.panchanga.hora, "Chandra");

  // Astro Clock at 05:00 SGT (before sunrise): Vedic day is still Sunday (Ravivara)
  const at0500 = new Date("2026-06-15T05:00:00+08:00").getTime();
  const clock0500 = computeClockData(at0500, SINGAPORE, 1);
  assert.equal(localIsoDate(clock0500.sunrise, SINGAPORE.timeZone), "2026-06-14");
  assert.equal(clock0500.panchanga.vaara, "Ravivara");
});

test("Singapore 2026-12-21 selects local sunrise, local sunset, and Monday Somavara", () => {
  const dateStr = "2026-12-21"; // Monday
  const p = computeLocalPanchang(dateStr, SINGAPORE, 1);

  assert.equal(localIsoDate(p.sunrise, SINGAPORE.timeZone), dateStr);
  assert.equal(localIsoDate(p.sunset, SINGAPORE.timeZone), dateStr);
  assert.equal(p.tithi.name, "Dwadashi");
  assert.equal(p.nakshatra.name, "Bharani");
  assert.equal(p.vara, "Somavara");
});

test("Delhi 2026-06-15 (summer pre-00:00 UT sunrise) selects local sunrise & Somavara", () => {
  const dateStr = "2026-06-15"; // Monday
  const p = computeLocalPanchang(dateStr, DELHI, 1);

  assert.equal(localIsoDate(p.sunrise, DELHI.timeZone), dateStr);
  assert.equal(localIsoDate(p.sunset, DELHI.timeZone), dateStr);
  assert.equal(p.tithi.name, "Amavasya");
  assert.equal(p.nakshatra.name, "Mrigashirsha");
  assert.equal(p.vara, "Somavara");
});

test("Itanagar 2026-06-15 (NE India pre-00:00 UT sunrise) selects local sunrise & Somavara", () => {
  const dateStr = "2026-06-15"; // Monday
  const p = computeLocalPanchang(dateStr, ITANAGAR, 1);

  assert.equal(localIsoDate(p.sunrise, ITANAGAR.timeZone), dateStr);
  assert.equal(localIsoDate(p.sunset, ITANAGAR.timeZone), dateStr);
  assert.equal(p.tithi.name, "Amavasya");
  assert.equal(p.nakshatra.name, "Mrigashirsha");
  assert.equal(p.vara, "Somavara");
});

test("Bengaluru and Hyderabad results remain identical to computePanchang", () => {
  for (const city of [BENGALURU, HYDERABAD]) {
    for (const dateStr of ["2026-06-15", "2026-12-21"]) {
      const [y, m, d] = dateStr.split("-").map(Number);
      const raw = computePanchang(y, m, d, city.latitude, city.longitude, city.altitude, 1);
      const local = computeLocalPanchang(dateStr, city, 1);

      assert.equal(local.sunrise, raw.sunrise);
      assert.equal(local.sunset, raw.sunset);
      assert.equal(local.vara, raw.vara);
      assert.equal(local.tithi.index, raw.tithi.index);
      assert.equal(local.nakshatra.index, raw.nakshatra.index);
      assert.equal(local.yoga.index, raw.yoga.index);
      assert.equal(local.karana.index, raw.karana.index);
      assert.deepEqual(local.muhurats, raw.muhurats);
    }
  }
});
