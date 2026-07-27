import React, { useState, useEffect } from 'react';
import {
  INITIAL_ASSETS,
  generateOHLCV,
  generateOrderBook,
} from './data/mockMarketData';
import { MarketAsset, LayerTab } from './types';
import { Navbar } from './components/Navbar';
import { MarketOverviewTicker } from './components/MarketOverviewTicker';
import { AIPredictionCard } from './components/AIPredictionCard';
import { InteractiveChartEngine } from './components/InteractiveChartEngine';
import { FeatureFusionMatrix } from './components/FeatureFusionMatrix';
import { EnsembleModelBreakdown } from './components/EnsembleModelBreakdown';
import { SectorHeatmap } from './components/SectorHeatmap';
import { NewsSentimentMeter } from './components/NewsSentimentMeter';
import { RiskEngineBacktest } from './components/RiskEngineBacktest';
import { DataPipelineOps } from './components/DataPipelineOps';
import { GeminiAnalystModal } from './components/GeminiAnalystModal';

export default function App() {
  const [assets, setAssets] = useState<MarketAsset[]>(INITIAL_ASSETS);
  const [selectedAsset, setSelectedAsset] = useState<MarketAsset>(INITIAL_ASSETS[0]);
  const [activeTab, setActiveTab] = useState<LayerTab>('DASHBOARD');
  const [isGeminiModalOpen, setIsGeminiModalOpen] = useState(false);
  const [liveTickCount, setLiveTickCount] = useState(14820);

  // OHLCV chart data and order book state
  const [chartData, setChartData] = useState(() => generateOHLCV(selectedAsset.symbol, 60));
  const [orderBook, setOrderBook] = useState(() => generateOrderBook(selectedAsset.price));

  // Handle Asset selection
  const handleSelectAsset = (asset: MarketAsset) => {
    setSelectedAsset(asset);
    setChartData(generateOHLCV(asset.symbol, 60));
    setOrderBook(generateOrderBook(asset.price));
  };

  // Simulate real-time streaming tick ticks
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveTickCount((prev) => prev + 1);

      setAssets((prevAssets) =>
        prevAssets.map((asset) => {
          const tickDelta = (Math.random() - 0.49) * (asset.price * 0.001);
          const newPrice = Math.max(0.001, parseFloat((asset.price + tickDelta).toFixed(4)));
          const priceDiff = newPrice - (asset.price - asset.change24h);
          const newChangePct = parseFloat(((priceDiff / asset.price) * 100).toFixed(2));

          return {
            ...asset,
            price: newPrice,
            changePercent24h: newChangePct,
          };
        })
      );
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-100/90 text-slate-800 font-sans selection:bg-blue-600 selection:text-white flex flex-col">
      {/* Platform Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenGeminiModal={() => setIsGeminiModalOpen(true)}
        liveTickCount={liveTickCount}
      />

      {/* Top Ticker Marquee */}
      <MarketOverviewTicker
        assets={assets}
        selectedAsset={selectedAsset}
        onSelectAsset={handleSelectAsset}
      />

      {/* Main Workspace Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Layer 7: Main Interactive Dashboard */}
        {activeTab === 'DASHBOARD' && (
          <div className="space-y-6">
            {/* Top Grid: AI Prediction Hero Card + Interactive Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <AIPredictionCard
                  asset={selectedAsset}
                  onOpenGeminiModal={() => setIsGeminiModalOpen(true)}
                />
              </div>

              <div className="lg:col-span-2">
                <InteractiveChartEngine
                  asset={selectedAsset}
                  dataPoints={chartData}
                  orderBook={orderBook}
                />
              </div>
            </div>

            {/* Middle Grid: Sector Heatmap + News Impact & Sentiment Meter */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <SectorHeatmap />
              </div>

              <div className="lg:col-span-2">
                <NewsSentimentMeter />
              </div>
            </div>
          </div>
        )}

        {/* Layer 4 & 5: AI Fusion & Ensemble Decision Engine */}
        {activeTab === 'AI_FUSION' && (
          <div className="space-y-6">
            <FeatureFusionMatrix />
            <EnsembleModelBreakdown />
          </div>
        )}

        {/* Layer 6: Risk Engine & Strategy Backtesting */}
        {activeTab === 'RISK_BACKTEST' && (
          <div className="space-y-6">
            <RiskEngineBacktest />
          </div>
        )}

        {/* Layer 1-3: Data Pipeline & Feature Engineering */}
        {activeTab === 'DATA_PIPELINE' && (
          <div className="space-y-6">
            <DataPipelineOps />
            <FeatureFusionMatrix />
          </div>
        )}

        {/* Layer 8: Auto Learning & Model Ops */}
        {activeTab === 'MODEL_OPS' && (
          <div className="space-y-6">
            <DataPipelineOps />
            <EnsembleModelBreakdown />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 px-4 text-center text-xs text-slate-500 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            <strong className="text-slate-800">Ekosistem Prediksi Pasar Finansial Gemini AI</strong> — Platform Intelijen Saham, Forex & Kripto
          </div>
          <div className="text-slate-500 font-mono font-medium">
            Powered by Gemini 3.6 Flash & Multi-Layer Neural Architecture
          </div>
        </div>
      </footer>

      {/* Gemini AI Analyst Modal */}
      <GeminiAnalystModal
        isOpen={isGeminiModalOpen}
        onClose={() => setIsGeminiModalOpen(false)}
        selectedAsset={selectedAsset}
      />
    </div>
  );
}
