// City catalogue with coordinates and IANA time zones.

export interface City {
  key: string;
  name: string;
  telugu: string;
  latitude: number;
  longitude: number;
  altitude: number;
  timeZone: string;
  isCustom?: boolean;
}

export const CITIES: City[] = [
  { key: "hyderabad", name: "Hyderabad", telugu: "Hyderabad", latitude: 17.385, longitude: 78.4867, altitude: 542, timeZone: "Asia/Kolkata" },
  { key: "amaravati", name: "Amaravati", telugu: "Amaravati", latitude: 16.5131, longitude: 80.5165, altitude: 25, timeZone: "Asia/Kolkata" },
  { key: "vijayawada", name: "Vijayawada", telugu: "Vijayawada", latitude: 16.5062, longitude: 80.648, altitude: 20, timeZone: "Asia/Kolkata" },
  { key: "visakhapatnam", name: "Visakhapatnam", telugu: "Visakhapatnam", latitude: 17.6868, longitude: 83.2185, altitude: 45, timeZone: "Asia/Kolkata" },
  { key: "tirupati", name: "Tirupati", telugu: "Tirupati", latitude: 13.6288, longitude: 79.4192, altitude: 161, timeZone: "Asia/Kolkata" },
  { key: "warangal", name: "Warangal", telugu: "Warangal", latitude: 17.9689, longitude: 79.5941, altitude: 302, timeZone: "Asia/Kolkata" },
  { key: "bengaluru", name: "Bengaluru", telugu: "Bengaluru", latitude: 12.9716, longitude: 77.5946, altitude: 920, timeZone: "Asia/Kolkata" },
  { key: "chennai", name: "Chennai", telugu: "Chennai", latitude: 13.0827, longitude: 80.2707, altitude: 6, timeZone: "Asia/Kolkata" },
  { key: "delhi", name: "New Delhi", telugu: "New Delhi", latitude: 28.6139, longitude: 77.209, altitude: 225, timeZone: "Asia/Kolkata" },
  { key: "mumbai", name: "Mumbai", telugu: "Mumbai", latitude: 19.076, longitude: 72.8777, altitude: 14, timeZone: "Asia/Kolkata" },
  { key: "kolkata", name: "Kolkata", telugu: "Kolkata", latitude: 22.5726, longitude: 88.3639, altitude: 9, timeZone: "Asia/Kolkata" },
  { key: "varanasi", name: "Varanasi", telugu: "Varanasi", latitude: 25.3176, longitude: 82.9739, altitude: 81, timeZone: "Asia/Kolkata" },
  { key: "london", name: "London", telugu: "London", latitude: 51.5074, longitude: -0.1278, altitude: 15, timeZone: "Europe/London" },
  { key: "newyork", name: "New York", telugu: "New York", latitude: 40.7128, longitude: -74.006, altitude: 10, timeZone: "America/New_York" },
  { key: "dubai", name: "Dubai", telugu: "Dubai", latitude: 25.2048, longitude: 55.2708, altitude: 5, timeZone: "Asia/Dubai" },
  { key: "singapore", name: "Singapore", telugu: "Singapore", latitude: 1.3521, longitude: 103.8198, altitude: 15, timeZone: "Asia/Singapore" },
];

export const CUSTOM_CITIES_STORAGE_KEY = "ejataka-custom-cities";

export function isValidCustomCity(raw: unknown): raw is City {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return false;
  const c = raw as Record<string, unknown>;
  return (
    typeof c.key === "string" &&
    c.key.trim().length > 0 &&
    typeof c.name === "string" &&
    c.name.trim().length > 0 &&
    typeof c.latitude === "number" &&
    Number.isFinite(c.latitude) &&
    c.latitude >= -90 &&
    c.latitude <= 90 &&
    typeof c.longitude === "number" &&
    Number.isFinite(c.longitude) &&
    c.longitude >= -180 &&
    c.longitude <= 180 &&
    (c.altitude === undefined || (typeof c.altitude === "number" && Number.isFinite(c.altitude))) &&
    typeof c.timeZone === "string" &&
    c.timeZone.trim().length > 0
  );
}

export function readCustomCities(): City[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CUSTOM_CITIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidCustomCity).map((c) => ({
      ...c,
      key: c.key.trim(),
      name: c.name.trim(),
      telugu: typeof c.telugu === "string" && c.telugu.trim() ? c.telugu.trim() : c.name.trim(),
      altitude: typeof c.altitude === "number" && Number.isFinite(c.altitude) ? c.altitude : 0,
      timeZone: c.timeZone.trim(),
      isCustom: true,
    }));
  } catch {
    return [];
  }
}

export function saveCustomCity(city: City): void {
  if (typeof window === "undefined") return;
  try {
    const normalizedKey = CITIES.some((c) => c.key === city.key)
      ? `custom_${city.key}`
      : city.key;
    const candidate: City = {
      ...city,
      key: normalizedKey,
      altitude: Number.isFinite(city.altitude) ? city.altitude : 0,
      isCustom: true,
    };
    if (!isValidCustomCity(candidate)) return;
    const current = readCustomCities().filter((c) => c.key !== candidate.key);
    localStorage.setItem(CUSTOM_CITIES_STORAGE_KEY, JSON.stringify([...current, candidate]));
  } catch (err) {
    console.error("Failed to save custom city:", err);
  }
}

export function deleteCustomCity(key: string): void {
  if (typeof window === "undefined") return;
  try {
    const current = readCustomCities().filter((c) => c.key !== key);
    localStorage.setItem(CUSTOM_CITIES_STORAGE_KEY, JSON.stringify(current));
  } catch (err) {
    console.error("Failed to delete custom city:", err);
  }
}

export function getAllCities(): City[] {
  const custom = readCustomCities();
  const customKeys = new Set(custom.map((c) => c.key));
  return [...custom, ...CITIES.filter((c) => !customKeys.has(c.key))];
}

export function findCityByKey(key: string): City | undefined {
  if (!key) return undefined;
  return getAllCities().find((c) => c.key === key);
}

export function isKnownCityKey(key: string): boolean {
  return findCityByKey(key) !== undefined;
}

export function cityByKey(key: string): City {
  return findCityByKey(key) ?? CITIES[0];
}
