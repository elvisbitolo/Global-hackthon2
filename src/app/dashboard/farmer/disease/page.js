"use client";

import { useState, useRef, useCallback } from "react";
import BackButton from "@/components/BackButton";

const CROP_OPTIONS = [
  { value: "tomato", label: "Tomato" },
  { value: "maize", label: "Maize" },
  { value: "kale", label: "Kale / Collard Greens" },
  { value: "avocado", label: "Avocado" },
  { value: "beans", label: "Beans" },
];

const SYMPTOM_OPTIONS = [
  { value: "Yellow leaves", label: "Yellow leaves" },
  { value: "Brown spots", label: "Brown spots" },
  { value: "Wilting", label: "Wilting" },
  { value: "White fuzzy growth", label: "White fuzzy growth" },
  { value: "Holes in leaves", label: "Holes in leaves" },
  { value: "Leaf curl", label: "Leaf curl" },
  { value: "Stunted growth", label: "Stunted growth" },
  { value: "Fruit spots", label: "Fruit spots" },
];

const DEMO_RESULTS = {
  detected: true,
  diseases: [
    {
      name: "Late Blight",
      crop: "tomato",
      confidence: 87,
      severity: "high",
      treatment:
        "Remove and destroy infected plants immediately. Apply copper-based fungicide every 7-10 days. Avoid overhead irrigation.",
      prevention:
        "Plant resistant varieties. Ensure proper spacing for air circulation. Avoid working with wet plants. Rotate crops annually.",
      yieldImpact: 75,
      organicSolution:
        "Spray a solution of 1 tablespoon baking soda + 1 teaspoon vegetable oil in 1 gallon of water. Apply neem oil extract every 7 days.",
      chemicalSolution:
        "Apply chlorothalonil or mancozeb-based fungicides at first sign. For severe infections, use metalaxyl + mancozeb.",
      matchedSymptoms: ["yellow leaves", "brown spots", "white fuzzy growth"],
    },
  ],
  generalAdvice:
    "We identified 1 possible disease for your tomato. The most likely is Late Blight (87% confidence). Follow the treatment recommendations and consult your local agricultural extension officer.",
};

const SEVERITY_CONFIG = {
  high: { label: "High Severity", bg: "bg-red-100", text: "text-red-700", border: "border-red-200", fill: "bg-red-500" },
  medium: { label: "Medium Severity", bg: "bg-amber-100", text: "text-amber-700", border: "border-amber-200", fill: "bg-amber-500" },
  low: { label: "Low Severity", bg: "bg-green-100", text: "text-green-700", border: "border-green-200", fill: "bg-green-500" },
};

const SCANNING_MESSAGES = [
  "Analyzing image patterns...",
  "Checking disease database...",
  "Generating diagnosis...",
];

