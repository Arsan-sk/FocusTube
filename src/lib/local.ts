export function getSet(key: string): Set<string> {
  try {
    return new Set<string>(JSON.parse(localStorage.getItem(key) || "[]"));
  } catch {
    return new Set<string>();
  }
}

export function saveSet(key: string, set: Set<string>) {
  localStorage.setItem(key, JSON.stringify(Array.from(set)));
}

export function getArray<T = any>(key: string, fallback: T[] = []): T[] {
  try {
    return JSON.parse(localStorage.getItem(key) || "null") ?? fallback;
  } catch {
    return fallback;
  }
}

export function pushArray<T = any>(key: string, item: T, max: number | null = null) {
  const arr = getArray<T>(key, []);
  arr.unshift(item);
  const trimmed = max ? arr.slice(0, max) : arr;
  localStorage.setItem(key, JSON.stringify(trimmed));
}

export function ensureDeviceUserId(): string {
  const key = "device_user_id";
  let id = localStorage.getItem(key);
  if (!id) {
    id = cryptoRandomId();
    localStorage.setItem(key, id);
  }
  return id;
}

function cryptoRandomId(): string {
  const bytes = new Uint8Array(16);
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
}


