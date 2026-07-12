"use client";

import { useState, useEffect } from "react";
import BackButton from "@/components/BackButton";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const DEMO_SENTIMENT = {
  overallSentiment: "bullish",
  confidence: 76,
  cropSentiments: [
    { crop: "Maize", emoji: "🌽", sentiment: "neutral", confidence: 72, currentPrice: 45, trend: "stable", changePercent: -2, drivers: { supply: "Steady supply from North Rift harvest", demand: "Consistent institutional demand from millers", weather: "Normal rains expected", seasonal: "Mid-season — between planting and harvest" } },
    { crop: "Tomatoes", emoji: "🍅", sentiment: "bullish", confidence: 85, currentPrice: 62, trend: "up", changePercent: 22, drivers: { supply: "Supply shortage in major markets", demand: "Strong urban and institutional demand", weather: "Late rains affected some growing regions", seasonal: "Off-season gap driving prices up" } },
    { crop: "Avocados", emoji: "🥑", sentiment: "bullish", confidence: 91, currentPrice: 88, trend: "up", changePercent: 18, drivers: { supply: "Limited export-quality fruit available", demand: "EU export demand surging — 15% increase", weather: "Good growing conditions in highlands", seasonal: "Peak harvest for Hass variety" } },
    { crop: "Beans", emoji: "🫘", sentiment: "bearish", confidence: 68, currentPrice: 48, trend: "down", changePercent: -8, drivers: { supply: "New harvest flooding major farming regions", demand: "Institutional buyers reducing orders", weather: "Favorable conditions boosted production", seasonal: "Harvest glut — prices temporarily depressed" } },
    { crop: "Kale", emoji: "🥬", sentiment: "neutral", confidence: 78, currentPrice: 30, trend: "stable", changePercent: 3, drivers: { supply: "Consistent supply from peri-urban farms", demand: "Steady household and restaurant demand", weather: "Minimal weather impact on leafy greens", seasonal: "Year-round production — stable market" } },
    { crop: "Potatoes", emoji: "🥔", sentiment: "bearish", confidence: 74, currentPrice: 34, trend: "down", changePercent: -15, drivers: { supply: "Loitoktok harvest flooding urban markets", demand: "Chip manufacturers holding on existing stock", weather: "Good harvest despite early season rains", seasonal: "Peak harvest — oversupply in market" } },
    { crop: "Onions", emoji: "🧅", sentiment: "bullish", confidence: 80, currentPrice: 55, trend: "up", changePercent: 10, drivers: { supply: "Delayed planting in eastern regions reduced supply", demand: "Growing demand from food processors", weather: "Delayed rains disrupted planting schedules", seasonal: "Supply gap between harvests" } },
    { crop: "Tea", emoji: "🍵", sentiment: "bullish", confidence: 88, currentPrice: 520, trend: "up", changePercent: 8, drivers: { supply: "Quality leaves from highland estates", demand: "Strong auction performance at coastal trading centers", weather: "Good rainfall in tea-growing regions", seasonal: "Peak production season" } },
  ],
  topOpportunities: [
    { crop: "Tomatoes", emoji: "🍅", reason: "Supply shortage creating price surge — 22% increase this week", potentialGain: "+22%", timeframe: "1 week", confidence: 85 },
    { crop: "Avocados", emoji: "🥑", reason: "EU export demand at peak — premium pricing for Grade A fruit", potentialGain: "+18%", timeframe: "2 weeks", confidence: 91 },
    { crop: "Onions", emoji: "🧅", reason: "Supply gap from delayed planting — prices climbing steadily", potentialGain: "+10%", timeframe: "2 weeks", confidence: 80 },
  ],
  topRisks: [
    { crop: "Potatoes", emoji: "🥔", reason: "Market oversupply from Loitoktok harvest — prices falling sharply", potentialLoss: "-15%", timeframe: "1 week", severity: "high" },
    { crop: "Beans", emoji: "🫘", reason: "Harvest season glut depressing prices across major farming regions", potentialLoss: "-8%", timeframe: "2 weeks", severity: "medium" },
    { crop: "Maize", emoji: "🌽", reason: "North Rift harvest about to start — expect price pressure", potentialLoss: "-5%", timeframe: "3 weeks", severity: "low" },
  ],
  weeklyTrend: [
    { day: "Mon", index: 105 },
    { day: "Tue", index: 108 },
    { day: "Wed", index: 112 },
    { day: "Thu", index: 110 },
    { day: "Fri", index: 115 },
    { day: "Sat", index: 118 },
    { day: "Sun", index: 114 },
  ],
  summary: "The agricultural market is showing bullish signals this week with 76% confidence. 5 crops trending up, 2 trending down, 1 stable.",
};

const SENTIMENT_STYLES = {
  bullish: { bg: "bg-green-50", text: "text-green-700", border: "border-green-200", ring: "stroke-green-500" },
  bearish: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200", ring: "stroke-red-500" },
  neutral: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", ring: "stroke-amber-500" },
};

const CROP_SENTIMENT_COLORS = {
  bullish: "bg-green-100 text-green-700",
  bearish: "bg-red-100 text-red-700",
  neutral: "bg-gray-100 text-gray-600",
};

