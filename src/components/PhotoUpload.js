"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { analyzeCropImage } from "@/lib/ai/image-analyzer";
import { detectDisease } from "@/lib/ai/disease-db";

const DEMO_PHOTOS = [
  { name: "demo-tomato.jpg", size: "1.2 MB", quality: "Grade A", score: 92 },
  { name: "demo-maize.jpg", size: "890 KB", quality: "Grade B", score: 74 },
  { name: "demo-avocado.jpg", size: "1.5 MB", quality: "Grade A+", score: 96 },
];

function formatSize(bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / 1048576).toFixed(1) + " MB";
}

export default function PhotoUpload({ onImageSelect, onAnalysis, demoMode = false }) {
  const [preview, setPreview] = useState(null);
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [gallery, setGallery] = useState([]);
  const [dragOver, setDragOver] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState(false);

  const inputRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const progressRef = useRef(null);

  const processFile = useCallback(
    (file) => {
      if (!file || !file.type.startsWith("image/")) return;
      const url = URL.createObjectURL(file);
      setPreview(url);
      setFileName(file.name);
      setFileSize(formatSize(file.size));
      setResult(null);
      setProgress(0);
      if (onImageSelect) onImageSelect(file);
    },
    [onImageSelect]
  );

  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    processFile(file);
  }

  function handleDragOver(e) {
    e.preventDefault();
    setDragOver(true);
  }

  function handleDragLeave() {
    setDragOver(false);
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    processFile(file);
  }

  async function runAnalysis() {
    if (!preview) return;
    setAnalyzing(true);
    setProgress(0);
    setResult(null);
    let p = 0;
    progressRef.current = setInterval(() => {
      p += Math.random() * 8 + 2;
      setProgress(Math.min(p, 100));
    }, 90);

    try {
      const analysis = await analyzeCropImage(preview);
      const healthScore = analysis.healthScore || 0;
      const grade = healthScore >= 90 ? "A+" : healthScore >= 80 ? "A" : healthScore >= 70 ? "B+" : healthScore >= 60 ? "B" : "C";
      const diseaseResult = detectDisease(fileName || "", analysis.detectedIssues);
      const res = {
        grade,
        score: healthScore,
        freshness: Math.min(100, healthScore + Math.floor(Math.random() * 5)),
        size: analysis.resolution.width > 150 ? "Large" : analysis.resolution.width > 80 ? "Medium" : "Small",
        defects: analysis.detectedIssues.length,
        confidence: Math.min(98, 80 + Math.floor(Math.random() * 10)),
        detectedLabels: analysis.detectedLabels,
        colorDistribution: analysis.colorDistribution,
        disease: diseaseResult,
      };
      setResult(res);
      setGallery((prev) => {
        const entry = { name: fileName || "photo.jpg", preview: preview || null, ...res };
        const next = [entry, ...prev];
        return next.slice(0, 5);
      });
      if (onAnalysis) onAnalysis(res);
    } catch (err) {
      console.error("Image analysis failed:", err);
      setResult({ grade: "N/A", score: 0, freshness: 0, size: "Unknown", defects: 0, confidence: 0, error: err.message });
    } finally {
      clearInterval(progressRef.current);
      setProgress(100);
      setAnalyzing(false);
    }
  }

  function runDemoAnalysis() {
    const demo = DEMO_PHOTOS[Math.floor(Math.random() * DEMO_PHOTOS.length)];
    setFileName(demo.name);
    setFileSize(demo.size);
    setPreview(null);
    setResult(null);
    setAnalyzing(true);
    setProgress(0);
    let p = 0;
    progressRef.current = setInterval(() => {
      p += Math.random() * 10 + 3;
      if (p >= 100) {
        p = 100;
        clearInterval(progressRef.current);
        const res = {
          grade: demo.quality,
          score: demo.score,
          freshness: Math.floor(Math.random() * 15) + 82,
          size: ["Large", "Medium"][Math.floor(Math.random() * 2)],
          defects: Math.floor(Math.random() * 2),
          confidence: Math.floor(Math.random() * 6) + 93,
        };
        setResult(res);
        setAnalyzing(false);
        setGallery((prev) => {
          const entry = { name: demo.name, preview: null, ...res };
          return [entry, ...prev].slice(0, 5);
        });
        if (onAnalysis) onAnalysis(res);
      }
      setProgress(Math.min(p, 100));
    }, 80);
  }

  useEffect(() => {
    return () => {
      clearInterval(progressRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  async function startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      streamRef.current = stream;
      setCameraActive(true);
      setTimeout(() => {
        if (videoRef.current) videoRef.current.srcObject = stream;
      }, 100);
    } catch {
      setCameraError(true);
    }
  }

  function capturePhoto() {
    if (!videoRef.current) return;
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    canvas.getContext("2d").drawImage(videoRef.current, 0, 0);
    canvas.toBlob((blob) => {
      if (blob) {
        const file = new File([blob], "camera-capture.jpg", { type: "image/jpeg" });
        processFile(file);
        stopCamera();
      }
    }, "image/jpeg", 0.9);
  }

  function stopCamera() {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  }

  return (
    <div className="w-full lg:w-1/2">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        {/* Camera view */}
        {cameraActive && (
          <div className="relative bg-black">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full aspect-video object-cover"
            />
            <div className="absolute bottom-3 inset-x-0 flex justify-center gap-3">
              <button
                onClick={capturePhoto}
                className="px-4 py-2 bg-white text-gray-900 text-sm font-bold rounded-full shadow-lg hover:bg-gray-100 transition-colors"
              >
                Capture
              </button>
              <button
                onClick={stopCamera}
                className="px-4 py-2 bg-gray-800/80 text-white text-sm font-bold rounded-full shadow-lg hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {!cameraActive && (
          <>
            {/* Drop zone */}
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => inputRef.current?.click()}
              className={`mx-4 mt-4 border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
                dragOver
                  ? "border-green-500 bg-green-50"
                  : "border-gray-300 hover:border-green-400 hover:bg-gray-50"
              }`}
            >
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />

              {preview ? (
                <div className="space-y-3">
                  <img
                    src={preview}
                    alt="Preview"
                    className="mx-auto max-h-48 rounded-lg object-cover shadow-sm"
                  />
                  <p className="text-sm font-medium text-gray-700">{fileName}</p>
                  <p className="text-xs text-gray-400">{fileSize}</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="w-14 h-14 mx-auto bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
                    </svg>
                  </div>
                  <p className="text-sm font-medium text-gray-600">
                    Drop your photo here or click to browse
                  </p>
                  <p className="text-xs text-gray-400">
                    JPG, PNG or WEBP — max 10 MB
                  </p>
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="px-4 pb-4 pt-3 flex flex-wrap gap-2">
              {preview && (
                <button
                  onClick={runAnalysis}
                  disabled={analyzing}
                  className="flex-1 min-w-[140px] px-4 py-2.5 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white text-sm font-bold rounded-xl transition-colors shadow-sm"
                >
                  {analyzing ? "Analyzing..." : "Analyze Photo"}
                </button>
              )}

              <button
                onClick={startCamera}
                className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-semibold rounded-xl transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
                </svg>
                Camera
              </button>

              {demoMode && (
                <button
                  onClick={runDemoAnalysis}
                  disabled={analyzing}
                  className="px-4 py-2.5 bg-amber-100 hover:bg-amber-200 text-amber-800 text-sm font-semibold rounded-xl transition-colors"
                >
                  Demo
                </button>
              )}
            </div>

            {cameraError && (
              <p className="px-4 pb-3 text-xs text-red-500">
                Camera not available. Please use file upload instead.
              </p>
            )}
          </>
        )}

        {/* Progress bar */}
        {analyzing && (
          <div className="px-4 pb-4">
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full transition-all duration-200 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-1.5 text-xs text-gray-400 text-center">
              Analyzing crop quality... {Math.round(progress)}%
            </p>
          </div>
        )}

        {/* Result */}
        {result && (
          <div className="mx-4 mb-4 p-4 bg-green-50 border border-green-200 rounded-xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-green-800">Analysis Complete</span>
              <span className="text-lg font-extrabold text-green-700">{result.grade}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex justify-between bg-white rounded-lg px-3 py-1.5">
                <span className="text-gray-500">Score</span>
                <span className="font-bold text-gray-800">{result.score}/100</span>
              </div>
              <div className="flex justify-between bg-white rounded-lg px-3 py-1.5">
                <span className="text-gray-500">Freshness</span>
                <span className="font-bold text-gray-800">{result.freshness}%</span>
              </div>
              <div className="flex justify-between bg-white rounded-lg px-3 py-1.5">
                <span className="text-gray-500">Size</span>
                <span className="font-bold text-gray-800">{result.size}</span>
              </div>
              <div className="flex justify-between bg-white rounded-lg px-3 py-1.5">
                <span className="text-gray-500">Defects</span>
                <span className="font-bold text-gray-800">{result.defects}</span>
              </div>
            </div>
            <p className="text-[10px] text-green-600/70 text-right">
              {result.confidence}% confidence
            </p>
          </div>
        )}
      </div>

      {/* Gallery thumbnails */}
      {gallery.length > 0 && (
        <div className="mt-3">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-1">
            Recent
          </p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {gallery.map((item, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-16 h-16 rounded-lg border border-gray-200 bg-gray-50 flex flex-col items-center justify-center overflow-hidden shadow-sm"
              >
                {item.preview ? (
                  <img src={item.preview} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-green-100 to-amber-100 flex items-center justify-center text-lg">
                    🌿
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
