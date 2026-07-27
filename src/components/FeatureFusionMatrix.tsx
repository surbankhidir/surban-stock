import React, { useState } from 'react';
import { SAMPLE_FEATURE_WEIGHTS } from '../data/mockMarketData';
import { FeatureWeight } from '../types';
import { Cpu, Layers, Sparkles, Filter, CheckCircle, TrendingUp, Sliders } from 'lucide-react';

export const FeatureFusionMatrix: React.FC = () => {
  const [features, setFeatures] = useState<FeatureWeight[]>(SAMPLE_FEATURE_WEIGHTS);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = ['ALL', ...Array.from(new Set(features.map((f) => f.category)))];

  const filteredFeatures =
    selectedCategory === 'ALL'
      ? features
      : features.filter((f) => f.category === selectedCategory);

  const avgWeight = Math.round(
    features.reduce((acc, f) => acc + f.impactWeight, 0) / features.length
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xl font-sans text-slate-800">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-md border border-blue-200">
              FEATURE FUSION ENGINE
            </span>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-blue-600" />
              <span>Matriks Rekayasa Fitur & AI Fusion</span>
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Menggabungkan ratusan indikator (Teknikal, Makro, Sentimen, Volatilitas) menjadi satu probabilitas prediksi akurat.
          </p>
        </div>

        {/* Global Fused Score Badge */}
        <div className="bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 flex items-center space-x-4">
          <div>
            <div className="text-[10px] uppercase font-bold text-slate-500">Sinyal Prediksi Gabungan</div>
            <div className="text-lg font-black text-emerald-600 font-mono flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              <span>BULLISH 82.4%</span>
            </div>
          </div>
          <div className="h-8 w-px bg-slate-200"></div>
          <div>
            <div className="text-[10px] uppercase font-bold text-slate-500">Bobot Pengaruh Rata-Rata</div>
            <div className="text-lg font-black text-blue-600 font-mono">{avgWeight} / 100</div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex items-center space-x-2 my-4 overflow-x-auto py-1 scrollbar-none">
        <Filter className="w-4 h-4 text-slate-500 shrink-0 mr-1" />
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all shrink-0 ${
              selectedCategory === cat
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200'
            }`}
          >
            {cat === 'ALL' ? 'Semua Fitur' : cat}
          </button>
        ))}
      </div>

      {/* Feature Matrix Table / Slider List */}
      <div className="space-y-3 mt-4">
        {filteredFeatures.map((feat, idx) => {
          const isPositive = feat.sentiment === 'POSITIVE';
          const isNegative = feat.sentiment === 'NEGATIVE';

          return (
            <div
              key={idx}
              className="bg-slate-50 p-4 rounded-xl border border-slate-200 hover:border-blue-300 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              {/* Feature Info */}
              <div className="md:w-1/3">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white text-slate-700 border border-slate-200">
                    {feat.category}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      isPositive
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        : isNegative
                        ? 'bg-rose-100 text-rose-800 border border-rose-200'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {feat.sentiment === 'POSITIVE' ? 'POSITIF' : feat.sentiment === 'NEGATIVE' ? 'NEGATIF' : 'NETRAL'}
                  </span>
                </div>
                <div className="text-sm font-bold text-slate-900">{feat.featureName}</div>
                <div className="text-xs font-mono text-slate-500 mt-0.5">
                  Nilai Saat Ini: <span className="text-blue-700 font-bold">{feat.value}</span>
                </div>
              </div>

              {/* Weight Slider / Progress Bar */}
              <div className="md:w-1/2 flex items-center space-x-3">
                <div className="w-full">
                  <div className="flex justify-between text-xs text-slate-600 mb-1 font-medium">
                    <span className="flex items-center gap-1">
                      <Sliders className="w-3 h-3 text-slate-500" />
                      <span>Bobot Pengaruh AI</span>
                    </span>
                    <span className="font-mono font-bold text-slate-900">{feat.impactWeight}%</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden border border-slate-300">
                    <div
                      className={`h-full transition-all duration-300 ${
                        isPositive ? 'bg-emerald-500' : isNegative ? 'bg-rose-500' : 'bg-blue-600'
                      }`}
                      style={{ width: `${feat.impactWeight}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="md:w-1/6 text-right">
                <span className="text-xs text-emerald-700 font-bold bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 inline-flex items-center">
                  <CheckCircle className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                  Aktif
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Formula logic */}
      <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-200">
        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>Formula Integrasi Sinyal Layer 4</span>
        </h4>
        <p className="text-xs font-mono text-slate-600 leading-relaxed">
          P(Bullish) = σ ( w₁·RSI + w₂·Berita_Positif + w₃·Suku_Bunga + w₄·Volume_Tinggi ) = <strong className="text-emerald-700 font-bold">82.4% Probabilitas Naik</strong>
        </p>
      </div>
    </div>
  );
};
