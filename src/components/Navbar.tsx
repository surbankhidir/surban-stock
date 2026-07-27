import React from 'react';
import { LayerTab } from '../types';
import {
  Activity,
  Layers,
  Brain,
  ShieldAlert,
  Database,
  RefreshCw,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

interface NavbarProps {
  activeTab: LayerTab;
  setActiveTab: (tab: LayerTab) => void;
  onOpenGeminiModal: () => void;
  liveTickCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenGeminiModal,
  liveTickCount,
}) => {
  return (
    <header className="bg-white/95 backdrop-blur-xl border-b border-slate-200 sticky top-0 z-40 text-slate-800 shadow-sm font-sans">
      {/* Top Banner Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-blue-50 border border-blue-200 rounded-xl text-blue-600 shadow-sm">
            <TrendingUp className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                AI TRADING PLATFORM
              </span>
              <span className="inline-flex items-center text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 font-mono">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-1.5 animate-pulse"></span>
                LIVE REALTIME
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 mt-0.5">
              Stock & Forex AI Prediction System
            </h1>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-3">
          <div className="hidden sm:flex items-center text-xs text-slate-600 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200 font-mono">
            <Activity className="w-3.5 h-3.5 text-blue-600 mr-1.5" />
            <span>Ticks Data: <strong className="text-slate-900 font-bold">{liveTickCount}</strong></span>
          </div>

          <button
            onClick={onOpenGeminiModal}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold shadow-md transition-all duration-200 active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-amber-200 animate-spin" style={{ animationDuration: '4s' }} />
            <span>Analisis Pasar Gemini AI</span>
          </button>
        </div>
      </div>

      {/* Layer Navigation Tabs */}
      <div className="bg-slate-50 border-t border-slate-200 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center space-x-1.5 overflow-x-auto py-2 scrollbar-none">
          <button
            onClick={() => setActiveTab('DASHBOARD')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'DASHBOARD'
                ? 'bg-white text-blue-700 border border-slate-300 shadow-sm ring-2 ring-blue-500/10'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <Layers className="w-4 h-4 text-blue-600" />
            <span>Ringkasan & Dashboard AI</span>
          </button>

          <button
            onClick={() => setActiveTab('AI_FUSION')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'AI_FUSION'
                ? 'bg-white text-blue-700 border border-slate-300 shadow-sm ring-2 ring-blue-500/10'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <Brain className="w-4 h-4 text-indigo-600" />
            <span>Prediksi & Model Ensemble AI</span>
          </button>

          <button
            onClick={() => setActiveTab('RISK_BACKTEST')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'RISK_BACKTEST'
                ? 'bg-white text-blue-700 border border-slate-300 shadow-sm ring-2 ring-blue-500/10'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <ShieldAlert className="w-4 h-4 text-emerald-600" />
            <span>Manajemen Risiko & Backtest</span>
          </button>

          <button
            onClick={() => setActiveTab('DATA_PIPELINE')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'DATA_PIPELINE'
                ? 'bg-white text-blue-700 border border-slate-300 shadow-sm ring-2 ring-blue-500/10'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <Database className="w-4 h-4 text-amber-600" />
            <span>Pipa Data Streaming</span>
          </button>

          <button
            onClick={() => setActiveTab('MODEL_OPS')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'MODEL_OPS'
                ? 'bg-white text-blue-700 border border-slate-300 shadow-sm ring-2 ring-blue-500/10'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <RefreshCw className="w-4 h-4 text-purple-600" />
            <span>Auto Learning (Model Ops)</span>
          </button>
        </div>
      </div>
    </header>
  );
};
