"use client";

import { useState, useEffect } from "react";
import { TrendingUp, TrendingDown, Minus, BarChart3, Sprout, CalendarDays, Sparkles } from "lucide-react";
import BackButton from "@/components/BackButton";

const cropPrices = [
  { crop: "Tomatoes", emoji: "🍅", price: 60, prevPrice: 52, unit: "kg" },
  { crop: "Avocados", emoji: "🥑", price: 80, prevPrice: 70, unit: "kg" },
  { crop: "Maize", emoji: "🌽", price: 45, prevPrice: 45, unit: "kg" },
  { crop: "Beans", emoji: "🫘", price: 55, prevPrice: 58, unit: "kg" },
  { crop: "Kale", emoji: "🥬", price: 30, prevPrice: 28, unit: "bunch" },
  { crop: "Potatoes", emoji: "🥔", price: 40, prevPrice: 42, unit: "kg" },
  { crop: "Onions", emoji: "🧅", price: 50, prevPrice: 45, unit: "kg" },
  { crop: "Mangoes", emoji: "🥭", price: 70, prevPrice: 65, unit: "kg" },
];

const seasonalCrops = {
  January: ["Tomatoes", "Kale", "Spinach", "Cabbage"],
  February: ["Tomatoes", "Kale", "Onions"],
  March: ["Maize", "Beans", "Tomatoes"],
  April: ["Maize", "Beans", "Spinach"],
  May: ["Maize", "Potatoes", "Kale"],
  June: ["Potatoes", "Kale", "Cabbage"],
  July: ["Potatoes", "Kale", "Beans", "Onions"],
  August: ["Beans", "Onions", "Spinach"],
  September: ["Tomatoes", "Avocados", "Mangoes"],
  October: ["Tomatoes", "Avocados", "Mangoes", "Bananas"],
  November: ["Tomatoes", "Avocados", "Bananas"],
  December: ["Tomatoes", "Kale", "Spinach", "Cabbage"],
};

const currentMonth = new Date().toLocaleString("default", { month: "long" });

const allCrops = ["Maize", "Tomatoes", "Avocados", "Beans", "Kale", "Spinach", "Potatoes", "Onions", "Cabbage", "Mangoes", "Bananas", "Rice"];

