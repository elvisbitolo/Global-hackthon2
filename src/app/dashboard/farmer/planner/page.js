"use client";

import { useState } from "react";
import BackButton from "@/components/BackButton";

const DEMO_PLAN = {
  farmProfile: {
    size: "medium",
    location: "Central",
    acres: 3,
    budget: 150000,
    experience: "intermediate",
    soilType: "loam",
    waterAccess: "irrigated",
  },
  recommendedCrops: [
    { name: "Tomatoes", emoji: "🍅", expectedRevenue: 396000, riskLevel: "high", plantingSeason: "Feb-Mar, Jul-Aug", harvestTime: "2-3 months", waterNeeds: "high", difficulty: "intermediate", confidenceScore: 88 },
    { name: "Kale", emoji: "🥬", expectedRevenue: 264000, riskLevel: "low", plantingSeason: "Year-round", harvestTime: "1-2 months", waterNeeds: "moderate", difficulty: "beginner", confidenceScore: 85 },
    { name: "Avocados", emoji: "🥑", expectedRevenue: 495000, riskLevel: "medium", plantingSeason: "Mar-May", harvestTime: "3-4 years (first harvest)", waterNeeds: "moderate", difficulty: "advanced", confidenceScore: 82 },
    { name: "Beans", emoji: "🫘", expectedRevenue: 115500, riskLevel: "low", plantingSeason: "Mar-Apr, Oct-Nov", harvestTime: "2-3 months", waterNeeds: "low", difficulty: "beginner", confidenceScore: 79 },
  ],
  monthlyCalendar: [
    { month: "Jan", activities: [{ crop: "Tomatoes", activity: "—" }, { crop: "Kale", activity: "planting" }, { crop: "Avocados", activity: "—" }, { crop: "Beans", activity: "—" }] },
    { month: "Feb", activities: [{ crop: "Tomatoes", activity: "planting" }, { crop: "Kale", activity: "planting" }, { crop: "Avocados", activity: "—" }, { crop: "Beans", activity: "—" }] },
    { month: "Mar", activities: [{ crop: "Tomatoes", activity: "planting" }, { crop: "Kale", activity: "planting" }, { crop: "Avocados", activity: "planting" }, { crop: "Beans", activity: "planting" }] },
    { month: "Apr", activities: [{ crop: "Tomatoes", activity: "growing" }, { crop: "Kale", activity: "planting" }, { crop: "Avocados", activity: "planting" }, { crop: "Beans", activity: "planting" }] },
    { month: "May", activities: [{ crop: "Tomatoes", activity: "growing" }, { crop: "Kale", activity: "planting" }, { crop: "Avocados", activity: "planting" }, { crop: "Beans", activity: "—" }] },
    { month: "Jun", activities: [{ crop: "Tomatoes", activity: "—" }, { crop: "Kale", activity: "planting" }, { crop: "Avocados", activity: "—" }, { crop: "Beans", activity: "—" }] },
    { month: "Jul", activities: [{ crop: "Tomatoes", activity: "planting" }, { crop: "Kale", activity: "planting" }, { crop: "Avocados", activity: "—" }, { crop: "Beans", activity: "—" }] },
    { month: "Aug", activities: [{ crop: "Tomatoes", activity: "planting" }, { crop: "Kale", activity: "planting" }, { crop: "Avocados", activity: "—" }, { crop: "Beans", activity: "—" }] },
    { month: "Sep", activities: [{ crop: "Tomatoes", activity: "growing" }, { crop: "Kale", activity: "planting" }, { crop: "Avocados", activity: "—" }, { crop: "Beans", activity: "—" }] },
    { month: "Oct", activities: [{ crop: "Tomatoes", activity: "growing" }, { crop: "Kale", activity: "planting" }, { crop: "Avocados", activity: "—" }, { crop: "Beans", activity: "planting" }] },
    { month: "Nov", activities: [{ crop: "Tomatoes", activity: "—" }, { crop: "Kale", activity: "planting" }, { crop: "Avocados", activity: "—" }, { crop: "Beans", activity: "planting" }] },
    { month: "Dec", activities: [{ crop: "Tomatoes", activity: "—" }, { crop: "Kale", activity: "planting" }, { crop: "Avocados", activity: "—" }, { crop: "Beans", activity: "—" }] },
  ],
  totalExpectedRevenue: 1270500,
  riskAssessment: "medium",
  tips: [
    "With limited acreage, focus on high-value crops like tomatoes, kale, or capsicum for maximum return per acre.",
    "Diversifying across 4+ crops reduces risk from price fluctuations and weather events.",
    "Register on AI Patanisho to get matched with buyers looking for your specific crops.",
    "Consider drip irrigation — it can increase yields by 40-60% while using less water.",
    "Advanced crops like avocados require patience but offer excellent long-term income. Start with simpler crops alongside.",
  ],
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const ACTIVITY_COLORS = {
  planting: "bg-green-100 text-green-700",
  growing: "bg-amber-100 text-amber-700",
  harvesting: "bg-blue-100 text-blue-700",
  "—": "bg-gray-50 text-gray-400",
};

const RISK_STYLES = {
  low: { bg: "bg-green-50", text: "text-green-700", border: "border-green-200", label: "Low Risk" },
  medium: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", label: "Medium Risk" },
  high: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200", label: "High Risk" },
};

export default function CropPlannerPage() {
  const [demo, setDemo] = useState(false);
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState(null);
  const [form, setForm] = useState({ farmSize: "medium", location: "Central", budget: 150000, experience: "intermediate", soilType: "loam", waterAccess: "irrigated" });

  async function handleGenerate() {
    if (demo) {
      setLoading(true);
      await new Promise((r) => setTimeout(r, 800));
      setPlan(DEMO_PLAN);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/ai/planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) setPlan(data.plan);
    } catch {}
    setLoading(false);
  }

  function updateForm(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <BackButton href="/dashboard/farmer" />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">AI Crop Planner</h1>
          <p className="text-sm text-gray-500 mt-1">Get personalized crop recommendations for your farm</p>
        </div>
        <button onClick={() => setDemo(!demo)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${demo ? "bg-green-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
          {demo ? "Demo ON" : "Demo Mode"}
        </button>
      </div>

      {/* Form */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-5">Your Farm Profile</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Farm Size</label>
            <select value={form.farmSize} onChange={(e) => updateForm("farmSize", e.target.value)} className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition">
              <option value="small">Small — Less than 1 acre</option>
              <option value="medium">Medium — 1 to 5 acres</option>
              <option value="large">Large — 5+ acres</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Location / Region</label>
            <select value={form.location} onChange={(e) => updateForm("location", e.target.value)} className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition">
              <option>Central</option>
              <option>Rift Valley</option>
              <option>Western</option>
              <option>Coast</option>
              <option>Eastern</option>
              <option>Metro Area</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Budget ($)</label>
            <input type="range" min="10000" max="500000" step="10000" value={form.budget} onChange={(e) => updateForm("budget", Number(e.target.value))} className="w-full mt-1 accent-green-600" />
            <div className="flex justify-between text-xs text-gray-500 mt-1"><span>$10k</span><span className="font-semibold text-green-700">${(form.budget / 1000).toFixed(0)}k</span><span>$500k</span></div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Experience Level</label>
            <select value={form.experience} onChange={(e) => updateForm("experience", e.target.value)} className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition">
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="expert">Expert</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Soil Type</label>
            <select value={form.soilType} onChange={(e) => updateForm("soilType", e.target.value)} className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition">
              <option>clay</option>
              <option>loam</option>
              <option>sandy</option>
              <option>silty</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Water Access</label>
            <select value={form.waterAccess} onChange={(e) => updateForm("waterAccess", e.target.value)} className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition">
              <option value="rainfed">Rainfed only</option>
              <option value="irrigated">Irrigated</option>
              <option value="both">Both rainfed & irrigated</option>
            </select>
          </div>
        </div>
        <button onClick={handleGenerate} disabled={loading} className="mt-6 px-6 py-3 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 transition disabled:opacity-50 flex items-center gap-2">
          {loading ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Generating Plan...
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
              Generate My Plan
            </>
          )}
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex flex-col items-center py-12 gap-3">
          <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Analyzing your farm profile...</p>
        </div>
      )}

      {/* Results */}
      {plan && !loading && (
        <div className="space-y-6">
          {/* Revenue + Risk */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <p className="text-sm text-gray-500 font-medium">Total Expected Revenue</p>
              <p className="text-2xl font-bold text-green-700 mt-1">${plan.totalExpectedRevenue.toLocaleString()}</p>
              <p className="text-xs text-gray-400 mt-1">Per season estimate</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <p className="text-sm text-gray-500 font-medium">Risk Assessment</p>
              <p className={`text-2xl font-bold mt-1 capitalize ${RISK_STYLES[plan.riskAssessment]?.text || "text-gray-700"}`}>{plan.riskAssessment}</p>
              <p className="text-xs text-gray-400 mt-1">Based on crop mix</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <p className="text-sm text-gray-500 font-medium">Recommended Crops</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{plan.recommendedCrops.length}</p>
              <p className="text-xs text-gray-400 mt-1">Tailored for your farm</p>
            </div>
          </div>

          {/* Crop Cards */}
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Recommended Crops</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {plan.recommendedCrops.map((crop) => (
                <div key={crop.name} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">{crop.emoji}</span>
                    <div>
                      <h3 className="font-bold text-gray-900 capitalize">{crop.name}</h3>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${RISK_STYLES[crop.riskLevel]?.bg || "bg-gray-100"} ${RISK_STYLES[crop.riskLevel]?.text || "text-gray-600"}`}>
                        {crop.riskLevel} risk
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-gray-500">Revenue</span><span className="font-semibold text-green-700">${crop.expectedRevenue.toLocaleString()}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">Season</span><span className="font-medium text-gray-700">{crop.plantingSeason}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">Harvest</span><span className="font-medium text-gray-700">{crop.harvestTime}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">Water</span><span className="font-medium text-gray-700 capitalize">{crop.waterNeeds}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">Difficulty</span><span className="font-medium text-gray-700 capitalize">{crop.difficulty}</span></div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <div className="flex justify-between text-xs"><span className="text-gray-400">Confidence</span><span className="font-semibold text-green-600">{crop.confidenceScore}%</span></div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5 mt-1"><div className="bg-green-500 h-1.5 rounded-full transition-all" style={{ width: `${crop.confidenceScore}%` }} /></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly Calendar */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Monthly Planting Calendar</h2>
            <div className="overflow-x-auto">
              <div className="min-w-[700px]">
                <div className="grid grid-cols-13 gap-1 mb-2" style={{ gridTemplateColumns: "120px repeat(12, 1fr)" }}>
                  <div />
                  {MONTHS.map((m) => (
                    <div key={m} className="text-center text-[10px] font-bold text-gray-500">{m}</div>
                  ))}
                </div>
                {plan.recommendedCrops.map((crop) => (
                  <div key={crop.name} className="grid grid-cols-13 gap-1 mb-1" style={{ gridTemplateColumns: "120px repeat(12, 1fr)" }}>
                    <div className="text-xs font-medium text-gray-700 flex items-center gap-1.5 pr-2">
                      <span>{crop.emoji}</span>
                      <span className="truncate">{crop.name}</span>
                    </div>
                    {plan.monthlyCalendar.map((month) => {
                      const act = month.activities.find((a) => a.crop === crop.name);
                      const activity = act?.activity || "—";
                      return (
                        <div key={month.month} className={`text-center py-1.5 rounded text-[10px] font-medium ${ACTIVITY_COLORS[activity] || ACTIVITY_COLORS["—"]}`}>
                          {activity === "planting" ? "Sow" : activity === "growing" ? "Grow" : activity === "harvesting" ? "Pick" : "—"}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tips */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Smart Tips</h2>
            <div className="space-y-3">
              {plan.tips.map((tip, i) => (
                <div key={i} className="flex items-start gap-3 bg-green-50 border border-green-100 rounded-lg p-3">
                  <div className="w-6 h-6 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">{i + 1}</div>
                  <p className="text-sm text-gray-700 leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
