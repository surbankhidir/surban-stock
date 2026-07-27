import React, { useState, useEffect } from 'react';
import { MarketAsset, AIAnalysisResponse } from '../types';
import { Sparkles, X, Send, Bot, TrendingUp, AlertTriangle, CheckCircle2, ShieldAlert, Cpu } from 'lucide-react';

interface GeminiAnalystModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedAsset: MarketAsset;
}

export const GeminiAnalystModal: React.FC<GeminiAnalystModalProps> = ({
  isOpen,
  onClose,
  selectedAsset,
}) => {
  const [loading, setLoading] = useState(false);
  const [customQuery, setCustomQuery] = useState('');
  const [analysis, setAnalysis] = useState<AIAnalysisResponse | null>(null);

  const fetchAIAnalysis = async (queryOverride?: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/ai-analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          symbol: selectedAsset.symbol,
          name: selectedAsset.name,
          category: selectedAsset.category,
          price: selectedAsset.price,
          changePercent24h: selectedAsset.changePercent24h,
          prediction: selectedAsset.prediction,
          confidenceScore: selectedAsset.confidenceScore,
          customQuery: queryOverride || customQuery,
        }),
      });
      const data = await res.json();
      setAnalysis(data);
    } catch (err) {
      console.error('Failed to fetch Gemini AI analysis', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchAIAnalysis();
    }
  }, [isOpen, selectedAsset.symbol]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col my-auto font-sans text-slate-800">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-blue-600 rounded-2xl text-white shadow-md">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded-md border border-blue-200 uppercase">
                  Gemini 3.6 Flash Engine
                </span>
                <span className="text-xs font-bold text-slate-700 font-mono">
                  {selectedAsset.symbol}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-black text-slate-900 mt-0.5">
                Laporan Diagnostik Analis Pasar Gemini AI
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Custom Question Form */}
        <div className="p-4 bg-white border-b border-slate-200 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchAIAnalysis();
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={customQuery}
              onChange={(e) => setCustomQuery(e.target.value)}
              placeholder={`Tanyakan pertanyaan analisis khusus untuk ${selectedAsset.name} (${selectedAsset.symbol})...`}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-2xs"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shrink-0 transition-colors shadow-xs cursor-pointer"
            >
              {loading ? (
                'Menganalisis...'
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Tanya AI</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Report Content Body */}
        <div className="p-5 overflow-y-auto space-y-5 text-xs text-slate-700 font-sans">
          {loading ? (
            <div className="py-16 text-center space-y-3">
              <Sparkles className="w-8 h-8 text-blue-600 animate-spin mx-auto" />
              <div className="text-sm font-bold text-slate-900">
                Menggabungkan data pasar & mengevaluasi model kecerdasan buatan...
              </div>
              <p className="text-slate-500 text-xs max-w-sm mx-auto">
                Menganalisis indikator teknikal, rilis ekonomi makro, dan sentimen publik untuk {selectedAsset.symbol}.
              </p>
            </div>
          ) : analysis ? (
            <>
              {/* Top Verdict Banner */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-500">
                    Sinyal Prediksi AI
                  </div>
                  <div className="text-2xl font-black text-emerald-700 font-mono flex items-center gap-2">
                    <TrendingUp className="w-6 h-6" />
                    <span>{analysis.prediction}</span>
                    <span className="text-base font-normal text-slate-600">
                      (Tingkat Kepercayaan {analysis.confidenceScore}%)
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-4 font-mono text-xs bg-white px-4 py-2.5 rounded-xl border border-slate-200 shadow-2xs">
                  <div>
                    <span className="text-slate-500 block text-[10px] font-bold">Target Harga</span>
                    <span className="text-emerald-700 font-black">{analysis.targetPrice}</span>
                  </div>
                  <div className="h-6 w-px bg-slate-200" />
                  <div>
                    <span className="text-slate-500 block text-[10px] font-bold">Stop Loss</span>
                    <span className="text-rose-700 font-black">{analysis.stopLossPrice}</span>
                  </div>
                </div>
              </div>

              {/* Executive Summary */}
              <div className="space-y-1.5">
                <h4 className="font-bold text-blue-700 uppercase text-[11px] tracking-wider">
                  Ringkasan Eksekutif
                </h4>
                <p className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-slate-800 leading-relaxed font-medium">
                  {analysis.executiveSummary}
                </p>
              </div>

              {/* Technical Analysis & Macro */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <h4 className="font-bold text-purple-700 uppercase text-[11px] tracking-wider">
                    Analisis Indikator Teknikal
                  </h4>
                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-slate-800 leading-relaxed font-medium">
                    {analysis.technicalAnalysis}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h4 className="font-bold text-amber-700 uppercase text-[11px] tracking-wider">
                    Faktor Fundamental & Makro
                  </h4>
                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-slate-800 leading-relaxed font-medium">
                    {analysis.fundamentalAndMacro}
                  </div>
                </div>
              </div>

              {/* Catalysts & Risk Factors */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-emerald-50/70 p-3.5 rounded-xl border border-emerald-200 space-y-2">
                  <h4 className="font-bold text-emerald-800 uppercase text-[11px] tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Katalis Utama (Pendorong Naik)</span>
                  </h4>
                  <ul className="space-y-1 list-disc list-inside text-slate-800 font-medium">
                    {analysis.keyCatalysts?.map((cat, idx) => (
                      <li key={idx}>{cat}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-rose-50/70 p-3.5 rounded-xl border border-rose-200 space-y-2">
                  <h4 className="font-bold text-rose-800 uppercase text-[11px] tracking-wider flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                    <span>Faktor Risiko</span>
                  </h4>
                  <ul className="space-y-1 list-disc list-inside text-slate-800 font-medium">
                    {analysis.riskFactors?.map((risk, idx) => (
                      <li key={idx}>{risk}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Final Recommendation */}
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-200 space-y-1">
                <h4 className="font-bold text-blue-800 uppercase text-[11px] tracking-wider flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-amber-500" />
                  <span>Rekomendasi Tindakan Strategis</span>
                </h4>
                <p className="text-slate-800 leading-relaxed font-bold">
                  {analysis.recommendation}
                </p>
              </div>
            </>
          ) : (
            <div className="text-center text-slate-500 py-10">Laporan belum tersedia.</div>
          )}
        </div>
      </div>
    </div>
  );
};
