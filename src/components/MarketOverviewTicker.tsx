import React, { useState, useMemo } from 'react';
import { MarketAsset } from '../types';
import { ArrowUpRight, ArrowDownRight, Flame, Search, Filter } from 'lucide-react';

interface MarketOverviewTickerProps {
  assets: MarketAsset[];
  selectedAsset: MarketAsset;
  onSelectAsset: (asset: MarketAsset) => void;
}

export const MarketOverviewTicker: React.FC<MarketOverviewTickerProps> = ({
  assets,
  selectedAsset,
  onSelectAsset,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = [
    { id: 'ALL', label: 'Semua Aset' },
    { id: 'STOCK', label: 'Saham (IHSG)' },
    { id: 'FOREX', label: 'Forex' },
    { id: 'CRYPTO', label: 'Crypto' },
    { id: 'COMMODITY', label: 'Komoditas' },
    { id: 'INDEX', label: 'Indeks' },
  ];

  const filteredAssets = useMemo(() => {
    return assets.filter((asset) => {
      const matchesSearch =
        asset.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === 'ALL' || asset.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [assets, searchQuery, selectedCategory]);

  return (
    <div className="bg-white border-b border-slate-200 px-4 py-3 shadow-sm font-sans">
      <div className="max-w-7xl mx-auto space-y-2.5">
        {/* Top Controls: Search & Category Filter Pills */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          {/* Quick Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari Saham, Forex, Crypto... (cth: BBCA, EUR/USD, BTC)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex items-center space-x-1 overflow-x-auto scrollbar-none py-0.5">
            <div className="flex items-center space-x-1 text-slate-500 text-[11px] font-semibold uppercase pr-2 border-r border-slate-200 shrink-0">
              <Filter className="w-3.5 h-3.5 text-blue-600" />
              <span>Kategori:</span>
            </div>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all shrink-0 ${
                  selectedCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-xs font-semibold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Ticker Cards Feed */}
        <div className="flex items-center space-x-2.5 overflow-x-auto py-1 scrollbar-none">
          <div className="flex items-center space-x-1 text-slate-500 text-xs font-semibold uppercase tracking-wider pr-2 border-r border-slate-200 shrink-0">
            <Flame className="w-4 h-4 text-amber-500" />
            <span>Pasar:</span>
          </div>

          {filteredAssets.length === 0 ? (
            <div className="text-xs text-slate-400 py-1 font-mono">
              Tidak ada aset ditemukan.
            </div>
          ) : (
            filteredAssets.map((asset) => {
              const isSelected = selectedAsset.id === asset.id;
              const isPositive = asset.changePercent24h >= 0;

              return (
                <button
                  key={asset.id}
                  onClick={() => onSelectAsset(asset)}
                  className={`flex items-center space-x-2.5 px-3 py-1.5 rounded-xl border text-xs transition-all duration-150 shrink-0 ${
                    isSelected
                      ? 'bg-blue-50/90 border-blue-500 text-blue-900 shadow-xs ring-2 ring-blue-500/20 font-semibold'
                      : 'bg-slate-50/80 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
                  }`}
                >
                  <span className="font-bold text-slate-900">{asset.symbol}</span>

                  <span className="font-mono text-slate-900 font-semibold">
                    {asset.category === 'FOREX'
                      ? asset.price.toFixed(4)
                      : asset.price.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                  </span>

                  <div
                    className={`flex items-center font-bold font-mono px-1.5 py-0.5 rounded ${
                      isPositive
                        ? 'bg-emerald-100/70 text-emerald-700'
                        : 'bg-rose-100/70 text-rose-700'
                    }`}
                  >
                    {isPositive ? (
                      <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
                    ) : (
                      <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" />
                    )}
                    <span>
                      {isPositive ? '+' : ''}
                      {asset.changePercent24h.toFixed(2)}%
                    </span>
                  </div>

                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      asset.prediction === 'BULLISH'
                        ? 'bg-emerald-600 text-white'
                        : asset.prediction === 'BEARISH'
                        ? 'bg-rose-600 text-white'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {asset.confidenceScore}% {asset.prediction === 'BULLISH' ? 'NAIK' : asset.prediction === 'BEARISH' ? 'TURUN' : 'NETRAL'}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