function MiniSparkline({ trend }) {
  const points =
    trend === "up"
      ? "M0,20 L8,16 16,18 24,10 32,12 40,4 48,8"
      : trend === "down"
        ? "M0,8 L8,10 16,14 24,12 32,18 40,16 48,20"
        : "M0,12 L8,10 16,14 24,12 32,10 40,14 48,12";

  const color = trend === "up" ? "#16a34a" : trend === "down" ? "#ef4444" : "#9ca3af";

  return (
    <svg viewBox="0 0 48 24" className="w-20 h-8">
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function MarketTrends() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const trendingUp = cropPrices.filter((c) => c.price > c.prevPrice).length;
  const trendingDown = cropPrices.filter((c) => c.price < c.prevPrice).length;

  return (
    <div className="space-y-6 animate-fade-in">
      <BackButton href="/dashboard/farmer" />
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Market Trends & Insights</h1>
        <p className="text-sm text-gray-500 mt-1">
          Real-time pricing data and AI-powered market analysis
        </p>
      </div>

      {/* Price Trend Cards */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-200 p-4 animate-pulse">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-200 rounded-xl" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-20" />
                  <div className="h-6 bg-gray-200 rounded w-16" />
                </div>
              </div>
              <div className="mt-3 h-8 bg-gray-200 rounded" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cropPrices.map((item) => {
            const change = ((item.price - item.prevPrice) / item.prevPrice) * 100;
            const trend = change > 0 ? "up" : change < 0 ? "down" : "stable";

            return (
              <div
                key={item.crop}
                className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-2xl">
                    {item.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{item.crop}</p>
                    <p className="text-lg font-bold text-gray-900">
                      ${item.price}<span className="text-xs text-gray-400 font-normal">/{item.unit}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-3">
                  <MiniSparkline trend={trend} />
                  <div className={`flex items-center gap-1 text-xs font-bold ${
                    trend === "up" ? "text-green-600" : trend === "down" ? "text-red-500" : "text-gray-500"
                  }`}>
                    {trend === "up" && <TrendingUp className="w-3.5 h-3.5" />}
                    {trend === "down" && <TrendingDown className="w-3.5 h-3.5" />}
                    {trend === "stable" && <Minus className="w-3.5 h-3.5" />}
                    {change > 0 ? "+" : ""}{change.toFixed(1)}%
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* AI Market Analysis */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-5">
          <Sparkles className="w-5 h-5 text-green-600" />
          <h2 className="text-lg font-bold text-gray-900">AI Market Analysis</h2>
        </div>

        {/* Market Sentiment */}
        <div className="bg-green-50 border border-green-200 rounded-xl p-5 mb-5">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <BarChart3 className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-green-800">Overall Sentiment: Bullish</h3>
                <span className="text-xs bg-green-200 text-green-800 px-2 py-0.5 rounded-full font-medium">
                  +{trendingUp} trending up
                </span>
              </div>
              <p className="text-sm text-green-700 mt-1 leading-relaxed">
                The agricultural market is showing strong upward momentum this week. 
                Tomato and avocado prices continue to rise driven by increased urban demand and reduced supply 
                from key growing regions. Maize prices remain stable, providing a reliable income source.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Top Trending */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-600" />
              Top Trending Crops This Week
            </h3>
            <div className="space-y-2">
              {cropPrices
                .sort((a, b) => (b.price - b.prevPrice) - (a.price - a.prevPrice))
                .slice(0, 4)
                .map((item, i) => (
                  <div key={item.crop} className="flex items-center gap-3 bg-gray-50 rounded-lg p-3">
                    <span className="text-lg font-bold text-gray-300 w-6">#{i + 1}</span>
                    <span className="text-xl">{item.emoji}</span>
                    <span className="text-sm font-medium text-gray-900 flex-1">{item.crop}</span>
                    <span className="text-sm font-bold text-green-600">
                      +{(((item.price - item.prevPrice) / item.prevPrice) * 100).toFixed(1)}%
                    </span>
                  </div>
                ))}
            </div>
          </div>

          {/* Recommended to Plant */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
              <Sprout className="w-4 h-4 text-green-600" />
              Recommended Crops to Plant
            </h3>
            <div className="space-y-2">
              {[
                { crop: "Avocados", reason: "High demand, premium prices in coming months", emoji: "🥑" },
                { crop: "Tomatoes", reason: "Consistent demand, rising prices", emoji: "🍅" },
                { crop: "Kale", reason: "Year-round demand, low maintenance", emoji: "🥬" },
                { crop: "Mangoes", reason: "Peak season approaching, good margins", emoji: "🥭" },
              ].map((item) => (
                <div key={item.crop} className="flex items-start gap-3 bg-gray-50 rounded-lg p-3">
                  <span className="text-xl">{item.emoji}</span>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{item.crop}</p>
                    <p className="text-xs text-gray-500">{item.reason}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Seasonal Calendar */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-5">
          <CalendarDays className="w-5 h-5 text-green-600" />
          <h2 className="text-lg font-bold text-gray-900">Seasonal Crop Calendar</h2>
        </div>
        <p className="text-sm text-gray-500 mb-4">
          Crops currently in season are highlighted in green
        </p>

        {/* Month Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 mb-6">
          {Object.keys(seasonalCrops).map((month) => (
            <div
              key={month}
              className={`text-center py-2.5 rounded-lg text-xs font-semibold transition ${
                month === currentMonth
                  ? "bg-green-600 text-white shadow-sm"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              {month.slice(0, 3)}
            </div>
          ))}
        </div>

        {/* Current Season Crops */}
        <div>
          <p className="text-sm font-bold text-gray-900 mb-3">
            Crops in season — {currentMonth}:
          </p>
          <div className="flex flex-wrap gap-2">
            {(seasonalCrops[currentMonth] || []).map((crop) => (
              <span
                key={crop}
                className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 border border-green-200 px-3 py-1.5 rounded-full text-sm font-medium"
              >
                <span className="w-2 h-2 bg-green-500 rounded-full" />
                {crop}
              </span>
            ))}
          </div>
        </div>

        {/* All Crops Season Grid */}
        <div className="mt-6 overflow-x-auto">
          <div className="min-w-[600px]">
            <div className="grid grid-cols-12 gap-1 text-[10px] font-medium text-gray-400 mb-2">
              {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m) => (
                <div key={m} className={`text-center ${m === currentMonth.slice(0, 3) ? "text-green-600 font-bold" : ""}`}>
                  {m}
                </div>
              ))}
            </div>
            {allCrops.slice(0, 8).map((crop) => (
              <div key={crop} className="grid grid-cols-12 gap-1 mb-1">
                <div className="col-span-12 text-xs font-medium text-gray-700 mb-0.5">{crop}</div>
                {Object.keys(seasonalCrops).map((month) => {
                  const inSeason = seasonalCrops[month]?.includes(crop);
                  const isCurrent = month === currentMonth;
                  return (
                    <div
                      key={month}
                      className={`h-4 rounded-sm ${
                        inSeason
                          ? isCurrent
                            ? "bg-green-500"
                            : "bg-green-200"
                          : "bg-gray-50"
                      }`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
