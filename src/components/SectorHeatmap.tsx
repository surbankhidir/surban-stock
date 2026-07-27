import React from 'react';
import { SECTOR_HEATMAP_DATA } from '../data/mockMarketData';
import { Grid, ArrowUpRight, ArrowDownRight, Layers } from 'lucide-react';

export const SectorHeatmap: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xl font-sans text-slate-800">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Grid className="w-4 h-4 text-blue-600" />
          <span>Heatmap Performa Sektor Pasar</span>
        </h3>
        <span className="text-xs text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200 font-mono font-bold">
          Update Sektor
        </span>
      </div>

      {/* Heatmap Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {SECTOR_HEATMAP_DATA.map((sector, idx) => {
          const isPositive = sector.performance >= 0;

          return (
            <div
              key={idx}
              className={`p-4 rounded-xl border transition-all duration-200 ${
                isPositive
                  ? 'bg-emerald-50/80 border-emerald-200 hover:bg-emerald-100/80'
                  : 'bg-rose-50/80 border-rose-200 hover:bg-rose-100/80'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-extrabold text-slate-900">{sector.name}</span>
                <span
                  className={`text-xs font-mono font-black flex items-center ${
                    isPositive ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {isPositive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                  {isPositive ? '+' : ''}
                  {sector.performance.toFixed(1)}%
                </span>
              </div>

              <div className="text-[11px] text-slate-500 font-mono mb-2 font-medium">
                Kap: {sector.marketCap}
              </div>

              <div className="text-[10px] bg-white px-2 py-1 rounded-lg border border-slate-200 text-slate-700 flex items-center justify-between font-medium shadow-2xs">
                <span>Aset Utama:</span>
                <span className="font-bold font-mono text-blue-700">{sector.topStock}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
