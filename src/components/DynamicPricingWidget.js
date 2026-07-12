"use client";

import { useState, useEffect, useCallback } from "react";

const CROP_OPTIONS = ["Maize", "Tomatoes", "Beans", "Kale", "Potatoes", "Onions", "Avocados", "Spinach", "Cabbage", "Mangoes", "Rice", "Tea", "Coffee"];
const QUALITY_OPTIONS = ["A", "B+", "B", "C+", "C"];
const SEASON_OPTIONS = ["peak", "normal", "off", "shortage"];
const DEMAND_OPTIONS = ["high", "medium", "low"];

const QUALITY_LABELS = { A: "Premium", "B+": "High", B: "Standard", "C+": "Below Avg", C: "Economy" };
const SEASON_LABELS = { peak: "Peak Harvest", normal: "Normal", off: "Off-Season", shortage: "Supply Shortage" };
const DEMAND_LABELS = { high: "High Demand", medium: "Moderate", low: "Low Demand" };

export default function DynamicPricingWidget() {
  const [crop, setCrop] = useState("Tomatoes");
  const [quality, setQuality] = useState("B");
  const [quantity, setQuantity] = useState(50);
  const [season, setSeason] = useState("normal");
  const [demand, setDemand] = useState("medium");
  const [pricing, setPricing] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchPricing = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/ai/dynamic-pricing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ crop, quality, quantity, season, demand }),
      });
      const data = await res.json();
      if (data.success) setPricing(data.pricing);
    } catch (err) {
      console.error("Failed to fetch dynamic pricing:", err);
    }
    setLoading(false);
  }, [crop, quality, quantity, season, demand]);

  useEffect(() => {
    const timer = setTimeout(fetchPricing, 300);
    return () => clearTimeout(timer);
  }, [fetchPricing]);

  const range = pricing?.priceRange || { floor: 0, ceiling: 0 };
  const fair = pricing?.fairPrice || 0;
  const rangeSpan = range.ceiling - range.floor || 1;
  const fairPos = fair > 0 ? ((fair - range.floor) / rangeSpan) * 100 : 50;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-5">
        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        <h2 className="text-lg font-bold text-gray-900">Dynamic Pricing Calculator</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {/* Crop */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Crop</label>
          <select value={crop} onChange={(e) => setCrop(e.target.value)} className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition">
            {CROP_OPTIONS.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        {/* Quality */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Quality Grade</label>
          <div className="flex gap-1.5">
            {QUALITY_OPTIONS.map((q) => (
              <button key={q} onClick={() => setQuality(q)} className={`flex-1 py-2 rounded-lg text-xs font-semibold transition ${quality === q ? "bg-green-600 text-white" : "bg-gray-50 border border-gray-200 text-gray-600 hover:bg-gray-100"}`}>
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Quantity (kg)</label>
          <input type="range" min="1" max="1000" step="5" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} className="w-full accent-green-600" />
          <div className="flex justify-between text-[10px] text-gray-400 mt-1"><span>1 kg</span><span className="font-bold text-green-700">{quantity} kg</span><span>1,000 kg</span></div>
        </div>

        {/* Season */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Season</label>
          <div className="grid grid-cols-2 gap-1.5">
            {SEASON_OPTIONS.map((s) => (
              <button key={s} onClick={() => setSeason(s)} className={`py-2 px-2 rounded-lg text-[11px] font-semibold transition ${season === s ? "bg-green-600 text-white" : "bg-gray-50 border border-gray-200 text-gray-600 hover:bg-gray-100"}`}>
                {SEASON_LABELS[s]}
              </button>
            ))}
          </div>
        </div>

        {/* Demand */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Demand Level</label>
          <div className="flex gap-1.5">
            {DEMAND_OPTIONS.map((d) => (
              <button key={d} onClick={() => setDemand(d)} className={`flex-1 py-2 rounded-lg text-xs font-semibold transition ${demand === d ? "bg-green-600 text-white" : "bg-gray-50 border border-gray-200 text-gray-600 hover:bg-gray-100"}`}>
                {DEMAND_LABELS[d]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Price Display */}
      <div className={`transition-opacity ${loading ? "opacity-50" : "opacity-100"}`}>
        {pricing && (
          <div className="space-y-5">
            {/* Fair Price */}
            <div className="text-center bg-green-50 border border-green-200 rounded-xl p-5">
              <p className="text-xs text-gray-500 font-medium uppercase">Fair Market Price</p>
              <p className="text-4xl font-bold text-green-700 mt-1">${fair}</p>
              <p className="text-sm text-gray-500 mt-1">per {pricing.unit}</p>
              <p className="text-sm text-gray-600 mt-2 font-medium">Total Value: $ {(fair * quantity).toLocaleString()}</p>
            </div>

            {/* Price Range */}
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-3">Price Range</p>
              <div className="relative h-8 bg-gradient-to-r from-red-200 via-amber-200 via-green-200 to-green-300 rounded-full overflow-visible">
                <div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-green-600 rounded-full border-2 border-white shadow-md transition-all" style={{ left: `${fairPos}%` }} />
              </div>
              <div className="flex justify-between mt-2 text-xs">
                <div className="text-center"><p className="text-red-500 font-bold">${range.floor}</p><p className="text-gray-400">Floor</p></div>
                <div className="text-center"><p className="text-green-700 font-bold">${fair}</p><p className="text-gray-400">Fair</p></div>
                <div className="text-center"><p className="text-green-600 font-bold">${range.ceiling}</p><p className="text-gray-400">Ceiling</p></div>
              </div>
            </div>

            {/* Factor Breakdown */}
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-3">Price Factor Breakdown</p>
              <div className="space-y-2.5">
                {(pricing.factors || []).map((factor, i) => {
                  const isPositive = factor.contribution > 0;
                  const isNegative = factor.contribution < 0;
                  return (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${isPositive ? "bg-green-500" : isNegative ? "bg-red-500" : "bg-gray-300"}`} />
                        <span className="text-sm text-gray-700">{factor.name}</span>
                        <span className="text-xs text-gray-400 capitalize">({factor.value})</span>
                      </div>
                      <span className={`text-sm font-bold ${isPositive ? "text-green-600" : isNegative ? "text-red-500" : "text-gray-400"}`}>
                        {factor.contribution > 0 ? "+" : ""}{factor.contribution}%
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
