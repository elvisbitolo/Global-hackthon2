"use client";

import { useState, useEffect } from "react";
import BackButton from "@/components/BackButton";

const DEMO_ALERTS = [
  { id: "1", crop: "Maize", type: "price_drop", message: "Maize prices expected to drop 12% by Friday due to harvest season starting in northern growing regions. Stock up now.", urgency: "critical", expectedChange: -12, timeframe: "5 days", actionSuggestion: "Buy now before prices recover — bulk orders recommended." },
  { id: "2", crop: "Potatoes", type: "price_drop", message: "Potato prices dropping 15% as southern growing regions harvest floods market. Excellent buying opportunity.", urgency: "critical", expectedChange: -15, timeframe: "1 week", actionSuggestion: "Source large quantities now while prices are low." },
  { id: "3", crop: "Tomatoes", type: "shortage", message: "Tomato supply shortage in Metro Area — prices up 22%. Consider sourcing from alternative regions.", urgency: "critical", expectedChange: 22, timeframe: "1 week", actionSuggestion: "Explore key agricultural belt or Eastern suppliers for better rates." },
  { id: "4", crop: "Beans", type: "bulk_opportunity", message: "Bean buyers getting bulk pricing — 200kg+ orders see 5% discount. Great for institutional supply.", urgency: "opportunity", expectedChange: -5, timeframe: "2 weeks", actionSuggestion: "Consolidate orders for bulk pricing tiers." },
  { id: "5", crop: "Onions", type: "opportunity", message: "Onion prices climbing 10% due to delayed planting. Lock in current prices with forward contracts.", urgency: "opportunity", expectedChange: 10, timeframe: "2 weeks", actionSuggestion: "Negotiate fixed-price contracts with reliable farmers." },
  { id: "6", crop: "Avocados", type: "export_demand", message: "Avocado export demand surging — retail prices up 18%. Domestic supply tightening.", urgency: "opportunity", expectedChange: 18, timeframe: "1 week", actionSuggestion: "Secure avocado supplies early to meet restaurant demand." },
  { id: "7", crop: "Kale", type: "demand_surge", message: "Kale prices stable. Consistent supply from peri-urban farms means reliable daily sourcing.", urgency: "info", expectedChange: 2, timeframe: "1 month", actionSuggestion: "Set up standing orders for daily delivery." },
  { id: "8", crop: "Mangoes", type: "seasonal", message: "Mango season approaching on the coast. Plan bulk purchases for December inventory.", urgency: "info", expectedChange: 15, timeframe: "2 months", actionSuggestion: "Connect with coastal farmers for pre-season pricing." },
];

const URGENCY_STYLES = {
  critical: { border: "border-l-red-500", bg: "bg-red-50", badge: "bg-red-100 text-red-700", icon: "bg-red-100 text-red-600" },
  opportunity: { border: "border-l-amber-500", bg: "bg-amber-50", badge: "bg-amber-100 text-amber-700", icon: "bg-amber-100 text-amber-600" },
  info: { border: "border-l-blue-500", bg: "bg-blue-50", badge: "bg-blue-100 text-blue-700", icon: "bg-blue-100 text-blue-600" },
};

const FILTERS = [
  { key: "all", label: "All" },
  { key: "critical", label: "Critical" },
  { key: "opportunity", label: "Opportunities" },
  { key: "info", label: "Info" },
];

const CROP_OPTIONS = ["Maize", "Tomatoes", "Beans", "Kale", "Potatoes", "Onions", "Avocados", "Mangoes", "Spinach", "Cabbage"];

export default function BuyerAlertsPage() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [customForm, setCustomForm] = useState({ crop: "Maize", threshold: "", type: "price_below" });

  useEffect(() => {
    async function fetchAlerts() {
      try {
        const res = await fetch("/api/ai/alerts?role=buyer");
        const data = await res.json();
        if (data.success && data.alerts?.length > 0) setAlerts(data.alerts);
        else setAlerts(DEMO_ALERTS);
      } catch {
        setAlerts(DEMO_ALERTS);
      }
      setLoading(false);
    }
    fetchAlerts();
  }, []);

  const filtered = filter === "all" ? alerts : alerts.filter((a) => a.urgency === filter);

  return (
    <div className="space-y-6 animate-fade-in">
      <BackButton href="/dashboard/buyer" />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Smart Price Alerts</h1>
          <p className="text-sm text-gray-500 mt-1">AI-powered alerts to help you buy at the right price</p>
        </div>
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 transition flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
          Set Custom Alert
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        {FILTERS.map((f) => (
          <button key={f.key} onClick={() => setFilter(f.key)} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${filter === f.key ? "bg-green-600 text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`}>
            {f.label}
            {f.key !== "all" && <span className="ml-1.5 text-xs opacity-75">({alerts.filter((a) => a.urgency === f.key).length})</span>}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-200 p-5 animate-pulse">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-200 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-48" />
                  <div className="h-3 bg-gray-200 rounded w-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((alert) => {
            const style = URGENCY_STYLES[alert.urgency] || URGENCY_STYLES.info;
            return (
              <div key={alert.id} className={`bg-white rounded-xl border border-gray-200 border-l-4 ${style.border} p-5 hover:shadow-md transition`}>
                <div className="flex items-start gap-4">
                  <div className={`p-2.5 rounded-lg shrink-0 ${style.icon}`}>
                    {alert.urgency === "critical" ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                    ) : alert.urgency === "opportunity" ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-gray-900">{alert.crop}</span>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full capitalize ${style.badge}`}>{alert.urgency}</span>
                      {alert.expectedChange !== 0 && (
                        <span className={`text-xs font-bold ${alert.expectedChange < 0 ? "text-green-600" : "text-red-500"}`}>
                          {alert.expectedChange > 0 ? "+" : ""}{alert.expectedChange}%
                        </span>
                      )}
                      <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{alert.timeframe}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1.5 leading-relaxed">{alert.message}</p>
                    <p className="text-xs text-green-700 mt-2 font-medium">{alert.actionSuggestion}</p>
                  </div>
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <p className="text-sm">No alerts match this filter.</p>
            </div>
          )}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-gray-900">Set Custom Alert</h3>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Crop</label>
                <select value={customForm.crop} onChange={(e) => setCustomForm({ ...customForm, crop: e.target.value })} className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
                  {CROP_OPTIONS.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Alert when price</label>
                <select value={customForm.type} onChange={(e) => setCustomForm({ ...customForm, type: e.target.value })} className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
                  <option value="price_below">Drops below (buy signal)</option>
                  <option value="price_above">Goes above (skip)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Threshold Price ($)</label>
                <input type="number" value={customForm.threshold} onChange={(e) => setCustomForm({ ...customForm, threshold: e.target.value })} placeholder="e.g. 40" className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition">Cancel</button>
              <button onClick={() => setShowModal(false)} className="flex-1 px-4 py-2.5 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 transition">Create Alert</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
