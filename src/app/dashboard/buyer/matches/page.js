"use client";

import { useState, useEffect, useContext } from "react";
import { createClient } from "@/lib/supabase/client";
import { UserContext } from "@/app/dashboard/layout";
import {
  Zap,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Star,
  TrendingUp,
  TrendingDown,
  Minus,
  Info,
  Shield,
  Target,
  BarChart3,
  MapPin,
  Clock,
  Eye,
} from "lucide-react";
import BackButton from "@/components/BackButton";

const activeMatches = [
  {
    id: 1,
    requirement: {
      crop: "Tomatoes",
      quantity: "500 kg",
      quality: "Grade A",
      budget: "$0.70/kg",
      location: "Metro Area",
    },
    farmer: {
      name: "Farmer #4821",
      location: "Farming Hub",
      crop: "Tomatoes",
      availableQty: "1,200 kg",
      qualityGrade: "Grade A",
      price: "$0.65/kg",
      reliability: 94,
    },
    confidence: 96,
    createdDate: "Jul 11, 2026",
  },
  {
    id: 2,
    requirement: {
      crop: "Collard Greens",
      quantity: "300 kg",
      quality: "Grade B",
      budget: "$0.65/kg",
      location: "Metro Area",
    },
    farmer: {
      name: "Farmer #3192",
      location: "Highland Region",
      crop: "Collard Greens",
      availableQty: "800 kg",
      qualityGrade: "Grade A",
      price: "$0.55/kg",
      reliability: 91,
    },
    confidence: 88,
    createdDate: "Jul 10, 2026",
  },
  {
    id: 3,
    requirement: {
      crop: "Avocados",
      quantity: "200 kg",
      quality: "Grade A",
      budget: "$1.60/kg",
      location: "Coastal City",
    },
    farmer: {
      name: "Farmer #2241",
      location: "Northern Region",
      crop: "Avocados",
      availableQty: "500 kg",
      qualityGrade: "Grade A",
      price: "$1.45/kg",
      reliability: 97,
    },
    confidence: 82,
    createdDate: "Jul 9, 2026",
  },
];

const pastMatches = [
  {
    id: 101,
    requirement: { crop: "Onions", quantity: "400 kg" },
    farmer: { name: "Farmer #5567" },
    confidence: 91,
    outcome: "Accepted & Completed",
    outcomeColor: "text-green-600",
    date: "Jul 5, 2026",
  },
  {
    id: 102,
    requirement: { crop: "Cabbage", quantity: "250 kg" },
    farmer: { name: "Farmer #6083" },
    confidence: 85,
    outcome: "Accepted & Completed",
    outcomeColor: "text-green-600",
    date: "Jul 2, 2026",
  },
  {
    id: 103,
    requirement: { crop: "Beans", quantity: "150 kg" },
    farmer: { name: "Farmer #7712" },
    confidence: 74,
    outcome: "Declined",
    outcomeColor: "text-red-600",
    date: "Jun 28, 2026",
  },
  {
    id: 104,
    requirement: { crop: "Potatoes", quantity: "600 kg" },
    farmer: { name: "Farmer #3891" },
    confidence: 88,
    outcome: "Accepted & Completed",
    outcomeColor: "text-green-600",
    date: "Jun 25, 2026",
  },
];

