"use client";

import { useState, useEffect, useContext } from "react";
import { createClient } from "@/lib/supabase/client";
import { UserContext } from "@/app/dashboard/layout";
import {
  Search,
  SlidersHorizontal,
  Star,
  Shield,
  MapPin,
  ChevronDown,
  ArrowUpDown,
  Send,
  CheckCircle2,
} from "lucide-react";
import BackButton from "@/components/BackButton";

const cropTypes = [
  "Tomatoes",
  "Collard Greens",
  "Onions",
  "Avocados",
  "Cabbage",
  "Maize",
  "Beans",
  "Potatoes",
  "Carrots",
  "Spinach",
  "Capsicum",
  "Mangoes",
];

const qualityGrades = ["Grade A (Premium)", "Grade B (Standard)", "Grade C (Basic)", "Any"];

const sampleMatches = [
  {
    id: 1,
    name: "Farmer #4821",
    crop: "Tomatoes",
    availableQty: "1,200 kg",
    pricePerUnit: "$0.65/kg",
    qualityGrade: "Grade A",
    reliabilityScore: 94,
    matchScore: 96,
    location: "Farming Hub",
    matchReasons: [
      "Matches your quality requirement",
      "Within your budget range",
      "High reliability score",
      "Located in your preferred region",
    ],
  },
  {
    id: 2,
    name: "Farmer #7203",
    crop: "Tomatoes",
    availableQty: "800 kg",
    pricePerUnit: "$0.58/kg",
    qualityGrade: "Grade B",
    reliabilityScore: 88,
    matchScore: 89,
    location: "Farming Region",
    matchReasons: [
      "Competitive pricing",
      "Within delivery range",
      "Consistent supply history",
    ],
  },
  {
    id: 3,
    name: "Farmer #3192",
    crop: "Tomatoes",
    availableQty: "2,000 kg",
    pricePerUnit: "$0.62/kg",
    qualityGrade: "Grade A",
    reliabilityScore: 91,
    matchScore: 85,
    location: "Highland Region",
    matchReasons: [
      "Large available quantity",
      "Premium quality grade",
      "Excellent delivery record",
    ],
  },
  {
    id: 4,
    name: "Farmer #5567",
    crop: "Tomatoes",
    availableQty: "500 kg",
    pricePerUnit: "$0.55/kg",
    qualityGrade: "Grade B",
    reliabilityScore: 76,
    matchScore: 72,
    location: "Eastern Region",
    matchReasons: [
      "Best price available",
      "Flexible on delivery schedule",
    ],
  },
  {
    id: 5,
    name: "Farmer #2241",
    crop: "Tomatoes",
    availableQty: "1,500 kg",
    pricePerUnit: "$0.70/kg",
    qualityGrade: "Grade A",
    reliabilityScore: 97,
    matchScore: 68,
    location: "Northern Region",
    matchReasons: [
      "Top reliability rating",
      "Premium organic option",
      "Verified farm location",
    ],
  },
];

