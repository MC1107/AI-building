import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface MarketPrediction {
  marketOverview: string;
  sentimentAnalysis: {
    overallScore: number; // -1 to 1
    recentNews: {
      headline: string;
      sentiment: "positive" | "negative" | "neutral";
      impact: string;
    }[];
  };
  technicalIndicators: {
    asset: string;
    rsi: number;
    macd: string;
    bollingerBands: string;
    interpretation: string;
  }[];
  sectors: {
    name: string;
    sentiment: "bullish" | "bearish" | "neutral";
    prediction: string;
    trendScore: number; // 0-100
  }[];
  techFocus: {
    trends: string[];
    topStocks: {
      symbol: string;
      name: string;
      reason: string;
      sentiment: "positive" | "negative" | "neutral";
      technicalSignal: string;
    }[];
    analysis: string;
  };
  personalizedAdvice: string;
}

export async function getMarketAnalysis(
  capital: number,
  riskTolerance: string,
  timeHorizon: string
): Promise<MarketPrediction> {
  const prompt = `
    Analyze the current stock market (as of ${new Date().toLocaleDateString()}) and provide a detailed prediction.
    User Context:
    - Capital: $${capital}
    - Risk Tolerance: ${riskTolerance}
    - Time Horizon: ${timeHorizon}

    Please provide a comprehensive analysis including:
    1. Overall market overview.
    2. Sentiment Analysis: Process daily news and trends. Assign a sentiment score (-1 to 1) and list key recent articles with their sentiment (positive, negative, neutral) and market impact.
    3. Technical Indicators: Provide current RSI, MACD status, and Bollinger Bands interpretation for major indices (S&P 500, NASDAQ) and key technology stocks.
    4. Sector Sentiment: Bullish/Bearish/Neutral predictions for major sectors.
    5. Technology Deep Dive: Focus on tech stocks. List specific stocks to watch (symbol, name) with a clear reason, their current sentiment, and technical signal.
    6. Personalized Strategy: Adjust recommendations based on the user's ${riskTolerance} risk profile.

    Use Google Search to get the latest news, technical data, and trends.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          marketOverview: { type: Type.STRING },
          sentimentAnalysis: {
            type: Type.OBJECT,
            properties: {
              overallScore: { type: Type.NUMBER },
              recentNews: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    headline: { type: Type.STRING },
                    sentiment: { type: Type.STRING, enum: ["positive", "negative", "neutral"] },
                    impact: { type: Type.STRING }
                  },
                  required: ["headline", "sentiment", "impact"]
                }
              }
            },
            required: ["overallScore", "recentNews"]
          },
          technicalIndicators: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                asset: { type: Type.STRING },
                rsi: { type: Type.NUMBER },
                macd: { type: Type.STRING },
                bollingerBands: { type: Type.STRING },
                interpretation: { type: Type.STRING }
              },
              required: ["asset", "rsi", "macd", "bollingerBands", "interpretation"]
            }
          },
          sectors: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                sentiment: { type: Type.STRING, enum: ["bullish", "bearish", "neutral"] },
                prediction: { type: Type.STRING },
                trendScore: { type: Type.NUMBER }
              },
              required: ["name", "sentiment", "prediction", "trendScore"]
            }
          },
          techFocus: {
            type: Type.OBJECT,
            properties: {
              trends: { type: Type.ARRAY, items: { type: Type.STRING } },
              topStocks: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    symbol: { type: Type.STRING },
                    name: { type: Type.STRING },
                    reason: { type: Type.STRING },
                    sentiment: { type: Type.STRING, enum: ["positive", "negative", "neutral"] },
                    technicalSignal: { type: Type.STRING }
                  },
                  required: ["symbol", "name", "reason", "sentiment", "technicalSignal"]
                }
              },
              analysis: { type: Type.STRING }
            },
            required: ["trends", "topStocks", "analysis"]
          },
          personalizedAdvice: { type: Type.STRING }
        },
        required: ["marketOverview", "sentimentAnalysis", "technicalIndicators", "sectors", "techFocus", "personalizedAdvice"]
      }
    }
  });

  try {
    return JSON.parse(response.text || "{}") as MarketPrediction;
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    throw new Error("Failed to generate market analysis.");
  }
}