export default function BuyerMatchesPage() {
  const { user } = useContext(UserContext);
  const [loading, setLoading] = useState(true);
  const [acceptedMatch, setAcceptedMatch] = useState(null);
  const [adjustmentMatch, setAdjustmentMatch] = useState(null);
  const [showInfo, setShowInfo] = useState(false);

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

  const handleAccept = (matchId) => {
    setAcceptedMatch(matchId);
    setTimeout(() => setAcceptedMatch(null), 3000);
  };

  const handleAdjust = (matchId) => {
    setAdjustmentMatch(matchId);
    setTimeout(() => setAdjustmentMatch(null), 3000);
  };

  const getConfidenceColor = (score) => {
    if (score >= 90) return { text: "text-green-600", bg: "bg-green-600", ring: "ring-green-100" };
    if (score >= 80) return { text: "text-blue-600", bg: "bg-blue-600", ring: "ring-blue-100" };
    return { text: "text-amber-600", bg: "bg-amber-500", ring: "ring-amber-100" };
  };

  const getQualityComparison = (required, actual) => {
    const grades = { "Grade A": 3, "Grade B": 2, "Grade C": 1 };
    const reqGrade = grades[required] || 0;
    const actGrade = grades[actual] || 0;
    if (actGrade >= reqGrade) return { text: "Meets/exceeds", color: "text-green-600", icon: CheckCircle2 };
    return { text: "Below requirement", color: "text-amber-600", icon: AlertTriangle };
  };

  const getPriceComparison = (budget, price) => {
    const budgetNum = parseInt(budget.replace(/\D/g, ""));
    const priceNum = parseInt(price.replace(/\D/g, ""));
    const diff = budgetNum - priceNum;
    const pct = Math.round((diff / budgetNum) * 100);
    if (diff >= 0) {
      return { text: `$${(Math.abs(diff) / 100).toFixed(2)}/kg under budget (${Math.abs(pct)}% saved)`, color: "text-green-600", icon: TrendingDown };
    }
    return { text: `$${(Math.abs(diff) / 100).toFixed(2)}/kg over budget`, color: "text-red-600", icon: TrendingUp };
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Loading matches...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <BackButton href="/dashboard/buyer" />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Zap className="w-6 h-6 text-green-600" />
            AI-Matched Suppliers
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Smart matching based on your requirements and farmer profiles
          </p>
        </div>
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="flex items-center gap-2 text-sm font-medium text-green-600 hover:text-green-700 bg-green-50 border border-green-200 px-4 py-2 rounded-xl transition-colors cursor-pointer shrink-0"
        >
          <Info className="w-4 h-4" />
          How Matching Works
        </button>
      </div>

      {showInfo && (
        <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Target className="w-5 h-5 text-green-600" />
            How AI Matching Works
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Our AI algorithm analyzes multiple factors to find the best farmer
            matches for your requirements:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                icon: Target,
                title: "Quality Match",
                desc: "Compares your quality requirements against farmer grades and certifications",
                weight: "30%",
              },
              {
                icon: TrendingUp,
                title: "Price Alignment",
                desc: "Evaluates if farmer pricing fits within your stated budget range",
                weight: "25%",
              },
              {
                icon: Star,
                title: "Reliability Score",
                desc: "Based on delivery history, quality consistency, and communication rating",
                weight: "20%",
              },
              {
                icon: MapPin,
                title: "Location Proximity",
                desc: "Considers distance to reduce transport costs and delivery times",
                weight: "15%",
              },
              {
                icon: BarChart3,
                title: "Supply Availability",
                desc: "Matches your quantity needs against farmer available stock",
                weight: "10%",
              },
            ].map((factor) => (
              <div
                key={factor.title}
                className="bg-gray-50 rounded-xl p-4 border border-gray-100"
              >
                <div className="flex items-center gap-2 mb-2">
                  <factor.icon className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-semibold text-gray-900">
                    {factor.title}
                  </span>
                  <span className="text-[10px] font-bold text-green-600 bg-green-100 px-1.5 py-0.5 rounded-full ml-auto">
                    {factor.weight}
                  </span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {factor.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3">
        <Shield className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <p className="text-sm text-blue-800">
          All matches are reviewed by our admin team to ensure quality standards
          and fair pricing before finalizing.
        </p>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          Active Matches ({activeMatches.length})
        </h2>
        <div className="space-y-4">
          {activeMatches.map((match) => {
            const confColor = getConfidenceColor(match.confidence);
            const qualityComp = getQualityComparison(
              match.requirement.quality,
              match.farmer.qualityGrade
            );
            const priceComp = getPriceComparison(
              match.requirement.budget,
              match.farmer.price
            );
            const isAccepted = acceptedMatch === match.id;
            const isAdjusting = adjustmentMatch === match.id;

            return (
              <div
                key={match.id}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="p-5 sm:p-6">
                  <div className="flex flex-col lg:flex-row gap-6">
                    <div className="flex-1 space-y-5">
                      <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                          Your Requirement
                        </p>
                        <div className="bg-green-50 rounded-xl p-4 border border-green-100">
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            <div>
                              <p className="text-[11px] text-gray-500 uppercase">Crop</p>
                              <p className="text-sm font-medium text-gray-900">{match.requirement.crop}</p>
                            </div>
                            <div>
                              <p className="text-[11px] text-gray-500 uppercase">Quantity</p>
                              <p className="text-sm font-medium text-gray-900">{match.requirement.quantity}</p>
                            </div>
                            <div>
                              <p className="text-[11px] text-gray-500 uppercase">Quality</p>
                              <p className="text-sm font-medium text-gray-900">{match.requirement.quality}</p>
                            </div>
                            <div>
                              <p className="text-[11px] text-gray-500 uppercase">Budget</p>
                              <p className="text-sm font-medium text-green-600">{match.requirement.budget}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-px bg-gray-200" />
                        <Zap className="w-4 h-4 text-amber-500" />
                        <span className="text-xs font-medium text-gray-400">AI Matched</span>
                        <div className="flex-1 h-px bg-gray-200" />
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                          Matched Farmer
                        </p>
                        <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                              <span className="text-green-700 font-bold text-sm">
                                {match.farmer.name.split("#")[1]?.slice(0, 2)}
                              </span>
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{match.farmer.name}</p>
                              <p className="text-xs text-gray-500 flex items-center gap-1">
                                <MapPin className="w-3 h-3" /> {match.farmer.location}
                              </p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            <div>
                              <p className="text-[11px] text-gray-500 uppercase">Available</p>
                              <p className="text-sm font-medium text-gray-900">{match.farmer.availableQty}</p>
                            </div>
                            <div>
                              <p className="text-[11px] text-gray-500 uppercase">Quality</p>
                              <p className="text-sm font-medium text-gray-900">{match.farmer.qualityGrade}</p>
                            </div>
                            <div>
                              <p className="text-[11px] text-gray-500 uppercase">Price</p>
                              <p className="text-sm font-medium text-green-600">{match.farmer.price}</p>
                            </div>
                            <div>
                              <p className="text-[11px] text-gray-500 uppercase">Reliability</p>
                              <p className="text-sm font-medium text-gray-900">{match.farmer.reliability}%</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-3 border border-gray-100">
                          <qualityComp.icon className={`w-4 h-4 ${qualityComp.color} shrink-0`} />
                          <div>
                            <p className="text-[11px] text-gray-500 uppercase">Quality</p>
                            <p className={`text-sm font-medium ${qualityComp.color}`}>{qualityComp.text}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-3 border border-gray-100">
                          <priceComp.icon className={`w-4 h-4 ${priceComp.color} shrink-0`} />
                          <div>
                            <p className="text-[11px] text-gray-500 uppercase">Price</p>
                            <p className={`text-sm font-medium ${priceComp.color}`}>{priceComp.text}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="lg:w-48 flex flex-col items-center gap-4 shrink-0">
                      <div className={`w-24 h-24 rounded-full ring-4 ${confColor.ring} bg-white flex flex-col items-center justify-center`}>
                        <p className={`text-2xl font-bold ${confColor.text}`}>{match.confidence}%</p>
                        <p className="text-[10px] text-gray-400 uppercase">Match</p>
                      </div>

                      <div className="w-full space-y-2">
                        {isAccepted ? (
                          <div className="w-full flex items-center justify-center gap-2 bg-green-50 text-green-700 font-medium px-4 py-2.5 rounded-lg text-sm border border-green-200">
                            <CheckCircle2 className="w-4 h-4" />
                            Match Accepted
                          </div>
                        ) : (
                          <button
                            onClick={() => handleAccept(match.id)}
                            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2.5 rounded-lg text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            Accept Match
                          </button>
                        )}

                        {isAdjusting ? (
                          <div className="w-full flex items-center justify-center gap-2 bg-amber-50 text-amber-700 font-medium px-4 py-2.5 rounded-lg text-sm border border-amber-200">
                            <Clock className="w-4 h-4" />
                            Request Sent
                          </div>
                        ) : (
                          <button
                            onClick={() => handleAdjust(match.id)}
                            className="w-full border border-gray-200 text-gray-700 font-medium px-4 py-2.5 rounded-lg text-sm hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                          >
                            <AlertTriangle className="w-4 h-4" />
                            Request Adjustment
                          </button>
                        )}
                      </div>

                      <p className="text-[10px] text-gray-400 text-center">
                        <Clock className="w-3 h-3 inline mr-1" />
                        Matched {match.createdDate}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Eye className="w-5 h-5 text-gray-400" />
          Past Matches
        </h2>
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-left">
                  <th className="px-5 py-3 font-medium text-gray-500">Requirement</th>
                  <th className="px-5 py-3 font-medium text-gray-500 hidden sm:table-cell">Farmer</th>
                  <th className="px-5 py-3 font-medium text-gray-500 hidden md:table-cell">Confidence</th>
                  <th className="px-5 py-3 font-medium text-gray-500">Outcome</th>
                  <th className="px-5 py-3 font-medium text-gray-500 hidden lg:table-cell">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {pastMatches.map((match) => (
                  <tr key={match.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-gray-900">{match.requirement.crop}</p>
                      <p className="text-xs text-gray-400">{match.requirement.quantity}</p>
                    </td>
                    <td className="px-5 py-3.5 text-gray-500 hidden sm:table-cell">
                      {match.farmer.name}
                    </td>
                    <td className="px-5 py-3.5 hidden md:table-cell">
                      <span className={`font-semibold ${getConfidenceColor(match.confidence).text}`}>
                        {match.confidence}%
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`text-sm font-medium ${match.outcomeColor}`}>
                        {match.outcome}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-gray-400 text-sm hidden lg:table-cell">
                      {match.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