export default function BuyerSearchPage() {
  const { user } = useContext(UserContext);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [sortBy, setSortBy] = useState("match");
  const [results, setResults] = useState([]);
  const [requestSent, setRequestSent] = useState(null);
  const [showFilters, setShowFilters] = useState(true);

  const [filters, setFilters] = useState({
    cropType: "Tomatoes",
    qualityGrade: "Any",
    maxBudget: 100,
    location: "",
    quantity: 500,
  });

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

  const handleSearch = () => {
    setSearching(true);
    setTimeout(() => {
      let sorted = [...sampleMatches];
      if (sortBy === "match") {
        sorted.sort((a, b) => b.matchScore - a.matchScore);
      } else if (sortBy === "price") {
        sorted.sort(
          (a, b) =>
            parseInt(a.pricePerUnit.replace(/\D/g, "")) -
            parseInt(b.pricePerUnit.replace(/\D/g, ""))
        );
      } else if (sortBy === "reliability") {
        sorted.sort((a, b) => b.reliabilityScore - a.reliabilityScore);
      }
      setResults(sorted);
      setSearching(false);
      setHasSearched(true);
    }, 1500);
  };

  const handleRequestQuote = (farmerId) => {
    setRequestSent(farmerId);
    setTimeout(() => setRequestSent(null), 3000);
  };

  const getMatchColor = (score) => {
    if (score >= 90) return "text-green-600";
    if (score >= 75) return "text-amber-600";
    return "text-gray-600";
  };

  const getMatchBg = (score) => {
    if (score >= 90) return "bg-green-600";
    if (score >= 75) return "bg-amber-500";
    return "bg-gray-400";
  };

  const getReliabilityColor = (score) => {
    if (score >= 90) return "bg-green-500";
    if (score >= 80) return "bg-blue-500";
    if (score >= 70) return "bg-amber-500";
    return "bg-red-500";
  };

  const sortResults = (value) => {
    setSortBy(value);
    let sorted = [...results];
    if (value === "match") {
      sorted.sort((a, b) => b.matchScore - a.matchScore);
    } else if (value === "price") {
      sorted.sort(
        (a, b) =>
          parseInt(a.pricePerUnit.replace(/\D/g, "")) -
          parseInt(b.pricePerUnit.replace(/\D/g, ""))
      );
    } else if (value === "reliability") {
      sorted.sort((a, b) => b.reliabilityScore - a.reliabilityScore);
    }
    setResults(sorted);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Loading search...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <BackButton href="/dashboard/buyer" />
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Search className="w-6 h-6 text-green-600" />
          Search & AI Match
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Find the best farmers for your needs with AI-powered matching
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="w-full flex items-center justify-between px-5 py-4 lg:cursor-default"
        >
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-green-600" />
            <span className="font-semibold text-gray-900">Search Filters</span>
          </div>
          <ChevronDown
            className={`w-5 h-5 text-gray-400 transition-transform lg:hidden ${
              showFilters ? "rotate-180" : ""
            }`}
          />
        </button>

        {showFilters && (
          <div className="px-5 pb-5 border-t border-gray-100 pt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Crop Type
                </label>
                <select
                  value={filters.cropType}
                  onChange={(e) =>
                    setFilters({ ...filters, cropType: e.target.value })
                  }
                  className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  {cropTypes.map((crop) => (
                    <option key={crop} value={crop}>
                      {crop}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Quality Grade
                </label>
                <select
                  value={filters.qualityGrade}
                  onChange={(e) =>
                    setFilters({ ...filters, qualityGrade: e.target.value })
                  }
                  className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  {qualityGrades.map((grade) => (
                    <option key={grade} value={grade}>
                      {grade}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Max Budget: ${filters.maxBudget}/kg
                </label>
                <input
                  type="range"
                  min="10"
                  max="200"
                  value={filters.maxBudget}
                  onChange={(e) =>
                    setFilters({ ...filters, maxBudget: parseInt(e.target.value) })
                  }
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>$10</span>
                  <span>$200</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Location
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={filters.location}
                    onChange={(e) =>
                      setFilters({ ...filters, location: e.target.value })
                    }
                    placeholder="e.g. farm locations..."
                    className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Quantity Needed (kg)
                </label>
                <input
                  type="number"
                  min="10"
                  step="50"
                  value={filters.quantity}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      quantity: parseInt(e.target.value) || 0,
                    })
                  }
                  className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div className="flex items-end">
                <button
                  onClick={handleSearch}
                  disabled={searching}
                  className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  {searching ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Finding Matches...
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4" />
                      Find Matches
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3">
        <Shield className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-blue-800">
            All transactions are mediated by our admin team for your protection
          </p>
          <p className="text-xs text-blue-600 mt-0.5">
            When you request a quote, our team will facilitate the introduction
            and ensure quality standards.
          </p>
        </div>
      </div>

      {hasSearched && (
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              {results.length} matches found for{" "}
              <span className="text-green-600">{filters.cropType}</span>
            </h2>
            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-4 h-4 text-gray-400" />
              <select
                value={sortBy}
                onChange={(e) => sortResults(e.target.value)}
                className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="match">Sort by Match Score</option>
                <option value="price">Sort by Price (Low to High)</option>
                <option value="reliability">Sort by Reliability</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            {results.map((farmer) => (
              <div
                key={farmer.id}
                className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col lg:flex-row lg:items-start gap-5">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-11 h-11 bg-green-100 rounded-xl flex items-center justify-center">
                        <span className="text-green-700 font-bold text-sm">
                          {farmer.name.split("#")[1]?.slice(0, 2)}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {farmer.name}
                        </h3>
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {farmer.location}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                      <div className="bg-gray-50 rounded-lg p-2.5">
                        <p className="text-[11px] text-gray-500 uppercase tracking-wide">
                          Crop
                        </p>
                        <p className="text-sm font-medium text-gray-900">
                          {farmer.crop}
                        </p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-2.5">
                        <p className="text-[11px] text-gray-500 uppercase tracking-wide">
                          Available
                        </p>
                        <p className="text-sm font-medium text-gray-900">
                          {farmer.availableQty}
                        </p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-2.5">
                        <p className="text-[11px] text-gray-500 uppercase tracking-wide">
                          Price
                        </p>
                        <p className="text-sm font-medium text-green-600">
                          {farmer.pricePerUnit}
                        </p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-2.5">
                        <p className="text-[11px] text-gray-500 uppercase tracking-wide">
                          Quality
                        </p>
                        <p className="text-sm font-medium text-gray-900">
                          {farmer.qualityGrade}
                        </p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <Star className="w-3 h-3" />
                          Reliability Score
                        </span>
                        <span className="text-xs font-semibold text-gray-700">
                          {farmer.reliabilityScore}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all ${getReliabilityColor(
                            farmer.reliabilityScore
                          )}`}
                          style={{ width: `${farmer.reliabilityScore}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-medium text-gray-500 mb-2">
                        Match Reasons:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {farmer.matchReasons.map((reason) => (
                          <span
                            key={reason}
                            className="inline-flex items-center gap-1 text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full border border-green-100"
                          >
                            <CheckCircle2 className="w-3 h-3" />
                            {reason}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:w-40 flex flex-col items-center gap-3 lg:items-end shrink-0">
                    <div className="text-center lg:text-right">
                      <p className="text-xs text-gray-500 mb-1">Match Score</p>
                      <p
                        className={`text-3xl font-bold ${getMatchColor(
                          farmer.matchScore
                        )}`}
                      >
                        {farmer.matchScore}%
                      </p>
                    </div>

                    <div className="w-full bg-gray-100 rounded-full h-2.5 hidden lg:block">
                      <div
                        className={`h-2.5 rounded-full transition-all ${getMatchBg(
                          farmer.matchScore
                        )}`}
                        style={{ width: `${farmer.matchScore}%` }}
                      />
                    </div>

                    {requestSent === farmer.id ? (
                      <div className="w-full flex items-center justify-center gap-2 bg-green-50 text-green-700 font-medium px-4 py-2.5 rounded-lg text-sm border border-green-200">
                        <CheckCircle2 className="w-4 h-4" />
                        Request Sent
                      </div>
                    ) : (
                      <button
                        onClick={() => handleRequestQuote(farmer.id)}
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2.5 rounded-lg text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        Request Quote
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!hasSearched && !searching && (
        <div className="text-center py-16">
          <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-1">
            Find your perfect supplier
          </h3>
          <p className="text-sm text-gray-500 max-w-md mx-auto">
            Set your preferences above and let our AI find the best-matched
            farmers for your needs. All transactions are admin-mediated for your
            protection.
          </p>
        </div>
      )}
    </div>
  );
}
