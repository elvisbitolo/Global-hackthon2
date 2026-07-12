"use client";

import { useState, useEffect } from "react";
import BackButton from "@/components/BackButton";

const DEMO_BUNDLES = [
  {
    id: "bundle-weekly-salad",
    name: "Weekly Salad Bundle",
    items: [
      { crop: "Kale", quantity: 10, unit: "bunches", unitPrice: 30, lineTotal: 300 },
      { crop: "Tomatoes", quantity: 5, unit: "kg", unitPrice: 60, lineTotal: 300 },
      { crop: "Onions", quantity: 3, unit: "kg", unitPrice: 50, lineTotal: 150 },
    ],
    totalPrice: 675,
    savings: 75,
    savingsPercent: 11,
    tag: "Popular",
  },
  {
    id: "bundle-restaurant-starter",
    name: "Restaurant Starter Pack",
    items: [
      { crop: "Tomatoes", quantity: 50, unit: "kg", unitPrice: 58, lineTotal: 2900 },
      { crop: "Onions", quantity: 30, unit: "kg", unitPrice: 48, lineTotal: 1440 },
      { crop: "Kale", quantity: 20, unit: "bunches", unitPrice: 28, lineTotal: 560 },
    ],
    totalPrice: 4504,
    savings: 396,
    savingsPercent: 9,
    tag: "Best Value",
  },
  {
    id: "bundle-staple-grains",
    name: "Staple Grains Bundle",
    items: [
      { crop: "Maize", quantity: 100, unit: "kg", unitPrice: 42, lineTotal: 4200 },
      { crop: "Beans", quantity: 50, unit: "kg", unitPrice: 50, lineTotal: 2500 },
      { crop: "Rice", quantity: 30, unit: "kg", unitPrice: 85, lineTotal: 2550 },
    ],
    totalPrice: 8575,
    savings: 675,
    savingsPercent: 7,
    tag: "Bulk Deal",
  },
  {
    id: "bundle-fresh-produce",
    name: "Fresh Produce Mix",
    items: [
      { crop: "Tomatoes", quantity: 20, unit: "kg", unitPrice: 58, lineTotal: 1160 },
      { crop: "Kale", quantity: 15, unit: "bunches", unitPrice: 28, lineTotal: 420 },
      { crop: "Spinach", quantity: 10, unit: "kg", unitPrice: 32, lineTotal: 320 },
      { crop: "Cabbage", quantity: 10, unit: "kg", unitPrice: 23, lineTotal: 230 },
    ],
    totalPrice: 1908,
    savings: 222,
    savingsPercent: 10,
    tag: "Fresh Pick",
  },
  {
    id: "bundle-tuber-power",
    name: "Tuber Power Bundle",
    items: [
      { crop: "Potatoes", quantity: 80, unit: "kg", unitPrice: 38, lineTotal: 3040 },
      { crop: "Onions", quantity: 30, unit: "kg", unitPrice: 48, lineTotal: 1440 },
      { crop: "Cassava", quantity: 40, unit: "kg", unitPrice: 25, lineTotal: 1000 },
    ],
    totalPrice: 5035,
    savings: 445,
    savingsPercent: 8,
    tag: "Value Pack",
  },
  {
    id: "bundle-coastal-harvest",
    name: "Coastal Harvest Pack",
    items: [
      { crop: "Mangoes", quantity: 20, unit: "kg", unitPrice: 65, lineTotal: 1300 },
      { crop: "Coconuts", quantity: 15, unit: "pieces", unitPrice: 40, lineTotal: 600 },
      { crop: "Cashews", quantity: 5, unit: "kg", unitPrice: 180, lineTotal: 900 },
    ],
    totalPrice: 2456,
    savings: 344,
    savingsPercent: 12,
    tag: "Coastal",
  },
];

const CROSS_SELL = [
  { from: "Tomatoes", to: "Onions", reason: "Buyers who order tomatoes also order onions", discount: 8 },
  { from: "Kale", to: "Spinach", reason: "Buyers who order kale also order spinach", discount: 6 },
  { from: "Maize", to: "Beans", reason: "Buyers who order maize also order beans", discount: 7 },
];

const ALL_CROPS = ["Maize", "Tomatoes", "Beans", "Kale", "Onions", "Potatoes", "Avocados", "Spinach", "Cabbage", "Mangoes", "Rice", "Cassava"];

const TAG_COLORS = {
  "Popular": "bg-green-100 text-green-700",
  "Best Value": "bg-amber-100 text-amber-700",
  "Bulk Deal": "bg-blue-100 text-blue-700",
  "Fresh Pick": "bg-emerald-100 text-emerald-700",
  "Value Pack": "bg-purple-100 text-purple-700",
  "Coastal": "bg-cyan-100 text-cyan-700",
};

