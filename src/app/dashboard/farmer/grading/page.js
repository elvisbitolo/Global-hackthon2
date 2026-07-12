"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Camera, Upload, Sparkles, RotateCcw, ArrowRight, Check } from "lucide-react";
import BackButton from "@/components/BackButton";

const gradeColors = {
  A: { bg: "bg-green-500", text: "text-white", label: "Excellent" },
  "B+": { bg: "bg-blue-500", text: "text-white", label: "Very Good" },
  B: { bg: "bg-amber-500", text: "text-white", label: "Good" },
  "C+": { bg: "bg-orange-500", text: "text-white", label: "Fair" },
  C: { bg: "bg-red-500", text: "text-white", label: "Below Average" },
};

const sampleResult = {
  grade: "A",
  overallScore: 84,
  breakdown: [
    { label: "Freshness", score: 85 },
    { label: "Color", score: 78 },
    { label: "Size", score: 82 },
    { label: "Uniformity", score: 90 },
    { label: "Defect-Free", score: 95 },
  ],
  description: "Your tomatoes show excellent overall quality with high freshness and uniformity scores. The produce is free from visible defects and has good color development.",
  recommendations: [
    "Harvest within 2-3 days for peak freshness",
    "Store at 12-15°C to maintain quality during transport",
    "Grade A produce commands premium pricing — consider listing at $0.65-0.75/kg",
    "Bundle with other Grade A produce for bulk buyer discounts",
  ],
};

function ProgressField({ label, score, delay }) {
  const color = score >= 85 ? "bg-green-500" : score >= 70 ? "bg-amber-500" : "bg-red-500";
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setWidth(score), delay || 0);
    return () => clearTimeout(timer);
  }, [score, delay]);

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className="text-sm font-bold text-gray-900">{score}%</span>
      </div>
      <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-out ${color}`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

export default function CropGrading() {
  const router = useRouter();
  const [phase, setPhase] = useState("upload"); // upload | analyzing | result
  const [analyzingProgress, setAnalyzingProgress] = useState(0);

  function simulateUpload() {
    setPhase("analyzing");
    setAnalyzingProgress(0);

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15 + 5;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => setPhase("result"), 400);
      }
      setAnalyzingProgress(Math.min(progress, 100));
    }, 300);
  }

  function reset() {
    setPhase("upload");
    setAnalyzingProgress(0);
  }

  const gc = gradeColors[sampleResult.grade];

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <BackButton href="/dashboard/farmer" />
      {/* Hero */}
      <div className="bg-gradient-to-br from-purple-600 to-green-600 rounded-2xl p-6 lg:p-8 text-white">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-white/20 rounded-xl">
            <Sparkles className="w-6 h-6" />
          </div>
          <h1 className="text-2xl lg:text-3xl font-bold">AI Crop Grading</h1>
        </div>
        <p className="text-white/80 text-sm lg:text-base max-w-lg">
          Upload a photo of your produce and get instant AI-powered quality assessment. 
          Accurate grading helps you price fairly and attract more buyers.
        </p>
      </div>

      {/* Upload Phase */}
      {phase === "upload" && (
        <div className="bg-white rounded-xl border border-gray-200 p-8">
          <div
            onClick={simulateUpload}
            className="border-2 border-dashed border-gray-300 rounded-2xl p-12 text-center cursor-pointer hover:border-purple-400 hover:bg-purple-50/50 transition group"
          >
            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-200 transition">
              <Camera className="w-10 h-10 text-purple-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">
              Click to upload or drag and drop
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Take a clear photo of your produce for best results
            </p>
            <div className="inline-flex items-center gap-2 bg-purple-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-purple-700 transition">
              <Upload className="w-4 h-4" />
              Select Photo
            </div>
            <p className="text-xs text-gray-400 mt-3">Supports PNG, JPG, WEBP — Max 10MB</p>
          </div>
        </div>
      )}

      {/* Analyzing Phase */}
      {phase === "analyzing" && (
        <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
          <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Sparkles className="w-10 h-10 text-purple-600 animate-spin" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">Analyzing Your Produce</h3>
          <p className="text-sm text-gray-500 mb-6">
            Our AI is examining freshness, color, size, and quality indicators...
          </p>

          <div className="max-w-md mx-auto">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-gray-500">Processing...</span>
              <span className="text-xs font-bold text-purple-600">
                {Math.round(analyzingProgress)}%
              </span>
            </div>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-green-500 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${analyzingProgress}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Result Phase */}
      {phase === "result" && (
        <div className="space-y-6">
          {/* Grade Badge */}
          <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
            <p className="text-sm font-medium text-gray-500 mb-3">Quality Grade</p>
            <div className={`w-28 h-28 ${gc.bg} rounded-3xl flex flex-col items-center justify-center mx-auto shadow-lg`}>
              <span className={`text-4xl font-black ${gc.text}`}>{sampleResult.grade}</span>
              <span className={`text-xs font-medium ${gc.text} opacity-80`}>{gc.label}</span>
            </div>
            <div className="mt-4 flex items-center justify-center gap-2">
              <span className="text-3xl font-black text-gray-900">{sampleResult.overallScore}</span>
              <span className="text-sm text-gray-500">/100</span>
            </div>
            <p className="text-sm text-gray-500">Overall Quality Score</p>
          </div>

          {/* Score Breakdown */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Score Breakdown</h3>
            <div className="space-y-4">
              {sampleResult.breakdown.map((item, i) => (
                <ProgressField
                  key={item.label}
                  label={item.label}
                  score={item.score}
                  delay={i * 200}
                />
              ))}
            </div>
          </div>

          {/* Description & Recommendations */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-3">AI Assessment</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-5">{sampleResult.description}</p>

            <h4 className="text-sm font-bold text-gray-900 mb-3">Recommendations</h4>
            <ul className="space-y-2.5">
              {sampleResult.recommendations.map((rec, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <div className="mt-0.5 w-5 h-5 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-green-600" />
                  </div>
                  <span className="text-sm text-gray-700">{rec}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pb-8">
            <button
              onClick={() => router.push(`/dashboard/farmer/listing-new?grade=${sampleResult.grade}`)}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-green-600 text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-green-700 transition shadow-sm"
            >
              Use This Grade for Listing
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={reset}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-gray-100 text-gray-700 px-6 py-3 rounded-xl text-sm font-semibold hover:bg-gray-200 transition"
            >
              <RotateCcw className="w-4 h-4" />
              Grade Another
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
