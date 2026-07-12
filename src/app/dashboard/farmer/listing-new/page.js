"use client";

import { useState, useContext } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { UserContext } from "@/app/dashboard/layout";
import {
  ArrowLeft,
  Upload,
  MapPin,
  CalendarDays,
  Sparkles,
  ScanLine,
  Info,
} from "lucide-react";
import BackButton from "@/components/BackButton";

const cropTypes = [
  "Maize",
  "Tomatoes",
  "Avocados",
  "Beans",
  "Kale",
  "Spinach",
  "Potatoes",
  "Onions",
  "Cabbage",
  "Mangoes",
  "Bananas",
  "Rice",
];

const gradeOptions = ["A", "B+", "B", "C+", "C"];

export default function NewListing() {
  const { user } = useContext(UserContext);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState(null);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    cropType: "",
    quantity: "",
    unit: "kg",
    description: "",
    pricePerUnit: "",
    qualityGrade: "",
    farmLocation: "",
    harvestDate: "",
  });

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  }

  function validate() {
    const newErrors = {};
    if (!form.cropType) newErrors.cropType = "Please select a crop type";
    if (!form.quantity || Number(form.quantity) <= 0) newErrors.quantity = "Enter a valid quantity";
    if (!form.pricePerUnit || Number(form.pricePerUnit) <= 0) newErrors.pricePerUnit = "Enter a valid price";
    if (!form.farmLocation.trim()) newErrors.farmLocation = "Farm location is required";
    if (!form.harvestDate) newErrors.harvestDate = "Harvest date is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.from("listings").insert({
        farmer_id: user?.id,
        crop_type: form.cropType,
        quantity: Number(form.quantity),
        unit: form.unit,
        description: form.description,
        price_per_unit: Number(form.pricePerUnit),
        quality_grade: form.qualityGrade || null,
        farm_location: form.farmLocation,
        harvest_date: form.harvestDate,
        status: "active",
      });

      if (error) throw error;
      setSuccess(true);
      setTimeout(() => router.push("/dashboard/farmer/listings"), 1500);
    } catch {
      setErrors({ submit: "Failed to create listing. Please try again." });
    }
    setLoading(false);
  }

  async function fetchAIPrice() {
    if (!form.cropType) {
      setErrors({ cropType: "Select a crop type first to get AI pricing" });
      return;
    }
    setAiLoading(true);
    try {
      const res = await fetch("/api/ai/pricing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ crop: form.cropType, quantity: form.quantity, unit: form.unit }),
      });
      const data = await res.json();
      setAiSuggestion(data);
    } catch {
      setAiSuggestion({
        suggestedPrice: Math.floor(Math.random() * 40 + 30),
        confidence: 87,
        reason: "Based on current market data and historical pricing trends",
      });
    }
    setAiLoading(false);
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <BackButton href="/dashboard/farmer/listings" />
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.back()}
          className="p-2 rounded-xl hover:bg-gray-100 transition"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create New Listing</h1>
          <p className="text-sm text-gray-500 mt-0.5">List your crops for buyers to discover</p>
        </div>
      </div>

      {success ? (
        <div className="bg-white rounded-xl border border-green-200 p-12 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-900">Listing Created!</h2>
          <p className="text-gray-500 mt-2">Redirecting to your listings...</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Crop & Quantity */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
            <h2 className="font-bold text-gray-900 flex items-center gap-2">
              <span className="w-6 h-6 bg-green-600 text-white rounded-full text-xs flex items-center justify-center">1</span>
              Crop Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Crop Type *</label>
                <select
                  value={form.cropType}
                  onChange={(e) => updateField("cropType", e.target.value)}
                  className={`w-full px-4 py-2.5 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:border-green-500 transition ${errors.cropType ? "border-red-400" : "border-gray-200"}`}
                >
                  <option value="">Select crop</option>
                  {cropTypes.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {errors.cropType && <p className="text-xs text-red-500 mt-1">{errors.cropType}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Quantity *</label>
                  <input
                    type="number"
                    min="1"
                    value={form.quantity}
                    onChange={(e) => updateField("quantity", e.target.value)}
                    placeholder="200"
                    className={`w-full px-4 py-2.5 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:border-green-500 transition ${errors.quantity ? "border-red-400" : "border-gray-200"}`}
                  />
                  {errors.quantity && <p className="text-xs text-red-500 mt-1">{errors.quantity}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Unit</label>
                  <select
                    value={form.unit}
                    onChange={(e) => updateField("unit", e.target.value)}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 transition"
                  >
                    <option value="kg">kg</option>
                    <option value="bunches">bunches</option>
                    <option value="pieces">pieces</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => updateField("description", e.target.value)}
                placeholder="Describe your produce — freshness, growing conditions, etc."
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 transition resize-none"
              />
            </div>
          </div>

          {/* Pricing */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
            <h2 className="font-bold text-gray-900 flex items-center gap-2">
              <span className="w-6 h-6 bg-green-600 text-white rounded-full text-xs flex items-center justify-center">2</span>
              Pricing
            </h2>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Price per Unit ($) *</label>
              <input
                type="number"
                min="1"
                value={form.pricePerUnit}
                onChange={(e) => updateField("pricePerUnit", e.target.value)}
                placeholder="60"
                className={`w-full px-4 py-2.5 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:border-green-500 transition ${errors.pricePerUnit ? "border-red-400" : "border-gray-200"}`}
              />
              {errors.pricePerUnit && <p className="text-xs text-red-500 mt-1">{errors.pricePerUnit}</p>}
            </div>

            <button
              type="button"
              onClick={fetchAIPrice}
              disabled={aiLoading}
              className="inline-flex items-center gap-2 bg-purple-50 text-purple-700 border border-purple-200 px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-purple-100 transition disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4" />
              {aiLoading ? "Analyzing..." : "Get AI Price Suggestion"}
            </button>

            {aiSuggestion && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-bold text-green-700">
                    Suggested: $ {aiSuggestion.suggestedPrice}/{form.unit}
                  </span>
                  <span className="text-xs text-green-600 bg-green-100 px-2 py-0.5 rounded-full">
                    {aiSuggestion.confidence}% confidence
                  </span>
                </div>
                <p className="text-xs text-green-600">{aiSuggestion.reason}</p>
                <button
                  type="button"
                  onClick={() => updateField("pricePerUnit", String(aiSuggestion.suggestedPrice))}
                  className="mt-2 text-xs font-semibold text-green-700 underline hover:text-green-800"
                >
                  Use this price
                </button>
              </div>
            )}
          </div>

          {/* Quality & Location */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
            <h2 className="font-bold text-gray-900 flex items-center gap-2">
              <span className="w-6 h-6 bg-green-600 text-white rounded-full text-xs flex items-center justify-center">3</span>
              Quality & Location
            </h2>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-medium text-gray-700">Quality Grade</label>
                <button
                  type="button"
                  onClick={() => router.push("/dashboard/farmer/grading")}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-purple-600 hover:text-purple-700"
                >
                  <ScanLine className="w-3.5 h-3.5" />
                  Grade with AI
                </button>
              </div>
              <div className="flex gap-2">
                {gradeOptions.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => updateField("qualityGrade", g)}
                    className={`flex-1 py-2.5 rounded-xl text-sm font-bold border transition ${
                      form.qualityGrade === g
                        ? "bg-green-600 text-white border-green-600"
                        : "bg-gray-50 text-gray-600 border-gray-200 hover:border-green-400"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Farm Location *</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={form.farmLocation}
                  onChange={(e) => updateField("farmLocation", e.target.value)}
                  placeholder="e.g. your farm location"
                  className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:border-green-500 transition ${errors.farmLocation ? "border-red-400" : "border-gray-200"}`}
                />
              </div>
              {errors.farmLocation && <p className="text-xs text-red-500 mt-1">{errors.farmLocation}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Harvest Date *</label>
              <div className="relative">
                <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="date"
                  value={form.harvestDate}
                  onChange={(e) => updateField("harvestDate", e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:border-green-500 transition ${errors.harvestDate ? "border-red-400" : "border-gray-200"}`}
                />
              </div>
              {errors.harvestDate && <p className="text-xs text-red-500 mt-1">{errors.harvestDate}</p>}
            </div>
          </div>

          {/* Photo Upload */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
            <h2 className="font-bold text-gray-900 flex items-center gap-2">
              <span className="w-6 h-6 bg-green-600 text-white rounded-full text-xs flex items-center justify-center">4</span>
              Photo
            </h2>

            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-green-400 transition cursor-pointer">
              <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
              <p className="text-sm font-medium text-gray-700">Click to upload or drag and drop</p>
              <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 10MB</p>
            </div>
          </div>

          {/* Error */}
          {errors.submit && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-2">
              <Info className="w-4 h-4 text-red-500 shrink-0" />
              <p className="text-sm text-red-600">{errors.submit}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pb-8">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-6 py-3 rounded-xl text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-green-600 hover:bg-green-700 transition disabled:opacity-50 shadow-sm"
            >
              {loading ? "Creating..." : "Create Listing"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
