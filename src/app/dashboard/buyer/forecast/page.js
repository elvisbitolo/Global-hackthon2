"use client";

import { useState, useEffect, useContext } from "react";
import { createClient } from "@/lib/supabase/client";
import { UserContext } from "@/app/dashboard/layout";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Calendar,
  Target,
  ShoppingCart,
  AlertTriangle,
  ArrowRight,
  Info,
  ChevronDown,
} from "lucide-react";
import BackButton from "@/components/BackButton";

const forecastData = {
  Tomatoes: {
    months: [
      { month: "Aug", demand: 82, price: 65, label: "Aug 2026" },
      { month: "Sep", demand: 68, price: 72, label: "Sep 2026" },
      { month: "Oct", demand: 55, price: 80, label: "Oct 2026" },
      { month: "Nov", demand: 90, price: 55, label: "Nov 2026" },
      { month: "Dec", demand: 95, price: 50, label: "Dec 2026" },
      { month: "Jan", demand: 78, price: 68, label: "Jan 2027" },
    ],
    peakMonth: "December",
    lowMonth: "October",
    avgDemand: 78,
    outlook: "Strong demand expected through holiday season. Prices will be most favorable in Nov-Dec.",
    recommendations: [
      { title: "Order Bulk in November", desc: "Prices drop 15% in Nov. Consider placing large orders for year-end demand.", priority: "high" },
      { title: "Reduce Orders in October", desc: "Demand dips to annual low. Minimize stock to avoid waste.", priority: "medium" },
      { title: "Prepare for December Surge", desc: "Peak demand month. Secure supplier commitments early.", priority: "high" },
    ],
    weeklyPlan: [
      { week: "Week 1 (Aug 1-7)", qty: "250 kg", reason: "Moderate demand, maintain baseline stock" },
      { week: "Week 2 (Aug 8-14)", qty: "300 kg", reason: "Demand rising, increase slightly" },
      { week: "Week 3 (Aug 15-21)", qty: "350 kg", reason: "Peak mid-month, prepare for uptick" },
      { week: "Week 4 (Aug 22-31)", qty: "280 kg", reason: "Slight taper, optimize remaining stock" },
    ],
  },
  "Collard Greens": {
    months: [
      { month: "Aug", demand: 70, price: 45, label: "Aug 2026" },
      { month: "Sep", demand: 85, price: 40, label: "Sep 2026" },
      { month: "Oct", demand: 92, price: 35, label: "Oct 2026" },
      { month: "Nov", demand: 75, price: 42, label: "Nov 2026" },
      { month: "Dec", demand: 60, price: 55, label: "Dec 2026" },
      { month: "Jan", demand: 68, price: 48, label: "Jan 2027" },
    ],
    peakMonth: "October",
    lowMonth: "December",
    avgDemand: 75,
    outlook: "Best prices in Oct-Nov. Holiday season sees reduced supply and higher prices.",
    recommendations: [
      { title: "Maximize October Orders", desc: "Peak demand with lowest prices. Ideal buying window.", priority: "high" },
      { title: "Stock Up Before December", desc: "Supply drops during holidays. Pre-order in late Nov.", priority: "medium" },
      { title: "September Ramp-Up", desc: "Demand increasing. Build relationships with key suppliers now.", priority: "medium" },
    ],
    weeklyPlan: [
      { week: "Week 1 (Aug 1-7)", qty: "180 kg", reason: "Baseline demand, steady consumption" },
      { week: "Week 2 (Aug 8-14)", qty: "220 kg", reason: "Rising trend, increase orders" },
      { week: "Week 3 (Aug 15-21)", qty: "250 kg", reason: "Approaching peak, build stock" },
      { week: "Week 4 (Aug 22-31)", qty: "200 kg", reason: "Transition period, maintain moderate levels" },
    ],
  },
  Onions: {
    months: [
      { month: "Aug", demand: 65, price: 80, label: "Aug 2026" },
      { month: "Sep", demand: 60, price: 85, label: "Sep 2026" },
      { month: "Oct", demand: 70, price: 75, label: "Oct 2026" },
      { month: "Nov", demand: 88, price: 60, label: "Nov 2026" },
      { month: "Dec", demand: 95, price: 55, label: "Dec 2026" },
      { month: "Jan", demand: 80, price: 70, label: "Jan 2027" },
    ],
    peakMonth: "December",
    lowMonth: "September",
    avgDemand: 76,
    outlook: "Prices decline toward year-end. High demand during festive season for bulk purchases.",
    recommendations: [
      { title: "Delay Large Orders to Nov-Dec", desc: "Significant price drops expected. Save up to 30% on bulk.", priority: "high" },
      { title: "Monitor September Closely", desc: "Lowest demand month. Good for testing new suppliers at lower volumes.", priority: "low" },
    ],
    weeklyPlan: [
      { week: "Week 1 (Aug 1-7)", qty: "150 kg", reason: "Stable demand, maintain minimum stock" },
      { week: "Week 2 (Aug 8-14)", qty: "150 kg", reason: "No significant change expected" },
      { week: "Week 3 (Aug 15-21)", qty: "180 kg", reason: "Slight uptick approaching, prepare" },
      { week: "Week 4 (Aug 22-31)", qty: "160 kg", reason: "Transition to September, moderate levels" },
    ],
  },
  Avocados: {
    months: [
      { month: "Aug", demand: 55, price: 150, label: "Aug 2026" },
      { month: "Sep", demand: 70, price: 130, label: "Sep 2026" },
      { month: "Oct", demand: 90, price: 110, label: "Oct 2026" },
      { month: "Nov", demand: 95, price: 100, label: "Nov 2026" },
      { month: "Dec", demand: 85, price: 120, label: "Dec 2026" },
      { month: "Jan", demand: 60, price: 145, label: "Jan 2027" },
    ],
    peakMonth: "November",
    lowMonth: "August",
    avgDemand: 76,
    outlook: "Peak harvest season Oct-Nov brings excellent prices. Stock up heavily during this window.",
    recommendations: [
      { title: "Buy Heavy in Oct-Nov", desc: "Harvest season = lowest prices of the year. Perfect for large orders.", priority: "high" },
      { title: "Avoid August Purchases", desc: "Off-season prices are 50% higher. Minimize orders until Sep.", priority: "medium" },
    ],
    weeklyPlan: [
      { week: "Week 1 (Aug 1-7)", qty: "80 kg", reason: "Off-season, keep orders minimal" },
      { week: "Week 2 (Aug 8-14)", qty: "80 kg", reason: "Prices still high, maintain low stock" },
      { week: "Week 3 (Aug 15-21)", qty: "100 kg", reason: "Approaching harvest, slight increase" },
      { week: "Week 4 (Aug 22-31)", qty: "120 kg", reason: "Pre-harvest ramp up, prepare for Oct" },
    ],
  },
};

