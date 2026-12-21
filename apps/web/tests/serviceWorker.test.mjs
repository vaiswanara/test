import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../public/sw.js", import.meta.url), "utf8");
const scope = "https://example.test/ejataka/";

function worker({ production = true, network = fetch, expire = false } = {}) {
  const events = new Map();
  const stored = new Map();
  runInNewContext(production ? source
    .replace('/* build revision */ "dev"', '"new"')
    .replace("/* build assets */ []", '["./assets/main-new.js"]') : source, {
    URL, Request, Response, AbortController, clearTimeout,
    setTimeout: expire ? (callback) => callback() : setTimeout,
    fetch: network,
    self: {
      registration: { scope },
      addEventListener: (name, handler) => events.set(name, handler),
    },
    caches: {
      keys: async () => [...stored.keys()],
      open: async (name) => ({
        match: async (request, options) => {
          const url = new URL(request.url ?? request);
          if (options?.ignoreSearch) url.search = "";
          return stored.get(name)?.get(url.href);
        },
        put: async (request, response) => {
          if (!stored.has(name)) stored.set(name, new Map());
          const url = new URL(request.url ?? request).href;
          stored.get(name).set(url, response);
        },
        keys: async () => {
          const map = stored.get(name);
          return map ? [...map.keys()].map((href) => ({ url: href })) : [];
        },
        delete: async (request) => {
          const url = new URL(request.url ?? request).href;
          return stored.get(name)?.delete(url) ?? false;
        },
      }),
    },
  });
  let pending = [];
  return {
    stored,
    store(name, path, response) {
      if (!stored.has(name)) stored.set(name, new Map());
      stored.get(name).set(new URL(path, scope).href, response);
    },
    request(path, mode) {
      let response;
      events.get("fetch")({
        request: { url: new URL(path, scope).href, method: "GET", mode },
        respondWith: (promise) => { response = promise; },
        waitUntil: (promise) => { pending.push(promise); },
      });
      return response;
    },
    async flush() {
      await Promise.allSettled(pending);
      pending = [];
    },
  };
}

test("development workers leave source and worker module requests to Vite", () => {
  const app = worker({ production: false });
  assert.equal(app.request("./src/lib/calculation.worker.ts?worker_file&type=module", "cors"), undefined);
  assert.equal(app.request("./?page=research", "navigate"), undefined);
});

test("navigation revalidates online and falls back to the cached shell after a timeout", async () => {
  const fresh = new Response("fresh shell");
  const saved = new Response("offline shell");
  const online = worker({ network: async (_, { cache }) => {
    assert.equal(cache, "no-cache");
    return fresh;
  } });
  online.store("e-jataka-new", "./index.html", saved);
  assert.equal(await online.request("./?page=research", "navigate"), fresh);

  const slow = worker({ expire: true, network: async (_, { signal }) => {
    assert.equal(signal.aborted, true);
    signal.throwIfAborted();
  } });
  slow.store("e-jataka-new", "./index.html", saved);
  assert.equal(await slow.request("./?page=research", "navigate"), saved);
});

test("an already-open tab can load a hashed chunk from the preceding build", async () => {
  const app = worker({ network: async () => new Response("missing", { status: 404 }) });
  const oldChunk = new Response("old code");
  app.store("e-jataka-old", "./assets/ResearchPage-old.js", oldChunk);
  assert.equal(await app.request("./assets/ResearchPage-old.js", "cors"), oldChunk);
  assert.equal((await app.request("./assets/ResearchPage-unknown.js", "cors")).status, 404);
});

test("precache list includes only App Shell and excludes heavy optional assets", () => {
  assert.match(source, /"\.\/index\.html"/);
  assert.match(source, /"\.\/manifest\.webmanifest"/);
  assert.match(source, /"\.\/logo\.png"/);
  assert.match(source, /"\.\/icon-192\.png\?v=4"/);
  assert.doesNotMatch(source, /jspdf\.umd\.min\.js/);
  assert.doesNotMatch(source, /html2canvas\.min\.js/);
  assert.doesNotMatch(source, /chakra\.webp/);
  assert.doesNotMatch(source, /lessons\.json/);
  assert.doesNotMatch(source, /icon-512\.png/);
});

test("runtime cache enforces 100-entry limit without evicting precached App Shell assets", async () => {
  const app = worker({
    network: async () => ({
      ok: true,
      type: "basic",
      clone() { return this; },
    }),
  });
  app.store("e-jataka-new", "./index.html", new Response("shell"));
  app.store("e-jataka-new", "./assets/main-new.js", new Response("main"));

  for (let i = 0; i < 105; i++) {
    await app.request(`./lessons/lesson-${i}.json`, "cors");
    await app.flush();
  }

  const cacheMap = app.stored.get("e-jataka-new");
  assert.ok(cacheMap.has(new URL("./index.html", scope).href));
  assert.ok(cacheMap.has(new URL("./assets/main-new.js", scope).href));
  // 2 precached entries + max 100 runtime entries = 102
  assert.equal(cacheMap.size, 102);
  assert.equal(cacheMap.has(new URL("./lessons/lesson-0.json", scope).href), false);
  assert.equal(cacheMap.has(new URL("./lessons/lesson-104.json", scope).href), true);
});
