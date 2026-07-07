"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { DailyAsset, CATEGORY_LABELS, CATEGORY_COLORS } from "@/types";

interface Props {
  assets: DailyAsset[];
}

function formatYen(value: number): string {
  if (value >= 100_000_000) return `${(value / 100_000_000).toFixed(1)}億`;
  if (value >= 10_000) return `${(value / 10_000).toFixed(0)}万`;
  return value.toLocaleString();
}

export default function AssetChart({ assets }: Props) {
  if (assets.length === 0) {
    return (
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6 flex items-center justify-center h-64 text-gray-400 text-sm">
        この月のデータがありません
      </div>
    );
  }

  const data = assets.map((a) => ({
    date: a.date.slice(5),
    国内株式: a.domesticStocks,
    米国株式: a.usStocks,
    投資信託: a.investmentTrusts,
    合計: a.total,
  }));

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6">
      <h2 className="text-lg font-bold text-gray-800 mb-4">月間推移</h2>
      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 12 }}
            tickLine={false}
          />
          <YAxis
            tickFormatter={formatYen}
            tick={{ fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            width={60}
          />
          <Tooltip
            formatter={(value, name) => [
              typeof value === "number" ? `¥${value.toLocaleString()}` : value,
              name,
            ]}
            contentStyle={{ borderRadius: "8px", fontSize: "12px" }}
          />
          <Legend wrapperStyle={{ fontSize: "12px" }} />
          <Line
            type="monotone"
            dataKey="国内株式"
            stroke={CATEGORY_COLORS.domesticStocks}
            strokeWidth={2}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
          />
          <Line
            type="monotone"
            dataKey="米国株式"
            stroke={CATEGORY_COLORS.usStocks}
            strokeWidth={2}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
          />
          <Line
            type="monotone"
            dataKey="投資信託"
            stroke={CATEGORY_COLORS.investmentTrusts}
            strokeWidth={2}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
          />
          <Line
            type="monotone"
            dataKey="合計"
            stroke={CATEGORY_COLORS.total}
            strokeWidth={2.5}
            strokeDasharray="5 3"
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
