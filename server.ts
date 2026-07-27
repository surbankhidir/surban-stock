import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// AI Market Asset Diagnostic Analysis
app.post('/api/ai-analyze', async (req, res) => {
  try {
    const {
      symbol = 'BBCA',
      name = 'Bank Central Asia',
      category = 'STOCK',
      price = 10250,
      changePercent24h = 2.24,
      prediction = 'BULLISH',
      confidenceScore = 84,
      customQuery = '',
    } = req.body;

    const prompt = `
You are an expert Chief Quantitative Investment Strategist & AI Financial Engine for a Digital Intelligence Platform.
Perform a comprehensive quantitative and qualitative diagnostic analysis for the asset:
- Symbol: ${symbol} (${name})
- Category: ${category}
- Current Price: ${price}
- 24h Price Change: ${changePercent24h}%
- AI Ensemble Initial Signal: ${prediction} (${confidenceScore}% Confidence)
${customQuery ? `- User Specific Question/Query: "${customQuery}"` : ''}

Provide a realistic, professional, data-backed analysis report adhering strictly to the JSON schema.
Ensure your response is clear, actionable, and formatted in structured JSON.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction:
          'You are a high-level hedge fund quantitative analyst providing market intelligence, risk metrics, technical indicators, and macroeconomic insights.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            assetSymbol: { type: Type.STRING },
            prediction: { type: Type.STRING, description: 'BULLISH, BEARISH, or NEUTRAL' },
            confidenceScore: { type: Type.INTEGER },
            targetPrice: { type: Type.NUMBER },
            stopLossPrice: { type: Type.NUMBER },
            timeframe: { type: Type.STRING },
            executiveSummary: { type: Type.STRING },
            technicalAnalysis: { type: Type.STRING },
            fundamentalAndMacro: { type: Type.STRING },
            sentimentAnalysis: { type: Type.STRING },
            keyCatalysts: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            riskFactors: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            recommendation: { type: Type.STRING },
          },
          required: [
            'assetSymbol',
            'prediction',
            'confidenceScore',
            'targetPrice',
            'stopLossPrice',
            'timeframe',
            'executiveSummary',
            'technicalAnalysis',
            'fundamentalAndMacro',
            'sentimentAnalysis',
            'keyCatalysts',
            'riskFactors',
            'recommendation',
          ],
        },
      },
    });

    const jsonText = response.text || '{}';
    const parsedData = JSON.parse(jsonText);
    res.json(parsedData);
  } catch (error: any) {
    console.error('Error in /api/ai-analyze:', error);
    res.status(500).json({
      error: 'Failed to generate AI analysis',
      message: error?.message || 'Gemini API call failed',
    });
  }
});

// News & Macro Sentiment Synthesis Endpoint
app.post('/api/news-sentiment', async (req, res) => {
  try {
    const { newsText = '' } = req.body;

    const prompt = `
Analyze the following financial news / macroeconomic update and generate a sentiment assessment:
Text: "${newsText}"

Provide a JSON object with:
- overallSentiment: "BULLISH", "BEARISH", or "NEUTRAL"
- impactRating: Number from 1 to 5 stars
- primaryAffectedAssets: Array of string tickers
- summaryExplanation: Concise explanation of market impact
- tradingAdvice: Short risk-adjusted guidance
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallSentiment: { type: Type.STRING },
            impactRating: { type: Type.INTEGER },
            primaryAffectedAssets: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            summaryExplanation: { type: Type.STRING },
            tradingAdvice: { type: Type.STRING },
          },
          required: [
            'overallSentiment',
            'impactRating',
            'primaryAffectedAssets',
            'summaryExplanation',
            'tradingAdvice',
          ],
        },
      },
    });

    const jsonText = response.text || '{}';
    res.json(JSON.parse(jsonText));
  } catch (error: any) {
    console.error('Error in /api/news-sentiment:', error);
    res.status(500).json({ error: 'Failed to analyze news sentiment' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
