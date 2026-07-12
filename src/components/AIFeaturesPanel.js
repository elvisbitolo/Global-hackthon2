"use client";

import Link from "next/link";

const aiFeatures = {
  farmer: [
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
        </svg>
      ),
      label: "Disease Scanner",
      desc: "AI detects crop diseases from photos",
      href: "/dashboard/farmer/disease",
      color: "bg-red-50 text-red-600 border-red-100",
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      label: "Crop Planner",
      desc: "AI recommends what to plant & when",
      href: "/dashboard/farmer/planner",
      color: "bg-blue-50 text-blue-600 border-blue-100",
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      label: "Price Alerts",
      desc: "AI monitors prices & alerts you",
      href: "/dashboard/farmer/alerts",
      color: "bg-amber-50 text-amber-600 border-amber-100",
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      label: "Market Intelligence",
      desc: "AI-driven prices, forecasts & trends",
      href: "/dashboard/shared/sentiment",
      color: "bg-purple-50 text-purple-600 border-purple-100",
    },
  ],
  buyer: [
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
      label: "AI Farmer Match",
      desc: "AI finds the best farmers for your needs",
      href: "/dashboard/buyer/search",
      color: "bg-green-50 text-green-600 border-green-100",
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
        </svg>
      ),
      label: "Price Forecast",
      desc: "AI predicts future crop prices",
      href: "/dashboard/buyer/forecast",
      color: "bg-blue-50 text-blue-600 border-blue-100",
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      label: "Smart Bundles",
      desc: "AI bundles crops for better deals",
      href: "/dashboard/buyer/bundling",
      color: "bg-purple-50 text-purple-600 border-purple-100",
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      label: "Price Alerts",
      desc: "AI alerts you to price drops & deals",
      href: "/dashboard/buyer/alerts",
      color: "bg-amber-50 text-amber-600 border-amber-100",
    },
  ],
};

export default function AIFeaturesPanel({ role = "farmer" }) {
  const features = aiFeatures[role] || aiFeatures.farmer;

  return (
    <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 border border-green-200 rounded-2xl p-5 lg:p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          </svg>
        </div>
        <div>
          <h3 className="font-bold text-gray-900">AI-Powered Tools</h3>
          <p className="text-xs text-gray-500">Built-in intelligence for every decision</p>
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {features.map((feature) => (
          <Link
            key={feature.label}
            href={feature.href}
            className={`group flex flex-col items-center gap-2 border rounded-xl p-4 hover:shadow-md transition-all ${feature.color}`}
          >
            <div className="transition-transform group-hover:scale-110">
              {feature.icon}
            </div>
            <div className="text-center">
              <p className="text-xs font-semibold">{feature.label}</p>
              <p className="text-[10px] opacity-75 mt-0.5 leading-tight hidden sm:block">{feature.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
