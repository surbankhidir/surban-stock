import React, { useState } from 'react';
import { MarketAsset } from '../types';
import {
  TrendingUp,
  TrendingDown,
  Target,
  ShieldAlert,
  Zap,
  Sparkles,
  BarChart3,
  CheckCircle2,
  AlertTriangle,
  PlayCircle,
  Check,
} from 'lucide-react';

interface AIPredictionCardProps {
  asset: MarketAsset;
  onOpenGeminiModal: () => void;
  onOpenTradeModal?: (type: 'BUY' | 'SELL') => void;
}

export const AIPredictionCard: React.FC<AIPredictionCardProps> = ({
  asset,
  onOpenGeminiModal,
  onOpenTradeModal,
}) => {
  const isBullish = asset.prediction === 'BULLISH';
  const isBearish = asset.prediction === 'BEARISH';
  const [copiedSignal, setCopiedSignal] = useState(false);

  const handleCopySignal = () => {
    setCopiedSignal(true);
    setTimeout(() => setCopiedSignal(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xl relative overflow-hidden flex flex-col justify-between font-sans text-slate-800">
      {/* Subtle Background Accent */}
      <div
        className={`absolute -right-12 -top-12 w-48 h-48 rounded-full blur-3xl opacity-10 pointer-events-none ${
          isBullish ? 'bg-emerald-500' : isBearish ? 'bg-rose-500' : 'bg-amber-500'
        }`}
      />

      <div>
        {/* Header Badges */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">
              {asset.category}
            </span>
            <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-200">
              PREDIKSI MODEL AI
            </span>
          </div>

          <div className="flex items-center space-x-1.5 text-xs text-slate-500 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Realtime Engine</span>
          </div>
        </div>

        {/* Asset Title & Price */}
        <div className="flex items-baseline justify-between mb-4">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <span>{asset.symbol}</span>
              <span className="text-xs font-medium text-slate-500">({asset.name})</span>
            </h2>
          </div>
          <div className="text-right">
            <div className="text-2xl font-mono font-black text-slate-900">
              {asset.category === 'FOREX'
                ? asset.price.toFixed(4)
                : asset.price.toLocaleString('en-US', { maximumFractionDigits: 2 })}
            </div>
            <div
              className={`text-xs font-bold font-mono ${
                asset.changePercent24h >= 0 ? 'text-emerald-600' : 'text-rose-600'
              }`}
            >
              {asset.changePercent24h >= 0 ? '+' : ''}
              {asset.changePercent24h.toFixed(2)}% (24j)
            </div>
          </div>
        </div>

        {/* Prediction Hero Box */}
        <div
          className={`p-4 rounded-xl border mb-5 flex flex-col sm:flex-row items-center justify-between gap-4 ${
            isBullish
              ? 'bg-emerald-50/90 border-emerald-200 text-emerald-950'
              : isBearish
              ? 'bg-rose-50/90 border-rose-200 text-rose-950'
              : 'bg-amber-50/90 border-amber-200 text-amber-950'
          }`}
        >
          <div className="flex items-center space-x-3">
            <div
              className={`p-3 rounded-xl shadow-xs ${
                isBullish
                  ? 'bg-emerald-600 text-white'
                  : isBearish
                  ? 'bg-rose-600 text-white'
                  : 'bg-amber-500 text-white'
              }`}
            >
              {isBullish ? (
                <TrendingUp className="w-8 h-8" />
              ) : isBearish ? (
                <TrendingDown className="w-8 h-8" />
              ) : (
                <BarChart3 className="w-8 h-8" />
              )}
            </div>
            <div>
              <div className="text-xs uppercase font-bold tracking-wider text-slate-600">
                Sinyal Prediksi AI
              </div>
              <div className="text-2xl font-black tracking-tight flex items-center gap-2">
                <span>{asset.prediction}</span>
                <span className="text-sm font-semibold px-2 py-0.5 rounded bg-white/80 border border-slate-200 text-slate-800">
                  {isBullish ? 'Beli (Naik)' : isBearish ? 'Jual (Turun)' : 'Tahan'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4 bg-white px-4 py-2.5 rounded-xl border border-slate-200 shadow-xs w-full sm:w-auto justify-around">
            <div className="text-center">
              <div className="text-[10px] text-slate-500 uppercase font-bold">
                Akurasi/Tingkat Yakin
              </div>
              <div className="text-xl font-black text-blue-600 font-mono">
                {asset.confidenceScore}%
              </div>
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div className="text-center">
              <div className="text-[10px] text-slate-500 uppercase font-bold">
                Rasio Risk/Reward
              </div>
              <div className="text-xl font-black text-emerald-600 font-mono">
                {asset.riskRewardRatio}:1
              </div>
            </div>
          </div>
        </div>

        {/* Risk Engine Parameters */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
            <div className="flex items-center text-xs font-medium text-slate-600 mb-1">
              <Target className="w-3.5 h-3.5 text-emerald-600 mr-1.5" />
              <span>Target Profit (TP)</span>
            </div>
            <div className="text-base font-black font-mono text-emerald-600">
              +{asset.targetProfitPercent}%
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5 font-mono">
              Harga: {(asset.price * (1 + asset.targetProfitPercent / 100)).toFixed(2)}
            </div>
          </div>

          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
            <div className="flex items-center text-xs font-medium text-slate-600 mb-1">
              <ShieldAlert className="w-3.5 h-3.5 text-rose-600 mr-1.5" />
              <span>Stop Loss (SL)</span>
            </div>
            <div className="text-base font-black font-mono text-rose-600">
              {asset.stopLossPercent}%
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5 font-mono">
              Harga: {(asset.price * (1 + asset.stopLossPercent / 100)).toFixed(2)}
            </div>
          </div>

          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 col-span-2 sm:col-span-1">
            <div className="flex items-center text-xs font-medium text-slate-600 mb-1">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600 mr-1.5" />
              <span>Risiko Volatilitas</span>
            </div>
            <div className="text-base font-black font-mono text-amber-700">
              {asset.riskLevel}
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">Max Drawdown ~6.2%</div>
          </div>
        </div>

        {/* Key Signal Drivers */}
        <div className="mb-4">
          <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            <span>Faktor Katalis Sinyal Utama</span>
          </div>
          <div className="space-y-1.5">
            {asset.keyDrivers.map((driver, idx) => (
              <div
                key={idx}
                className="flex items-center text-xs font-medium text-slate-700 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 mr-2 shrink-0" />
                <span>{driver}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Action Buttons */}
      <div className="space-y-2 mt-2">
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => onOpenTradeModal && onOpenTradeModal(isBullish ? 'BUY' : 'SELL')}
            className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors shadow-sm"
          >
            <PlayCircle className="w-4 h-4" />
            <span>Simulasi Transaksi</span>
          </button>

          <button
            onClick={handleCopySignal}
            className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs border border-slate-300 flex items-center justify-center space-x-1.5 transition-colors"
          >
            {copiedSignal ? <Check className="w-4 h-4 text-emerald-600" /> : <Zap className="w-4 h-4 text-amber-500" />}
            <span>{copiedSignal ? 'Sinyal Disalin!' : 'Salin Sinyal AI'}</span>
          </button>
        </div>

        <button
          onClick={onOpenGeminiModal}
          className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center space-x-2 transition-colors shadow-md"
        >
          <Sparkles className="w-4 h-4 text-amber-200" />
          <span>Buat Laporan Analisis Lengkap Gemini AI</span>
        </button>
      </div>
    </div>
  );
};

