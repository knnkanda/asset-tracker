"use client";

import { DailyAsset, CATEGORY_LABELS, CATEGORY_COLORS, CategoryKey } from "@/types";

const CATEGORIES: CategoryKey[] = ["domesticStocks", "usStocks", "investmentTrusts"];

interface Props {
  assets: DailyAsset[];
}

export default function SummaryCards({ assets }: Props) {
  if (assets.length === 0) return null;

  const latest = assets[assets.length - 1];
  const prev = assets.length > 1 ? assets[assets.length - 2] : null;

  function diff(key: CategoryKey | "total"): number | null {
    if (!prev) return null;
    return latest[key] - prev[key];
  }

  function renderDiff(d: number | null) {
    if (d === null) return null;
    const sign = d >= 0 ? "+" : "";
    const color = d >= 0 ? "text-green-600" : "text-red-500";
    return (
      <span className={`text-xs ${color}`}>
        {sign}¥{d.toLocaleString()}
      </span>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {CATEGORIES.map((key) => (
        <div
          key={key}
          className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg px-4 py-4"
          style={{ borderLeft: `4px solid ${CATEGORY_COLORS[key]}` }}
        >
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
            {CATEGORY_LABELS[key]}
          </p>
          <p className="text-lg font-black text-gray-900 tracking-tight">
            ¥{latest[key].toLocaleString()}
          </p>
          {renderDiff(diff(key))}
        </div>
      ))}
      <div
        className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg px-4 py-4 col-span-2 sm:col-span-1"
        style={{ borderLeft: `4px solid ${CATEGORY_COLORS.total}` }}
      >
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">総資産</p>
        <p className="text-xl font-black text-pink-600 tracking-tight">
          ¥{latest.total.toLocaleString()}
        </p>
        {renderDiff(diff("total"))}
      </div>
    </div>
  );
}
