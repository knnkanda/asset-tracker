"use client";

import { DailyAsset, CATEGORY_LABELS, CategoryKey } from "@/types";
import { deleteAsset } from "@/lib/storage";

const CATEGORIES: CategoryKey[] = ["domesticStocks", "usStocks", "investmentTrusts"];

interface Props {
  assets: DailyAsset[];
  onEdit: (asset: DailyAsset) => void;
  onDelete: () => void;
}

export default function AssetTable({ assets, onEdit, onDelete }: Props) {
  if (assets.length === 0) return null;

  function handleDelete(date: string) {
    if (confirm(`${date} のデータを削除しますか？`)) {
      deleteAsset(date);
      onDelete();
    }
  }

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden">
      <h2 className="text-lg font-bold text-gray-800 px-6 pt-5 pb-3">
        入力データ一覧
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-pink-50 text-gray-500">
            <tr>
              <th className="text-left px-4 py-2.5 font-semibold">日付</th>
              {CATEGORIES.map((k) => (
                <th key={k} className="text-right px-4 py-2.5 font-semibold">
                  {CATEGORY_LABELS[k]}
                </th>
              ))}
              <th className="text-right px-4 py-2.5 font-semibold">合計</th>
              <th className="px-4 py-2.5" />
            </tr>
          </thead>
          <tbody className="divide-y divide-pink-50">
            {assets.map((a) => (
              <tr key={a.date} className="hover:bg-pink-50/60 transition-colors">
                <td className="px-4 py-3 text-gray-600 text-xs">{a.date}</td>
                {CATEGORIES.map((k) => (
                  <td key={k} className="px-4 py-3 text-right font-bold text-gray-800 font-mono tracking-tight">
                    ¥{a[k].toLocaleString()}
                  </td>
                ))}
                <td className="px-4 py-3 text-right font-black text-pink-600 font-mono tracking-tight">
                  ¥{a.total.toLocaleString()}
                </td>
                <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                  <button
                    onClick={() => onEdit(a)}
                    className="text-pink-400 hover:text-pink-600 text-xs font-medium"
                  >
                    編集
                  </button>
                  <button
                    onClick={() => handleDelete(a.date)}
                    className="text-gray-400 hover:text-red-500 text-xs font-medium"
                  >
                    削除
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
