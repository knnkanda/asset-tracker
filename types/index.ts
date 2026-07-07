export interface DailyAsset {
  date: string; // YYYY-MM-DD
  domesticStocks: number;
  usStocks: number;
  investmentTrusts: number;
  total: number;
}

export type CategoryKey = "domesticStocks" | "usStocks" | "investmentTrusts";

export const CATEGORY_LABELS: Record<CategoryKey, string> = {
  domesticStocks: "国内株式",
  usStocks: "米国株式",
  investmentTrusts: "投資信託",
};

export const CATEGORY_COLORS: Record<CategoryKey | "total", string> = {
  domesticStocks: "#3b82f6",
  usStocks: "#10b981",
  investmentTrusts: "#f59e0b",
  total: "#8b5cf6",
};
