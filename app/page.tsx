"use client";

import { useState, useEffect, useCallback } from "react";
import AssetForm from "@/components/AssetForm";
import AssetChart from "@/components/AssetChart";
import AssetTable from "@/components/AssetTable";
import SummaryCards from "@/components/SummaryCards";
import { DailyAsset } from "@/types";
import { getAssetsForMonth } from "@/lib/storage";
import { exportToCsv } from "@/lib/csv";

export default function Home() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [assets, setAssets] = useState<DailyAsset[]>([]);
  const [editTarget, setEditTarget] = useState<DailyAsset | undefined>();
  const [showForm, setShowForm] = useState(false);

  const reload = useCallback(() => {
    setAssets(getAssetsForMonth(year, month));
  }, [year, month]);

  useEffect(() => {
    reload();
  }, [reload]);

  function handleSave() {
    setShowForm(false);
    setEditTarget(undefined);
    reload();
  }

  function handleEdit(asset: DailyAsset) {
    setEditTarget(asset);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function prevMonth() {
    if (month === 1) {
      setYear((y) => y - 1);
      setMonth(12);
    } else {
      setMonth((m) => m - 1);
    }
  }

  function nextMonth() {
    if (month === 12) {
      setYear((y) => y + 1);
      setMonth(1);
    } else {
      setMonth((m) => m + 1);
    }
  }

  return (
    <main className="min-h-screen">
      <header className="bg-white/20 backdrop-blur-md border-b border-white/30 px-4 py-4 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-bold text-white drop-shadow">KNN株式資産管理</h1>
          <button
            onClick={() => {
              setEditTarget(undefined);
              setShowForm((v) => !v);
            }}
            className="bg-white text-pink-600 hover:bg-pink-50 text-sm font-bold px-5 py-2 rounded-full shadow transition-colors"
          >
            {showForm ? "閉じる" : "+ 入力"}
          </button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {showForm && (
          <AssetForm key={editTarget?.date ?? "new"} initial={editTarget} onSave={handleSave} />
        )}

        <div className="flex items-center justify-between">
          <button
            onClick={prevMonth}
            className="px-4 py-2 rounded-full bg-white/20 hover:bg-white/30 text-white font-medium text-sm transition-colors backdrop-blur-sm"
          >
            ‹ 前月
          </button>
          <span className="font-bold text-white text-lg drop-shadow">
            {year}年{month}月
          </span>
          <button
            onClick={nextMonth}
            className="px-4 py-2 rounded-full bg-white/20 hover:bg-white/30 text-white font-medium text-sm transition-colors backdrop-blur-sm"
          >
            翌月 ›
          </button>
        </div>

        {assets.length > 0 && (
          <div className="flex justify-end">
            <button
              onClick={() =>
                exportToCsv(
                  assets,
                  `資産管理_${year}年${String(month).padStart(2, "0")}月.csv`
                )
              }
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 hover:bg-white text-pink-600 text-sm font-bold shadow transition-all hover:shadow-md"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              CSV出力
            </button>
          </div>
        )}

        <SummaryCards assets={assets} />
        <AssetChart assets={assets} />
        <AssetTable assets={assets} onEdit={handleEdit} onDelete={reload} />
      </div>
    </main>
  );
}