const SEVERITY_COLORS = {
  high: "bg-red-100 text-red-700",
  medium: "bg-amber-100 text-amber-700",
  low: "bg-yellow-100 text-yellow-700",
};

export default function SentimentPage() {
  const [sentiment, setSentiment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/ai/sentiment");
        const data = await res.json();
        if (data.success) setSentiment(data.sentiment);
        else setSentiment(DEMO_SENTIMENT);
      } catch {
        setSentiment(DEMO_SENTIMENT);
      }
      setLoading(false);
    }
    fetchData();
  }, []);

  const s = sentiment || DEMO_SENTIMENT;
  const style = SENTIMENT_STYLES[s.overallSentiment] || SENTIMENT_STYLES.neutral;
  const maxIndex = Math.max(...(s.weeklyTrend || []).map((d) => d.index));
  const weeklyData = (s.weeklyTrend || []).map((d) => ({ day: d.day, value: d.index }));

  return (
    <div className="space-y-6 animate-fade-in">
      <BackButton href="/dashboard" />
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Market Sentiment</h1>
        <p className="text-sm text-gray-500 mt-1">AI-powered analysis of the global agricultural market</p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center py-12 gap-3">
          <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Loading market sentiment...</p>
        </div>
      ) : (
        <>
          {/* Overall Gauge */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="relative">
                <svg width="140" height="140" viewBox="0 0 140 140">
                  <circle cx="70" cy="70" r="60" fill="none" stroke="#e5e7eb" strokeWidth="10" />
                  <circle cx="70" cy="70" r="60" fill="none" strokeWidth="10" strokeLinecap="round" className={style.ring} style={{ strokeDasharray: `${(s.confidence / 100) * 377} 377`, transform: "rotate(-90deg)", transformOrigin: "50% 50%", transition: "stroke-dasharray 1s ease" }} />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-gray-900">{s.confidence}%</span>
                  <span className="text-xs text-gray-500">Confidence</span>
                </div>
              </div>
              <div className="text-center sm:text-left">
                <div className="flex items-center gap-3 justify-center sm:justify-start">
                  <span className={`text-xl font-bold capitalize ${style.text}`}>{s.overallSentiment} Market</span>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${style.bg} ${style.text} ${style.border} border`}>{s.confidence}% confidence</span>
                </div>
                <p className="text-sm text-gray-600 mt-2 leading-relaxed max-w-xl">{s.summary}</p>
              </div>
            </div>
          </div>

          {/* Crop Sentiments */}
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Crop Sentiments</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {(s.cropSentiments || []).map((crop) => (
                <div key={crop.crop} className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{crop.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-gray-900 text-sm">{crop.crop}</p>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${CROP_SENTIMENT_COLORS[crop.sentiment]}`}>{crop.sentiment}</span>
                    </div>
                    <div className={`text-right ${crop.changePercent >= 0 ? "text-green-600" : "text-red-500"}`}>
                      <p className="text-lg font-bold">{crop.changePercent >= 0 ? "+" : ""}{crop.changePercent}%</p>
                      <p className="text-[10px] text-gray-400">this week</p>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-start gap-2">
                      <svg className="w-3 h-3 text-gray-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                      <p className="text-xs text-gray-500 leading-relaxed">{crop.drivers.supply}</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <svg className="w-3 h-3 text-gray-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17" /></svg>
                      <p className="text-xs text-gray-500 leading-relaxed">{crop.drivers.demand}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-100">
                    <span className="text-xs text-gray-400">$ {crop.currentPrice}/{crop.trend === "up" ? "kg ↑" : "kg ↓"}</span>
                    <span className="text-xs text-gray-400">{crop.confidence}% conf.</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Opportunities + Risks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                Top Opportunities
              </h2>
              <div className="space-y-3">
                {(s.topOpportunities || []).map((opp, i) => (
                  <div key={i} className="flex items-start gap-3 bg-green-50 border border-green-100 rounded-lg p-3">
                    <span className="text-xl">{opp.emoji}</span>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-gray-900">{opp.crop}</p>
                      <p className="text-xs text-gray-600 mt-0.5">{opp.reason}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs font-bold text-green-700">{opp.potentialGain}</span>
                        <span className="text-[10px] text-gray-400">•</span>
                        <span className="text-xs text-gray-500">{opp.timeframe}</span>
                        <span className="text-[10px] text-gray-400">•</span>
                        <span className="text-xs text-gray-500">{opp.confidence}% conf</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                Top Risks
              </h2>
              <div className="space-y-3">
                {(s.topRisks || []).map((risk, i) => (
                  <div key={i} className="flex items-start gap-3 bg-red-50 border border-red-100 rounded-lg p-3">
                    <span className="text-xl">{risk.emoji}</span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold text-gray-900">{risk.crop}</p>
                        <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full capitalize ${SEVERITY_COLORS[risk.severity]}`}>{risk.severity}</span>
                      </div>
                      <p className="text-xs text-gray-600 mt-0.5">{risk.reason}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs font-bold text-red-600">{risk.potentialLoss}</span>
                        <span className="text-[10px] text-gray-400">•</span>
                        <span className="text-xs text-gray-500">{risk.timeframe}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Weekly Trend */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Weekly Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="value" stroke="#22c55e" fill="#22c55e" fillOpacity={0.1} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
}
