import assert from "node:assert/strict";
import test from "node:test";

// Minimal browser globals mock before importing googleDriveSync
function createStorageMock() {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    getItem(key: string) {
      return store.has(key) ? store.get(key)! : null;
    },
    setItem(key: string, value: string) {
      store.set(key, String(value));
    },
    removeItem(key: string) {
      store.delete(key);
    },
    clear() {
      store.clear();
    },
  };
}

const localStorageMock = createStorageMock();
const listeners = new Map<string, Set<EventListener>>();

(globalThis as unknown as Record<string, unknown>).localStorage = localStorageMock;
(globalThis as unknown as Record<string, unknown>).CustomEvent = class CustomEvent<T = unknown> extends Event {
  detail?: T;
  constructor(type: string, init?: { detail?: T }) {
    super(type);
    this.detail = init?.detail;
  }
};
(globalThis as unknown as Record<string, unknown>).window = {
  addEventListener(type: string, fn: EventListener) {
    if (!listeners.has(type)) listeners.set(type, new Set());
    listeners.get(type)!.add(fn);
  },
  dispatchEvent(ev: Event) {
    const set = listeners.get(ev.type);
    if (set) for (const fn of set) fn(ev);
    return true;
  },
};
Object.defineProperty(globalThis, "navigator", {
  value: { onLine: true },
  configurable: true,
});

const {
  connectAndSyncGoogleDrive,
  disconnectGoogleDrive,
  getCloudSyncStatus,
  syncWithGoogleDrive,
} = await import("../src/lib/googleDriveSync");

test("Case 1: valid localStorage token before expiry runs auto-sync without popup", async () => {
  localStorageMock.clear();
  localStorageMock.setItem("ejataka-gdrive-connected", "1");
  localStorageMock.setItem("ejataka-gdrive-email", "jyotishi@example.com");
  localStorageMock.setItem("ejataka-gdrive-token", "valid-token-123");
  localStorageMock.setItem("ejataka-gdrive-token-exp", String(Date.now() + 30 * 60_000));

  let popupCalled = false;
  let usedAuthHeader = "";
  (globalThis.window as unknown as Record<string, unknown>).google = {
    accounts: {
      oauth2: {
        initTokenClient() {
          popupCalled = true;
          return { requestAccessToken() {} };
        },
      },
    },
  };

  const remotePayload = {
    appName: "e-Jataka",
    version: "1.0",
    type: "master-backup",
    exportedAt: new Date().toISOString(),
    data: {
      settings: null,
      birthProfiles: "[]",
      panchangaTables: null,
      muhurthaFinder: null,
      globalNotes: null,
      eclipseEvents: null,
      chartOptions: null,
      theme: null,
      collapsedSections: null,
      epataProgress: null,
      epataBookmarks: null,
      epataLastPlaylist: null,
      epataLastLessonId: null,
      matchProfiles: null,
      activeMatchProfileId: null,
      matchFinder: null,
      jatakaAnalyzer: null,
      matrimonyBooks: null,
    },
  };

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    const headers = (init?.headers ?? {}) as Record<string, string>;
    if (headers.Authorization) usedAuthHeader = headers.Authorization;

    if (url.includes("drive/v3/files?spaces=appDataFolder")) {
      return new Response(
        JSON.stringify({ files: [{ id: "file-1", name: "ejataka-master-sync.json", modifiedTime: "2026-12-21T00:00:00Z" }] }),
        { status: 200 },
      );
    }
    if (url.includes("alt=media")) {
      return new Response(JSON.stringify(remotePayload), { status: 200 });
    }
    if (url.includes("uploadType=media")) {
      return new Response(JSON.stringify({ id: "file-1" }), { status: 200 });
    }
    return new Response("{}", { status: 200 });
  }) as typeof fetch;

  const result = await syncWithGoogleDrive({ interactive: false });
  assert.equal(result.ok, true);
  assert.equal(popupCalled, false);
  assert.equal(usedAuthHeader, "Bearer valid-token-123");
  assert.equal(getCloudSyncStatus().state, "idle");
});