const crops = Object.keys(forecastData);

export default function BuyerForecastPage() {
  const { user } = useContext(UserContext);
  const [loading, setLoading] = useState(true);
  const [selectedCrop, setSelectedCrop] = useState("Tomatoes");

  const supabase = createClient();

  useEffect(() => {
    async function init() {
      try {
        await supabase.from("orders").select("id").limit(1);
      } catch {
        // Demo mode
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [supabase]);

  const data = forecastData[selectedCrop];
  const maxDemand = Math.max(...data.months.map((m) => m.demand));

  const getBarColor = (demand) => {
    if (demand >= 85) return "bg-green-500";
    if (demand >= 65) return "bg-amber-400";
    return "bg-red-400";
  };

  const getBarLabelColor = (demand) => {
    if (demand >= 85) return "text-green-700";
    if (demand >= 65) return "text-amber-700";
    return "text-red-700";
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Loading forecast data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <BackButton href="/dashboard/buyer" />
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-green-600" />
          AI Demand Forecast
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          AI-powered demand predictions to help you plan orders strategically
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {crops.map((crop) => (
          <button
            key={crop}
            onClick={() => setSelectedCrop(crop)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              selectedCrop === crop
                ? "bg-green-600 text-white"
                : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
            }`}
          >
            {crop}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              6-Month Demand Forecast
            </h2>
            <p className="text-sm text-gray-500">
              {selectedCrop} demand index (0-100 scale)
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 bg-green-500 rounded" />
              <span className="text-gray-500">High</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 bg-amber-400 rounded" />
              <span className="text-gray-500">Medium</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 bg-red-400 rounded" />
              <span className="text-gray-500">Low</span>
            </div>
          </div>
        </div>

        <div className="flex items-end justify-between gap-3 sm:gap-4 h-64 sm:h-72 px-2">
          {data.months.map((m) => {
            const heightPct = (m.demand / maxDemand) * 100;
            return (
              <div
                key={m.month}
                className="flex-1 flex flex-col items-center gap-2 h-full justify-end"
              >
                <div className="text-center">
                  <p className={`text-sm font-bold ${getBarLabelColor(m.demand)}`}>
                    {m.demand}
                  </p>
                  <p className="text-[10px] text-gray-400">
                    ${(m.price / 100).toFixed(2)}/kg
                  </p>
                </div>
                <div
                  className={`w-full rounded-t-lg transition-all duration-500 ${getBarColor(
                    m.demand
                  )}`}
                  style={{ height: `${heightPct}%`, minHeight: "8px" }}
                />
                <p className="text-xs font-medium text-gray-600">{m.month}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-green-600" />
            <p className="text-xs text-gray-500 uppercase font-medium">
              Peak Month
            </p>
          </div>
          <p className="text-lg font-bold text-gray-900">{data.peakMonth}</p>
          <p className="text-xs text-green-600 mt-1">Highest demand period</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-4 h-4 text-red-500" />
            <p className="text-xs text-gray-500 uppercase font-medium">
              Low Month
            </p>
          </div>
          <p className="text-lg font-bold text-gray-900">{data.lowMonth}</p>
          <p className="text-xs text-red-500 mt-1">Best time to buy</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <BarChart3 className="w-4 h-4 text-blue-600" />
            <p className="text-xs text-gray-500 uppercase font-medium">
              Avg Demand
            </p>
          </div>
          <p className="text-lg font-bold text-gray-900">{data.avgDemand}</p>
          <p className="text-xs text-blue-600 mt-1">Index (0-100)</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Info className="w-4 h-4 text-purple-600" />
            <p className="text-xs text-gray-500 uppercase font-medium">
              Outlook
            </p>
          </div>
          <p className="text-sm font-medium text-gray-900 leading-snug">
            {data.outlook.slice(0, 40)}...
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center gap-2">
          <Info className="w-5 h-5 text-green-600" />
          Forecast Summary
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed mb-4">
          {data.outlook}
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-green-600" />
          AI Recommendations
        </h3>
        <div className="space-y-3">
          {data.recommendations.map((rec, i) => {
            const colors = {
              high: "bg-green-50 border-green-200",
              medium: "bg-amber-50 border-amber-200",
              low: "bg-gray-50 border-gray-200",
            };
            const textColors = {
              high: "text-green-700",
              medium: "text-amber-700",
              low: "text-gray-700",
            };
            const badgeColors = {
              high: "bg-green-100 text-green-700",
              medium: "bg-amber-100 text-amber-700",
              low: "bg-gray-100 text-gray-600",
            };
            return (
              <div
                key={i}
                className={`${colors[rec.priority]} border rounded-xl p-4 flex items-start gap-3`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  rec.priority === "high" ? "bg-green-100" : rec.priority === "medium" ? "bg-amber-100" : "bg-gray-100"
                }`}>
                  <ArrowRight className={`w-4 h-4 ${textColors[rec.priority]}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm font-semibold text-gray-900">
                      {rec.title}
                    </h4>
                    <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${badgeColors[rec.priority]}`}>
                      {rec.priority}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{rec.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <ShoppingCart className="w-5 h-5 text-green-600" />
          Order Planning - Next 4 Weeks
        </h3>
        <p className="text-sm text-gray-500 mb-4">
          AI-recommended order quantities based on {selectedCrop} demand forecast
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-500">
                  Week
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">
                  Recommended Qty
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">
                  Reason
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.weeklyPlan.map((plan, i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-4 font-medium text-gray-900">
                    {plan.week}
                  </td>
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center px-2.5 py-1 bg-green-50 text-green-700 font-semibold rounded-lg text-sm border border-green-100">
                      {plan.qty}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{plan.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