export default function BuyerBundlingPage() {
  const [bundles, setBundles] = useState([]);
  const [crossSell, setCrossSell] = useState([]);
  const [loading, setLoading] = useState(true);
  const [demo, setDemo] = useState(false);
  const [customItems, setCustomItems] = useState([]);
  const [selectedCrop, setSelectedCrop] = useState("Tomatoes");
  const [selectedQty, setSelectedQty] = useState(10);

  useEffect(() => {
    async function fetchBundles() {
      try {
        const res = await fetch("/api/ai/bundling");
        const data = await res.json();
        if (data.success) {
          setBundles(data.bundles || []);
          setCrossSell(data.crossSellSuggestions || []);
        } else {
          setBundles(DEMO_BUNDLES);
          setCrossSell(CROSS_SELL);
        }
      } catch {
        setBundles(DEMO_BUNDLES);
        setCrossSell(CROSS_SELL);
      }
      setLoading(false);
    }
    fetchBundles();
  }, []);

  function addCustomItem() {
    const existing = customItems.find((i) => i.crop === selectedCrop);
    if (existing) {
      setCustomItems(customItems.map((i) => i.crop === selectedCrop ? { ...i, quantity: i.quantity + selectedQty } : i));
    } else {
      setCustomItems([...customItems, { crop: selectedCrop, quantity: selectedQty, unit: "kg", unitPrice: Math.floor(Math.random() * 40) + 30 }]);
    }
  }

  function removeCustomItem(crop) {
    setCustomItems(customItems.filter((i) => i.crop !== crop));
  }

  const customTotal = customItems.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0);
  const customSavings = customItems.length >= 3 ? Math.round(customTotal * 0.06) : 0;

  return (
    <div className="space-y-6 animate-fade-in">
      <BackButton href="/dashboard/buyer" />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Smart Bundles for You</h1>
          <p className="text-sm text-gray-500 mt-1">AI-curated product bundles with savings on bulk orders</p>
        </div>
        <button onClick={() => setDemo(!demo)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${demo ? "bg-green-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
          {demo ? "Demo ON" : "Demo Mode"}
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-200 p-5 animate-pulse">
              <div className="h-5 bg-gray-200 rounded w-40 mb-3" />
              <div className="space-y-2">
                <div className="h-3 bg-gray-200 rounded w-full" />
                <div className="h-3 bg-gray-200 rounded w-3/4" />
              </div>
              <div className="mt-4 h-10 bg-gray-200 rounded" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {bundles.map((bundle) => (
            <div key={bundle.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-gray-900 text-sm">{bundle.name}</h3>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${TAG_COLORS[bundle.tag] || "bg-gray-100 text-gray-600"}`}>{bundle.tag}</span>
              </div>

              <div className="space-y-2 flex-1">
                {bundle.items.map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">{item.crop}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400 text-xs">{item.quantity} {item.unit}</span>
                      <span className="font-medium text-gray-700">${item.lineTotal.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="text-gray-400 text-xs line-through">${(bundle.totalPrice + bundle.savings).toLocaleString()}</span>
                  </div>
                  <span className="text-green-600 text-xs font-bold">Save ${bundle.savings.toLocaleString()} ({bundle.savingsPercent}%)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-gray-900">${bundle.totalPrice.toLocaleString()}</span>
                </div>
                <button className="w-full mt-3 px-4 py-2.5 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 transition flex items-center justify-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17" /></svg>
                  Add Bundle to Order
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Cross-sell suggestions */}
      {crossSell.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Frequently Bought Together</h2>
          <div className="space-y-3">
            {crossSell.map((cs, i) => (
              <div key={i} className="flex items-center gap-3 bg-gray-50 rounded-lg p-3">
                <svg className="w-5 h-5 text-green-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                <p className="text-sm text-gray-700 flex-1"><span className="font-semibold">{cs.reason}</span> — <span className="text-green-600 font-bold">Save {cs.discount}%</span></p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Custom Bundle Builder */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Build Your Custom Bundle</h2>
        <p className="text-sm text-gray-500 mb-4">Add 3+ items and get 6% AI-suggested savings automatically.</p>

        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <select value={selectedCrop} onChange={(e) => setSelectedCrop(e.target.value)} className="flex-1 px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
            {ALL_CROPS.map((c) => <option key={c}>{c}</option>)}
          </select>
          <div className="flex items-center gap-2">
            <input type="number" min="1" max="1000" value={selectedQty} onChange={(e) => setSelectedQty(Number(e.target.value))} className="w-24 px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
            <span className="text-xs text-gray-400">kg</span>
          </div>
          <button onClick={addCustomItem} className="px-4 py-2.5 bg-gray-900 text-white rounded-lg text-sm font-semibold hover:bg-gray-800 transition">
            Add
          </button>
        </div>

        {customItems.length > 0 && (
          <div className="space-y-2 mb-4">
            {customItems.map((item) => (
              <div key={item.crop} className="flex items-center justify-between bg-gray-50 rounded-lg px-4 py-2.5">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-900">{item.crop}</span>
                  <span className="text-xs text-gray-400">{item.quantity} {item.unit} × ${item.unitPrice}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-gray-700">${(item.quantity * item.unitPrice).toLocaleString()}</span>
                  <button onClick={() => removeCustomItem(item.crop)} className="text-red-400 hover:text-red-600 transition">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {customItems.length > 0 && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Custom Bundle Total</p>
                {customSavings > 0 && <p className="text-xs text-green-600 font-semibold mt-1">AI Savings: ${customSavings.toLocaleString()} (6%)</p>}
              </div>
              <p className="text-xl font-bold text-gray-900">${(customTotal - customSavings).toLocaleString()}</p>
            </div>
            <button className="w-full mt-3 px-4 py-2.5 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 transition">
              {customItems.length >= 3 ? "Add Custom Bundle to Order" : `Add ${3 - customItems.length} more item(s) for savings`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
