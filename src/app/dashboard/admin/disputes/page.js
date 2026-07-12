"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import BackButton from "@/components/BackButton";

const sampleDisputes = [
  {
    id: "DSP-015",
    orderId: "ORD-137",
    filedBy: "Fresh Foods Ltd",
    filedByRole: "buyer",
    against: "James Mwangi",
    againstRole: "farmer",
    category: "Quality",
    status: "open",
    dateFiled: "2026-07-10",
    summary: "Received overripe and damaged passion fruit. AI grading showed A-grade but delivered product does not match.",
    description: "Ordered 80kg of passion fruit, Grade A. Upon delivery, approximately 40% of the fruit was overripe or damaged. Photos attached show significant quality discrepancy between listing and received goods.",
    aiSuggestion: "Based on similar disputes, recommended resolution: 50% partial refund of $120. AI grading discrepancy detected — farmer listed A-grade but shipment quality is closer to B-grade.",
    timeline: [
      { action: "Dispute filed by buyer", time: "2026-07-10 14:30", color: "bg-blue-500" },
      { action: "AI grading comparison initiated", time: "2026-07-10 14:31", color: "bg-purple-500" },
      { action: "Farmer notified", time: "2026-07-10 14:35", color: "bg-amber-500" },
      { action: "Awaiting farmer response", time: "2026-07-10 15:00", color: "bg-gray-400" },
    ],
    evidence: [
      "AI Grade Report: A (Pre-shipment)",
      "Buyer Photos: B/C quality received",
      "Shipping weight: 80kg confirmed",
      "Delivery temperature log: Within range",
    ],
  },
  {
    id: "DSP-014",
    orderId: "ORD-132",
    filedBy: "GreenMart",
    filedByRole: "buyer",
    against: "Peter Ochieng",
    againstRole: "farmer",
    category: "Quantity",
    status: "in_review",
    dateFiled: "2026-07-08",
    summary: "Received 120kg instead of ordered 150kg of mangoes. Shortfall of 30kg.",
    description: "Order was for 150kg of mangoes but only 120kg was delivered. Need to verify if this is a weighing discrepancy or actual shortage.",
    aiSuggestion: "Recommended resolution: Partial refund proportional to shortfall (20% = $90). Cross-reference with farmer's dispatch weight log.",
    timeline: [
      { action: "Dispute filed by buyer", time: "2026-07-08 10:00", color: "bg-blue-500" },
      { action: "Admin review started", time: "2026-07-08 10:30", color: "bg-green-500" },
      { action: "Farmer's dispatch log requested", time: "2026-07-08 11:00", color: "bg-purple-500" },
      { action: "Farmer provided weighing receipt", time: "2026-07-09 09:00", color: "bg-amber-500" },
      { action: "Comparing receipts and delivery logs", time: "2026-07-09 10:30", color: "bg-green-500" },
    ],
    evidence: [
      "Buyer receiving dock weight: 120kg",
      "Farmer dispatch receipt: 150kg",
      "Carrier manifest: 150kg",
      "AI weight verification: Inconclusive",
    ],
  },
  {
    id: "DSP-013",
    orderId: "ORD-128",
    filedBy: "City Harvest Co",
    filedByRole: "buyer",
    against: "Grace Wanjiku",
    againstRole: "farmer",
    category: "Delivery",
    status: "resolved",
    dateFiled: "2026-07-05",
    summary: "Delivery was 3 hours late, causing cold chain break for perishable tomatoes.",
    description: "Tomatoes were delivered 3 hours past the agreed window, compromising the cold chain. Some produce showed heat damage.",
    aiSuggestion: "Resolved with 15% partial refund ($56.25) plus farmer warning for future delivery compliance.",
    timeline: [
      { action: "Dispute filed by buyer", time: "2026-07-05 16:00", color: "bg-blue-500" },
      { action: "Admin investigation", time: "2026-07-05 16:30", color: "bg-green-500" },
      { action: "Delivery GPS logs reviewed", time: "2026-07-05 17:00", color: "bg-purple-500" },
      { action: "Resolution: 15% refund + warning", time: "2026-07-06 09:00", color: "bg-green-600" },
      { action: "Dispute resolved", time: "2026-07-06 09:15", color: "bg-green-600" },
    ],
    evidence: [
      "GPS tracking: Driver delay at checkpoint",
      "Temperature log: 15°C spike during delay",
      "Photos: Minor heat damage on 20% of produce",
      "Delivery receipt: 3 hrs late confirmed",
    ],
  },
  {
    id: "DSP-012",
    orderId: "ORD-125",
    filedBy: "Mary Akinyi",
    filedByRole: "farmer",
    against: "Hotel Supplies KE",
    againstRole: "buyer",
    category: "Other",
    status: "resolved",
    dateFiled: "2026-07-02",
    summary: "Buyer disputed payment terms after order completion. Farmer not paid for delivered goods.",
    description: "Farmer delivered 100kg of kale as ordered, but buyer attempted to renegotiate payment terms post-delivery, claiming quality concerns that were not raised during inspection.",
    aiSuggestion: "Resolved in favor of farmer. Full payment released. Buyer issued warning for payment dispute attempt.",
    timeline: [
      { action: "Dispute filed by farmer", time: "2026-07-02 11:00", color: "bg-amber-500" },
      { action: "Admin review", time: "2026-07-02 11:30", color: "bg-green-500" },
      { action: "Delivery inspection report reviewed", time: "2026-07-02 14:00", color: "bg-purple-500" },
      { action: "Resolution: Full payment + buyer warning", time: "2026-07-03 09:00", color: "bg-green-600" },
      { action: "Dispute resolved", time: "2026-07-03 09:30", color: "bg-green-600" },
    ],
    evidence: [
      "Delivery inspection: A-grade confirmed",
      "Photos: Quality produce delivered",
      "Payment terms: Pre-agreed in contract",
      "No quality complaints during delivery inspection",
    ],
  },
];

