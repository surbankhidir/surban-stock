import React, { useState } from 'react';
import { RECENT_NEWS, MACRO_INDICATORS } from '../data/mockMarketData';
import { Newspaper, Globe, Star, TrendingUp, Send, Sparkles } from 'lucide-react';

export const NewsSentimentMeter: React.FC = () => {
  const [newsInput, setNewsInput] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [customAnalysisResult, setCustomAnalysisResult] = useState<any>(null);

  const handleAnalyzeCustomNews = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsInput.trim()) return;

    setAnalyzing(true);
    try {
      const res = await fetch('/api/news-sentiment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ newsText: newsInput }),
      });
      const data = await res.json();
      setCustomAnalysisResult(data);
    } catch (err) {
      console.error('Failed to analyze custom news sentiment', err);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xl space-y-6 font-sans text-slate-800">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Newspaper className="w-5 h-5 text-blue-600" />
            <span>Sentimen Berita Finansial & Dampak Pasar</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Analisis NLP sentimen agregat dari RSS berita global, Reuters, Twitter/X, dan kalender ekonomi.
          </p>
        </div>
        <span className="text-xs bg-emerald-50 text-emerald-700 font-extrabold px-3 py-1 rounded-lg border border-emerald-200 self-start sm:self-auto font-mono">
          Sentimen Keseluruhan: 72% Positif
        </span>
      </div>

      {/* Sentiment Gauge & Breakdown */}
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
        <div className="flex justify-between text-xs font-bold text-slate-700 mb-2 font-mono">
          <span className="text-emerald-700">Positif: 72%</span>
          <span className="text-amber-700">Netral: 20%</span>
          <span className="text-rose-700">Negatif: 8%</span>
        </div>

        {/* Combined Bar */}
        <div className="w-full h-3 rounded-full overflow-hidden flex bg-slate-200 border border-slate-300">
          <div className="bg-emerald-500 h-full" style={{ width: '72%' }} />
          <div className="bg-amber-500 h-full" style={{ width: '20%' }} />
          <div className="bg-rose-500 h-full" style={{ width: '8%' }} />
        </div>
      </div>

      {/* Interactive Custom News Sentiment Analyzer */}
      <div className="bg-blue-50/60 p-4 rounded-xl border border-blue-200">
        <h4 className="text-xs font-bold text-blue-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>Uji Teks Berita Finansial (Gemini NLP Sentiment Analyzer)</span>
        </h4>
        <form onSubmit={handleAnalyzeCustomNews} className="space-y-3">
          <div className="flex gap-2">
            <input
              type="text"
              value={newsInput}
              onChange={(e) => setNewsInput(e.target.value)}
              placeholder="cth: Bank Indonesia menurunkan suku bunga 25bps mendongkrak saham perbankan..."
              className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-2xs"
            />
            <button
              type="submit"
              disabled={analyzing}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shrink-0 transition-colors shadow-xs"
            >
              {analyzing ? 'Menganalisis...' : <><Send className="w-3.5 h-3.5" /> Analisis</>}
            </button>
          </div>
        </form>

        {customAnalysisResult && (
          <div className="mt-3 p-3 bg-white rounded-xl border border-slate-200 text-xs text-slate-800 space-y-1.5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900">Hasil Analisis Sentimen:</span>
              <span
                className={`font-mono font-bold px-2 py-0.5 rounded text-[10px] ${
                  customAnalysisResult.overallSentiment === 'BULLISH'
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                    : 'bg-rose-100 text-rose-800 border border-rose-200'
                }`}
              >
                {customAnalysisResult.overallSentiment} ({customAnalysisResult.impactRating}/5 Bintang)
              </span>
            </div>
            <p className="text-slate-600">{customAnalysisResult.summaryExplanation}</p>
            <div className="text-emerald-700 font-bold font-mono text-[11px]">
              Rekomendasi: {customAnalysisResult.tradingAdvice}
            </div>
          </div>
        )}
      </div>

      {/* News Feed Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {RECENT_NEWS.map((item) => (
          <div
            key={item.id}
            className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between hover:border-blue-300 transition-all"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] mb-2 font-medium">
                <span className="font-bold text-blue-700">{item.source}</span>
                <span className="text-slate-500">{item.timeAgo}</span>
              </div>
              <h4 className="text-xs font-bold text-slate-900 mb-2 leading-snug">{item.title}</h4>
              <p className="text-[11px] text-slate-600 leading-relaxed mb-3">{item.summary}</p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-xs">
              <div className="flex items-center text-amber-500">
                {Array.from({ length: item.impactStars }).map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span
                className={`font-bold font-mono text-[10px] px-2 py-0.5 rounded ${
                  item.sentiment === 'BULLISH'
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                    : 'bg-rose-100 text-rose-800 border border-rose-200'
                }`}
              >
                {item.affectedAsset} ({item.sentiment === 'BULLISH' ? 'NAIK' : 'TURUN'})
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Macro Economic Indicators */}
      <div className="pt-4 border-t border-slate-200">
        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <Globe className="w-4 h-4 text-blue-600" />
          <span>Indikator Makro Ekonomi Utama</span>
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {MACRO_INDICATORS.map((macro, idx) => (
            <div key={idx} className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
              <div className="text-[10px] text-slate-500 mb-1 font-medium">{macro.name}</div>
              <div className="text-sm font-black font-mono text-slate-900">{macro.value}</div>
              <div className="text-[10px] text-emerald-700 font-bold mt-0.5">{macro.change}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