test("Case 2: expired token shows needs-reauth and Sync Now reconnects with saved email hint (no account picker)", async () => {
  disconnectGoogleDrive();
  localStorageMock.setItem("ejataka-gdrive-connected", "1");
  localStorageMock.setItem("ejataka-gdrive-email", "jyotishi@example.com");
  localStorageMock.setItem("ejataka-gdrive-token", "expired-token");
  localStorageMock.setItem("ejataka-gdrive-token-exp", String(Date.now() - 5_000));

  const backgroundRes = await syncWithGoogleDrive({ interactive: false });
  assert.equal(backgroundRes.ok, false);
  assert.equal(backgroundRes.needsReauth, true);
  assert.equal(getCloudSyncStatus().state, "needs-reauth");
  assert.equal(localStorageMock.getItem("ejataka-gdrive-token"), null);

  let capturedInitConfig: { hint?: string; prompt?: string } | undefined;
  let capturedRequestOverride: { hint?: string; prompt?: string } | undefined;

  (globalThis.window as unknown as Record<string, unknown>).google = {
    accounts: {
      oauth2: {
        initTokenClient(cfg: {
          hint?: string;
          prompt?: string;
          callback: (resp: { access_token?: string; expires_in?: number }) => void;
        }) {
          capturedInitConfig = { hint: cfg.hint, prompt: cfg.prompt };
          return {
            requestAccessToken(override?: { hint?: string; prompt?: string }) {
              capturedRequestOverride = override;
              cfg.callback({ access_token: "fresh-token-456", expires_in: 3600 });
            },
          };
        },
      },
    },
  };

  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = String(input);
    if (url.includes("drive/v3/files?spaces=appDataFolder")) {
      return new Response(JSON.stringify({ files: [] }), { status: 200 });
    }
    if (url.includes("uploadType=multipart")) {
      return new Response(JSON.stringify({ id: "file-new" }), { status: 200 });
    }
    return new Response("{}", { status: 200 });
  }) as typeof fetch;

  const reconnectRes = await connectAndSyncGoogleDrive();
  assert.equal(reconnectRes.ok, true);
  assert.equal(capturedInitConfig?.hint, "jyotishi@example.com");
  assert.equal(capturedInitConfig?.prompt, "");
  assert.equal(capturedRequestOverride?.hint, "jyotishi@example.com");
  assert.equal(capturedRequestOverride?.prompt, "");
  assert.equal(localStorageMock.getItem("ejataka-gdrive-token"), "fresh-token-456");
  assert.ok(Number(localStorageMock.getItem("ejataka-gdrive-token-exp")) > Date.now());
});

test("401 response and disconnect clear token from localStorage", async () => {
  localStorageMock.setItem("ejataka-gdrive-connected", "1");
  localStorageMock.setItem("ejataka-gdrive-token", "revoked-token");
  localStorageMock.setItem("ejataka-gdrive-token-exp", String(Date.now() + 30 * 60_000));

  globalThis.fetch = (async () => new Response("Unauthorized", { status: 401 })) as typeof fetch;

  const res = await syncWithGoogleDrive({ interactive: false });
  assert.equal(res.ok, false);
  assert.equal(res.needsReauth, true);
  assert.equal(getCloudSyncStatus().state, "needs-reauth");
  assert.equal(localStorageMock.getItem("ejataka-gdrive-token"), null);
  assert.equal(localStorageMock.getItem("ejataka-gdrive-token-exp"), null);

  localStorageMock.setItem("ejataka-gdrive-token", "some-token");
  localStorageMock.setItem("ejataka-gdrive-token-exp", String(Date.now() + 30 * 60_000));
  disconnectGoogleDrive();
  assert.equal(localStorageMock.getItem("ejataka-gdrive-token"), null);
  assert.equal(localStorageMock.getItem("ejataka-gdrive-token-exp"), null);
  assert.equal(getCloudSyncStatus().state, "disconnected");
});

test("403 response surfaces exact Google Drive API reason and message", async () => {
  localStorageMock.clear();
  localStorageMock.setItem("ejataka-gdrive-connected", "1");
  localStorageMock.setItem("ejataka-gdrive-token", "scoped-missing-token");
  localStorageMock.setItem("ejataka-gdrive-token-exp", String(Date.now() + 30 * 60_000));

  globalThis.fetch = (async () =>
    new Response(
      JSON.stringify({
        error: {
          code: 403,
          message: "Request had insufficient authentication scopes.",
          errors: [{ reason: "insufficientPermissions", message: "Insufficient Permission" }],
        },
      }),
      { status: 403 },
    )) as typeof fetch;

  const res = await syncWithGoogleDrive({ interactive: false });
  assert.equal(res.ok, false);
  assert.match(res.message, /403 - insufficientPermissions/);
  assert.match(res.message, /insufficient authentication scopes/);
  assert.equal(localStorageMock.getItem("ejataka-gdrive-token"), null);
});