const disputeStatusConfig = {
  open: { label: "Open", color: "bg-red-100 text-red-700", dot: "bg-red-500" },
  in_review: { label: "In Review", color: "bg-amber-100 text-amber-700", dot: "bg-amber-500" },
  resolved: { label: "Resolved", color: "bg-green-100 text-green-700", dot: "bg-green-500" },
};

const categoryConfig = {
  Quality: { color: "bg-purple-100 text-purple-700" },
  Quantity: { color: "bg-blue-100 text-blue-700" },
  Delivery: { color: "bg-amber-100 text-amber-700" },
  Other: { color: "bg-gray-100 text-gray-700" },
};

const disputeStats = {
  open: sampleDisputes.filter((d) => d.status === "open").length,
  in_review: sampleDisputes.filter((d) => d.status === "in_review").length,
  resolved: sampleDisputes.filter((d) => d.status === "resolved").length,
};

export default function AdminDisputesPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [disputes] = useState(sampleDisputes);
  const [expandedDispute, setExpandedDispute] = useState(null);
  const [resolutionType, setResolutionType] = useState("");
  const [resolutionNotes, setResolutionNotes] = useState("");
  const supabase = createClient();

  useEffect(() => {
    async function load() {
      try {
        await supabase.from("disputes").select("id").limit(1);
        setLoading(false);
      } catch {
        setLoading(false);
      }
    }
    load();
  }, [supabase]);

  const toggleExpand = (disputeId) => {
    setExpandedDispute(expandedDispute === disputeId ? null : disputeId);
    setResolutionType("");
    setResolutionNotes("");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Loading disputes...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <p className="text-red-600 font-medium">Failed to load disputes</p>
          <p className="text-gray-500 text-sm mt-1">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <BackButton href="/dashboard/admin" />
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dispute Management</h1>
        <p className="text-gray-500 text-sm mt-1">Review and resolve buyer-farmer disputes</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Open", value: disputeStats.open, color: "bg-red-50 text-red-700", border: "border-red-200" },
          { label: "In Review", value: disputeStats.in_review, color: "bg-amber-50 text-amber-700", border: "border-amber-200" },
          { label: "Resolved", value: disputeStats.resolved, color: "bg-green-50 text-green-700", border: "border-green-200" },
        ].map((stat) => (
          <div key={stat.label} className={`${stat.color} border ${stat.border} rounded-xl p-4 text-center`}>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-xs mt-1 opacity-75">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Disputes List */}
      <div className="space-y-4">
        {disputes.map((dispute) => (
          <div key={dispute.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            {/* Dispute Header */}
            <button
              onClick={() => toggleExpand(dispute.id)}
              className="w-full text-left p-4 sm:p-5 hover:bg-gray-50 transition"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${disputeStatusConfig[dispute.status].dot}`} />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-gray-900">{dispute.id}</span>
                      <span className="text-gray-400 text-sm">·</span>
                      <span className="text-sm text-gray-500">{dispute.orderId}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1 line-clamp-1">{dispute.summary}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0 ml-8 sm:ml-0">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${categoryConfig[dispute.category]?.color}`}>
                    {dispute.category}
                  </span>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${disputeStatusConfig[dispute.status].color}`}>
                    {disputeStatusConfig[dispute.status].label}
                  </span>
                  <span className="text-xs text-gray-400 hidden sm:block">{dispute.dateFiled}</span>
                  <svg className={`w-5 h-5 text-gray-400 transition-transform ${expandedDispute === dispute.id ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </button>

            {/* Expanded Content */}
            {expandedDispute === dispute.id && (
              <div className="border-t border-gray-200 p-4 sm:p-6 space-y-6 bg-gray-50">
                {/* Dispute Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-4 space-y-2">
                    <h4 className="text-sm font-medium text-gray-900">Filed By</h4>
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                        dispute.filedByRole === "buyer" ? "bg-blue-600" : "bg-amber-500"
                      }`}>
                        {dispute.filedBy.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{dispute.filedBy}</p>
                        <p className="text-xs text-gray-500 capitalize">{dispute.filedByRole}</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-4 space-y-2">
                    <h4 className="text-sm font-medium text-gray-900">Against</h4>
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                        dispute.againstRole === "buyer" ? "bg-blue-600" : "bg-amber-500"
                      }`}>
                        {dispute.against.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{dispute.against}</p>
                        <p className="text-xs text-gray-500 capitalize">{dispute.againstRole}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Full Description */}
                <div className="bg-white rounded-xl p-4 space-y-2">
                  <h4 className="text-sm font-medium text-gray-900">Description</h4>
                  <p className="text-sm text-gray-600">{dispute.description}</p>
                </div>

                {/* Evidence Section */}
                <div className="bg-white rounded-xl p-4 space-y-3">
                  <h4 className="text-sm font-medium text-gray-900">Evidence</h4>
                  <div className="space-y-2">
                    {dispute.evidence.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-gray-600">{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-gray-100 pt-3 mt-3">
                    <p className="text-xs text-gray-400">Photo evidence: {dispute.filedBy} uploaded 3 photos · Farmer uploaded 2 photos</p>
                  </div>
                </div>

                {/* Timeline */}
                <div className="bg-white rounded-xl p-4 space-y-3">
                  <h4 className="text-sm font-medium text-gray-900">Timeline</h4>
                  <div className="space-y-3">
                    {dispute.timeline.map((event, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="flex flex-col items-center">
                          <div className={`w-3 h-3 rounded-full flex-shrink-0 mt-1 ${event.color}`} />
                          {i < dispute.timeline.length - 1 && <div className="w-0.5 h-6 bg-gray-200 mt-1" />}
                        </div>
                        <div className="text-sm min-w-0">
                          <p className="text-gray-700">{event.action}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{event.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Suggestion */}
                <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    <h4 className="text-sm font-medium text-purple-900">AI Recommendation</h4>
                  </div>
                  <p className="text-sm text-purple-800">{dispute.aiSuggestion}</p>
                </div>

                {/* Resolution Form */}
                {dispute.status !== "resolved" && (
                  <div className="bg-white rounded-xl p-4 space-y-4">
                    <h4 className="text-sm font-medium text-gray-900">Resolution</h4>
                    <div>
                      <label className="text-xs font-medium text-gray-600 block mb-1.5">Resolution Type</label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {["refund", "partial_refund", "replacement", "warning"].map((type) => (
                          <button
                            key={type}
                            onClick={() => setResolutionType(type)}
                            className={`px-3 py-2 rounded-lg text-xs font-medium border transition ${
                              resolutionType === type
                                ? "border-green-600 bg-green-50 text-green-700"
                                : "border-gray-200 text-gray-600 hover:bg-gray-50"
                            }`}
                          >
                            {type === "partial_refund" ? "Partial Refund" : type.charAt(0).toUpperCase() + type.slice(1)}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-600 block mb-1.5">Resolution Notes</label>
                      <textarea
                        value={resolutionNotes}
                        onChange={(e) => setResolutionNotes(e.target.value)}
                        placeholder="Provide details about the resolution..."
                        rows={3}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 transition resize-none"
                      />
                    </div>
                    <div className="flex gap-2">
                      <button className="px-5 py-2.5 bg-green-600 text-white rounded-xl font-medium text-sm hover:bg-green-700 transition">
                        Resolve Dispute
                      </button>
                      <button className="px-5 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl font-medium text-sm hover:bg-gray-50 transition">
                        Escalate
                      </button>
                    </div>
                  </div>
                )}

                {dispute.status === "resolved" && (
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
                    <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-sm text-green-800 font-medium">This dispute has been resolved</p>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
