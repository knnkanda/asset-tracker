import { DailyAsset } from "@/types";

const STORAGE_KEY = "asset-tracker-data";

export function loadAssets(): DailyAsset[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveAsset(entry: DailyAsset): void {
  const assets = loadAssets();
  const idx = assets.findIndex((a) => a.date === entry.date);
  if (idx >= 0) {
    assets[idx] = entry;
  } else {
    assets.push(entry);
  }
  assets.sort((a, b) => a.date.localeCompare(b.date));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(assets));
}

export function deleteAsset(date: string): void {
  const assets = loadAssets().filter((a) => a.date !== date);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(assets));
}

export function getAssetsForMonth(year: number, month: number): DailyAsset[] {
  const prefix = `${year}-${String(month).padStart(2, "0")}`;
  return loadAssets().filter((a) => a.date.startsWith(prefix));
}