export default function DiseaseDetectionPage() {
  const [demoMode, setDemoMode] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [showManual, setShowManual] = useState(false);
  const [cropType, setCropType] = useState("");
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanMessage, setScanMessage] = useState("");
  const [results, setResults] = useState(null);
  const [scanHistory, setScanHistory] = useState([]);
  const [analyzing, setAnalyzing] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageSelect = useCallback((e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (ev) => setImagePreview(ev.target.result);
      reader.readAsDataURL(file);
    }
  }, []);

  const handleSymptomToggle = useCallback((value) => {
    setSelectedSymptoms((prev) =>
      prev.includes(value) ? prev.filter((s) => s !== value) : [...prev, value]
    );
  }, []);

  const runScan = useCallback(
    async (crop, symptoms, imageData = null) => {
      setIsScanning(true);
      setScanProgress(0);
      setResults(null);

      for (let i = 0; i < SCANNING_MESSAGES.length; i++) {
        setScanMessage(SCANNING_MESSAGES[i]);
        setScanProgress(((i + 1) / SCANNING_MESSAGES.length) * 100);
        await new Promise((r) => setTimeout(r, 800));
      }

      let result;

      if (demoMode) {
        await new Promise((r) => setTimeout(r, 500));
        result = DEMO_RESULTS;
      } else {
        try {
          const body = { cropType: crop, symptoms };
          if (imageData) {
            body.imageAnalysis = imageData;
          }

          const res = await fetch("/api/ai/disease", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
          });

          const data = await res.json();
          if (data.success) {
            result = data.result;
          } else {
            result = { detected: false, diseases: [], generalAdvice: data.error || "Analysis failed." };
          }
        } catch {
          result = {
            detected: false,
            diseases: [],
            generalAdvice: "Could not connect to the analysis service. Please try again.",
          };
        }
      }

      setResults(result);
      setScanProgress(100);
      setIsScanning(false);

      const historyEntry = {
        id: Date.now(),
        crop: crop,
        date: new Date().toLocaleDateString("en-KE", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }),
        result: result.detected ? result.diseases[0]?.name || "Detected" : "Healthy",
        severity: result.detected ? result.diseases[0]?.severity || "low" : "none",
      };
      setScanHistory((prev) => [historyEntry, ...prev].slice(0, 5));
    },
    [demoMode]
  );

  const handleAnalyzePhoto = useCallback(async () => {
    if (!selectedImage) return;
    setAnalyzing(true);
    try {
      const { analyzeCropImage } = await import("@/lib/ai/image-analyzer");
      const analysis = await analyzeCropImage(imagePreview);

      const fileName = selectedImage.name.toLowerCase();
      let crop = "tomato";
      if (fileName.includes("maize") || fileName.includes("corn")) crop = "maize";
      else if (fileName.includes("kale") || fileName.includes("sukuma")) crop = "kale";
      else if (fileName.includes("avocado")) crop = "avocado";
      else if (fileName.includes("bean")) crop = "beans";

      await runScan(crop, analysis.detectedIssues || [], analysis);
    } catch (err) {
      console.error("Image analysis failed:", err);
      await runScan("tomato", [], null);
    } finally {
      setAnalyzing(false);
    }
  }, [selectedImage, imagePreview, runScan]);

  const handleCheckSymptoms = useCallback(() => {
    if (!cropType) return;
    setAnalyzing(true);
    runScan(cropType, selectedSymptoms).finally(() => setAnalyzing(false));
  }, [cropType, selectedSymptoms, runScan]);

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      <BackButton href="/dashboard/farmer" />
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">Crop Health Scanner</h1>
            {demoMode && (
              <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                Demo
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Upload a photo or describe symptoms to detect crop diseases
          </p>
        </div>

        {/* Demo Mode Toggle */}
        <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-4 py-2.5">
          <span className="text-sm font-medium text-gray-700">Demo Mode</span>
          <button
            onClick={() => setDemoMode(!demoMode)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              demoMode ? "bg-amber-500" : "bg-gray-300"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                demoMode ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Upload Section */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 bg-green-50 rounded-lg">
            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h2 className="text-lg font-semibold text-gray-900">Upload Crop Photo</h2>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleImageSelect}
        />

        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center cursor-pointer hover:border-green-400 hover:bg-green-50/30 transition group"
        >
          {imagePreview ? (
            <div className="space-y-4">
              <img
                src={imagePreview}
                alt="Crop preview"
                className="w-32 h-32 object-cover rounded-xl mx-auto border-2 border-green-200"
              />
              <div>
                <p className="text-sm font-medium text-gray-700">{selectedImage?.name}</p>
                <p className="text-xs text-gray-400 mt-1">Click to change photo</p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="w-16 h-16 mx-auto bg-green-50 rounded-2xl flex items-center justify-center group-hover:bg-green-100 transition">
                <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-gray-700">Click to upload crop photo</p>
                <p className="text-sm text-gray-400 mt-1">JPG, PNG up to 10MB</p>
              </div>
            </div>
          )}
        </div>

        {selectedImage && (
          <button
            onClick={handleAnalyzePhoto}
            disabled={isScanning}
            className="mt-4 w-full flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isScanning ? (
              <>
                <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Analyzing...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Analyze Photo
              </>
            )}
          </button>
        )}

        {/* Manual Symptom Entry Toggle */}
        <div className="mt-6 border-t border-gray-100 pt-4">
          <button
            onClick={() => setShowManual(!showManual)}
            className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-green-600 transition"
          >
            <svg
              className={`w-4 h-4 transition-transform ${showManual ? "rotate-90" : ""}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            Or describe symptoms manually
          </button>

          {showManual && (
            <div className="mt-4 space-y-4 animate-fade-in">
              {/* Crop Type Dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Crop Type</label>
                <select
                  value={cropType}
                  onChange={(e) => setCropType(e.target.value)}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 focus:bg-white transition appearance-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                    backgroundPosition: "right 0.5rem center",
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "1.5em 1.5em",
                  }}
                >
                  <option value="">Select a crop...</option>
                  {CROP_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Symptom Checkboxes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Observed Symptoms</label>
                <div className="grid grid-cols-2 gap-2">
                  {SYMPTOM_OPTIONS.map((symptom) => (
                    <label
                      key={symptom.value}
                      className={`flex items-center gap-2 p-3 rounded-xl border cursor-pointer transition ${
                        selectedSymptoms.includes(symptom.value)
                          ? "border-green-500 bg-green-50 text-green-700"
                          : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded flex items-center justify-center border transition ${
                          selectedSymptoms.includes(symptom.value)
                            ? "bg-green-500 border-green-500"
                            : "border-gray-300"
                        }`}
                      >
                        {selectedSymptoms.includes(symptom.value) && (
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={selectedSymptoms.includes(symptom.value)}
                        onChange={() => handleSymptomToggle(symptom.value)}
                      />
                      <span className="text-sm">{symptom.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={handleCheckSymptoms}
                disabled={!cropType || isScanning}
                className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Check Symptoms
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Scanning Animation */}
      {isScanning && (
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 mx-auto bg-green-50 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-green-600 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <p className="text-sm font-medium text-gray-700">{scanMessage}</p>
            <div className="w-full max-w-xs mx-auto bg-gray-200 rounded-full h-2 overflow-hidden">
              <div
                className="h-full bg-green-500 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${scanProgress}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Results Section */}
      {results && !isScanning && (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          {results.detected ? (
            <div>
              {results.diseases.map((disease, idx) => {
                const sev = SEVERITY_CONFIG[disease.severity] || SEVERITY_CONFIG.medium;
                return (
                  <div key={idx} className={`${idx > 0 ? "border-t border-gray-100" : ""} p-6`}>
                    {/* Disease Header */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{disease.name}</h3>
                        <p className="text-sm text-gray-500 mt-0.5 capitalize">{disease.crop}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${sev.bg} ${sev.text}`}>
                          {sev.label}
                        </span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                          {disease.confidence}% match
                        </span>
                      </div>
                    </div>

                    {/* Matched Symptoms */}
                    {disease.matchedSymptoms?.length > 0 && (
                      <div className="mb-4">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Matched Symptoms</p>
                        <div className="flex flex-wrap gap-1.5">
                          {disease.matchedSymptoms.map((s, i) => (
                            <span key={i} className="bg-gray-100 text-gray-700 text-xs px-2.5 py-1 rounded-lg">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Yield Impact Gauge */}
                    <div className="mb-5">
                      <div className="flex items-center justify-between mb-1.5">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Estimated Yield Impact</p>
                        <span className={`text-sm font-bold ${disease.yieldImpact > 50 ? "text-red-600" : disease.yieldImpact > 25 ? "text-amber-600" : "text-green-600"}`}>
                          {disease.yieldImpact}% loss
                        </span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-1000 ${
                            disease.yieldImpact > 50 ? "bg-red-500" : disease.yieldImpact > 25 ? "bg-amber-500" : "bg-green-500"
                          }`}
                          style={{ width: `${disease.yieldImpact}%` }}
                        />
                      </div>
                    </div>

                    {/* Treatment Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      {/* Organic */}
                      <div className="bg-green-50 rounded-xl p-4 border border-green-100">
                        <div className="flex items-center gap-2 mb-2">
                          <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                          </svg>
                          <h4 className="text-sm font-semibold text-green-800">Organic Solution</h4>
                        </div>
                        <p className="text-sm text-green-700 leading-relaxed">{disease.organicSolution}</p>
                      </div>
                      {/* Chemical */}
                      <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                        <div className="flex items-center gap-2 mb-2">
                          <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                          </svg>
                          <h4 className="text-sm font-semibold text-blue-800">Chemical Solution</h4>
                        </div>
                        <p className="text-sm text-blue-700 leading-relaxed">{disease.chemicalSolution}</p>
                      </div>
                    </div>

                    {/* General Treatment + Prevention */}
                    <div className="space-y-3">
                      <div className="bg-gray-50 rounded-xl p-4">
                        <h4 className="text-sm font-semibold text-gray-700 mb-1">Treatment</h4>
                        <p className="text-sm text-gray-600 leading-relaxed">{disease.treatment}</p>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-4">
                        <h4 className="text-sm font-semibold text-gray-700 mb-1">Prevention</h4>
                        <p className="text-sm text-gray-600 leading-relaxed">{disease.prevention}</p>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Disclaimer */}
              <div className="bg-amber-50 border-t border-amber-200 px-6 py-4 flex items-start gap-3">
                <svg className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <p className="text-sm text-amber-700">
                  This is an AI assessment. Consult an agricultural officer for confirmation before applying treatments.
                </p>
              </div>
            </div>
          ) : (
            /* Healthy Crop */
            <div className="p-8 text-center">
              <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Your crop looks healthy!</h3>
              <p className="text-sm text-gray-500 max-w-md mx-auto mb-6">{results.generalAdvice}</p>
              <div className="bg-green-50 rounded-xl p-4 max-w-md mx-auto text-left border border-green-100">
                <h4 className="text-sm font-semibold text-green-800 mb-2">Maintenance Tips</h4>
                <ul className="space-y-1.5">
                  <li className="flex items-start gap-2 text-sm text-green-700">
                    <svg className="w-4 h-4 text-green-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Water consistently — 1-2 inches per week
                  </li>
                  <li className="flex items-start gap-2 text-sm text-green-700">
                    <svg className="w-4 h-4 text-green-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Inspect plants weekly for early signs of disease
                  </li>
                  <li className="flex items-start gap-2 text-sm text-green-700">
                    <svg className="w-4 h-4 text-green-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Practice crop rotation for long-term soil health
                  </li>
                  <li className="flex items-start gap-2 text-sm text-green-700">
                    <svg className="w-4 h-4 text-green-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Remove dead leaves and debris promptly
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Image Analysis Details */}
      {results?.imageAnalysis && (
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Image Analysis Details
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {results.imageAnalysis.healthScore != null && (
              <div className="bg-gray-50 rounded-xl p-3 text-center">
                <p className="text-2xl font-bold text-gray-900">{results.imageAnalysis.healthScore}</p>
                <p className="text-xs text-gray-500">Health Score</p>
              </div>
            )}
            {results.imageAnalysis.colorDistribution && Object.entries(results.imageAnalysis.colorDistribution).map(([color, pct]) => (
              pct > 2 && (
                <div key={color} className="bg-gray-50 rounded-xl p-3 text-center">
                  <p className="text-2xl font-bold text-gray-900">{pct}%</p>
                  <p className="text-xs text-gray-500 capitalize">{color}</p>
                </div>
              )
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-3">Real-time pixel analysis from your uploaded image</p>
        </div>
      )}

      {/* Scan History */}
      {scanHistory.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Scan History
          </h2>
          <div className="space-y-2">
            {scanHistory.map((entry) => {
              const sev = entry.severity !== "none" ? SEVERITY_CONFIG[entry.severity] : null;
              return (
                <div
                  key={entry.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 capitalize">{entry.crop}</p>
                      <p className="text-xs text-gray-400">{entry.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600 hidden sm:inline">{entry.result}</span>
                    {sev && (
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${sev.bg} ${sev.text}`}>
                        {entry.severity}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
