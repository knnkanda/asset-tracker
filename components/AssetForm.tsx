"use client";

import { useState } from "react";
import { DailyAsset, CATEGORY_LABELS, CategoryKey } from "@/types";
import { saveAsset } from "@/lib/storage";

interface Props {
  initial?: DailyAsset;
  onSave: () => void;
}

const CATEGORIES: CategoryKey[] = ["domesticStocks", "usStocks", "investmentTrusts"];

export default function AssetForm({ initial, onSave }: Props) {
  const today = new Date().toISOString().split("T")[0];
  const [date, setDate] = useState(initial?.date ?? today);
  const [values, setValues] = useState<Record<CategoryKey, string>>({
    domesticStocks: initial?.domesticStocks?.toString() ?? "",
    usStocks: initial?.usStocks?.toString() ?? "",
    investmentTrusts: initial?.investmentTrusts?.toString() ?? "",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const domestic = Number(values.domesticStocks.replace(/,/g, "")) || 0;
    const us = Number(values.usStocks.replace(/,/g, "")) || 0;
    const trust = Number(values.investmentTrusts.replace(/,/g, "")) || 0;
    const entry: DailyAsset = {
      date,
      domesticStocks: domestic,
      usStocks: us,
      investmentTrusts: trust,
      total: domestic + us + trust,
    };
    saveAsset(entry);
    onSave();
  }

  function formatInput(val: string): string {
    const num = val.replace(/[^0-9]/g, "");
    return num ? Number(num).toLocaleString() : "";
  }

  const total = CATEGORIES.reduce(
    (sum, k) => sum + (Number(values[k].replace(/,/g, "")) || 0),
    0
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-6 space-y-4"
    >
      <h2 className="text-lg font-bold text-gray-800">資産を入力</h2>

      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">日付</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          className="w-full border-2 border-pink-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200 bg-pink-50"
        />
      </div>

      {CATEGORIES.map((key) => (
        <div key={key}>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
            {CATEGORY_LABELS[key]}
            <span className="normal-case text-gray-400 ml-1">（円）</span>
          </label>
          <input
            type="text"
            inputMode="numeric"
            value={values[key]}
            onChange={(e) =>
              setValues((v) => ({ ...v, [key]: formatInput(e.target.value) }))
            }
            placeholder="0"
            className="w-full border-2 border-pink-200 rounded-xl px-4 py-3 text-2xl font-bold text-gray-900 text-right focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200 bg-white placeholder-gray-300 tracking-wide"
          />
        </div>
      ))}

      <div className="pt-3 border-t-2 border-dashed border-pink-200">
        <div className="flex justify-between items-center">
          <span className="text-sm font-semibold text-gray-500">合計</span>
          <span className="text-3xl font-black text-pink-600 tracking-tight">
            ¥{total.toLocaleString()}
          </span>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold rounded-xl py-3 text-base transition-all shadow-lg hover:shadow-xl active:scale-95"
      >
        保存
      </button>
    </form>
  );
}
