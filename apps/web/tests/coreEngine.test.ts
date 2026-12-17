import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { calculateAshtakuta } from "../src/lib/ashtakuta.ts";
import { calculateJataka } from "../src/lib/jataka.ts";
import { getNaamaAkshara } from "../src/lib/naamaAkshara.ts";
import { buildAiContextMarkdown, buildClientBriefText } from "../src/lib/analyzerExportHelpers.ts";

describe("e-Jataka Core Jyotish Engine", () => {
  it("calculates D1 chart, 9 grahas, and 9 Vimshottari Mahadashas", () => {
    const chart = calculateJataka({
      year: 1995,
      month: 5,
      day: 14,
      hour: 10,
      minute: 30,
      second: 0,
      tzOffsetHours: 5.5,
      latitude: 17.385,
      longitude: 78.4867,
      ayanamsha: "lahiri",
    });

    assert.equal(chart.planets.length, 9);
    assert.ok(chart.ascendant.rasiIndex >= 0 && chart.ascendant.rasiIndex < 12);
    assert.ok(chart.moonPosition.nakshatraIndex >= 0 && chart.moonPosition.nakshatraIndex < 27);
    assert.equal(chart.mahadashas.length, 9);
    assert.ok(chart.currentDasha.mahadasha.length > 0);
  });

  it("calculates Ashtakuta matching score within 0..36", () => {
    const match = calculateAshtakuta(3, 1, 10, 4, 2, 1, 4, 4);
    assert.ok(match.totalScore >= 0 && match.totalScore <= 36);
    assert.equal(match.maxScore, 36);
    assert.equal(match.kutas.length, 8);
  });

  it("formats Client Brief and AI Context Markdown exports", () => {
    const chart = calculateJataka({
      year: 1990,
      month: 8,
      day: 15,
      hour: 9,
      minute: 0,
      second: 0,
      tzOffsetHours: 5.5,
      latitude: 12.9716,
      longitude: 77.5946,
      ayanamsha: "lahiri",
    });

    const input = {
      personName: "Test Native",
      birthDateDisplay: "15 Aug 1990",
      birthTime: "09:00:00",
      placeLabel: "Bengaluru",
      topicLabel: "General",
      profileLabel: "Default",
      targetDate: "2026-12-10",
      targetDateObj: new Date("2026-12-10T12:00:00"),
      chart,
      customRules: [],
      planetNaming: "sanskrit" as const,
      entries: [
        {
          kind: "item" as const,
          item: { id: "r1", title: "Lagna Lord Strong", status: "pass" as const },
        },
      ],
      passedCount: 1,
      failedCount: 0,
      totalCount: 1,
    };

    const brief = buildClientBriefText(input);
    assert.match(brief, /Test Native/);
    assert.match(brief, /Lagna:/);

    const ai = buildAiContextMarkdown(input);
    assert.match(ai, /# Vedic Horoscope Analysis Context/);
    assert.match(ai, /Lagna Lord Strong/);
  });

  it("maps 1-based Nakshatra & Pada to Naama Akshara syllables", () => {
    assert.equal(getNaamaAkshara(1, 3)?.label, "Cho | चो");
    assert.equal(getNaamaAkshara(17, 2)?.label, "Ni | नी");
    assert.equal(getNaamaAkshara(19, 3)?.label, "Bha | भा");
    assert.equal(getNaamaAkshara(27, 4)?.label, "Chi | ची");
  });

  it("maps planet IDs accurately for Ashtakavarga and Shadbala (1982-02-16 12:15 IST)", () => {
    const chart = calculateJataka({
      year: 1982,
      month: 2,
      day: 16,
      hour: 12,
      minute: 15,
      second: 0,
      tzOffsetHours: 5.5,
      latitude: 13.07,
      longitude: 78.67,
      ayanamsha: 1,
    });

    const sunBav = chart.ashtakavarga.bav.find((b) => b.name === "Sun");
    const moonBav = chart.ashtakavarga.bav.find((b) => b.name === "Moon");
    const marsBav = chart.ashtakavarga.bav.find((b) => b.name === "Mars");
    const mercuryBav = chart.ashtakavarga.bav.find((b) => b.name === "Mercury");
    const jupiterBav = chart.ashtakavarga.bav.find((b) => b.name === "Jupiter");
    const saturnBav = chart.ashtakavarga.bav.find((b) => b.name === "Saturn");

    assert.deepEqual(sunBav?.bindus, [4, 4, 5, 4, 4, 5, 5, 2, 5, 1, 3, 6]);
    assert.deepEqual(moonBav?.bindus, [5, 5, 1, 7, 4, 4, 5, 6, 1, 5, 3, 3]);
    assert.deepEqual(marsBav?.bindus, [4, 3, 5, 5, 2, 4, 2, 3, 4, 1, 1, 5]);
    assert.deepEqual(mercuryBav?.bindus, [4, 6, 6, 3, 4, 6, 5, 2, 6, 3, 3, 6]);
    assert.deepEqual(jupiterBav?.bindus, [4, 6, 4, 3, 4, 6, 6, 6, 4, 4, 5, 4]);
    assert.deepEqual(saturnBav?.bindus, [1, 2, 3, 3, 5, 4, 2, 5, 3, 3, 5, 3]);
    assert.equal(chart.ashtakavarga.sarvashtakavarga.total, 337);
  });
});
