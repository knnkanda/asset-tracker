import { DailyAsset } from "@/types";

export function exportToCsv(assets: DailyAsset[], filename: string): void {
  const header = ["日付", "国内株式", "米国株式", "投資信託", "合計"];
  const rows = assets.map((a) => [
    a.date,
    a.domesticStocks,
    a.usStocks,
    a.investmentTrusts,
    a.total,
  ]);

  const csv =
    "﻿" + // BOM for Excel on Windows/Mac
    [header, ...rows].map((row) => row.join(",")).join("\r\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
