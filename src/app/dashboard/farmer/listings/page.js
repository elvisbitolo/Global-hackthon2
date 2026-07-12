"use client";

import { useState, useEffect, useContext } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { UserContext } from "@/app/dashboard/layout";
import { Plus, Search, Edit3, Trash2, Package } from "lucide-react";
import BackButton from "@/components/BackButton";

const sampleListings = [
  { id: 1, crop: "Tomatoes", emoji: "🍅", quantity: "200 kg", price: "$0.60/kg", grade: "A", status: "active", color: "bg-red-100" },
  { id: 2, crop: "Maize", emoji: "🌽", quantity: "500 kg", price: "$0.45/kg", grade: "B+", status: "active", color: "bg-yellow-100" },
  { id: 3, crop: "Avocados", emoji: "🥑", quantity: "150 kg", price: "$0.80/kg", grade: "A", status: "sold", color: "bg-green-100" },
  { id: 4, crop: "Kale", emoji: "🥬", quantity: "100 bunches", price: "$0.30/bunch", grade: "B", status: "active", color: "bg-emerald-100" },
  { id: 5, crop: "Beans", emoji: "🫘", quantity: "300 kg", price: "$0.55/kg", grade: "B+", status: "draft", color: "bg-amber-100" },
  { id: 6, crop: "Potatoes", emoji: "🥔", quantity: "400 kg", price: "$0.40/kg", grade: "B", status: "active", color: "bg-orange-100" },
];

const gradeColors = {
  A: "bg-green-100 text-green-700",
  "B+": "bg-blue-100 text-blue-700",
  B: "bg-amber-100 text-amber-700",
  "C+": "bg-orange-100 text-orange-700",
  C: "bg-red-100 text-red-700",
};

const statusStyles = {
  active: "bg-green-100 text-green-700",
  sold: "bg-gray-100 text-gray-600",
  draft: "bg-amber-100 text-amber-700",
};

const tabs = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "sold", label: "Sold" },
  { key: "draft", label: "Draft" },
];

function SkeletonListing() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden animate-pulse">
      <div className="h-40 bg-gray-200" />
      <div className="p-4 space-y-3">
        <div className="h-5 bg-gray-200 rounded w-28" />
        <div className="h-4 bg-gray-200 rounded w-20" />
        <div className="flex gap-2">
          <div className="h-6 bg-gray-200 rounded-full w-12" />
          <div className="h-6 bg-gray-200 rounded-full w-14" />
        </div>
        <div className="flex gap-2 pt-2">
          <div className="h-8 bg-gray-200 rounded-lg flex-1" />
          <div className="h-8 bg-gray-200 rounded-lg flex-1" />
        </div>
      </div>
    </div>
  );
}

export default function FarmerListings() {
  const { user } = useContext(UserContext);
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [listings, setListings] = useState([]);
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function fetchListings() {
      try {
        const supabase = createClient();
        const { data } = await supabase
          .from("listings")
          .select("*")
          .eq("farmer_id", user?.id)
          .order("created_at", { ascending: false });

        if (data && data.length > 0) {
          setListings(data);
        } else {
          setListings(sampleListings);
        }
      } catch {
        setListings(sampleListings);
      }
      setLoading(false);
    }

    if (user) fetchListings();
  }, [user]);

  const filtered = listings.filter((item) => {
    const matchesTab = activeTab === "all" || item.status === activeTab;
    const matchesSearch = (item.crop || "").toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <BackButton href="/dashboard/farmer" />
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Listings</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage your crop listings and track their status
          </p>
        </div>
        <button
          onClick={() => router.push("/dashboard/farmer/listing-new")}
          className="inline-flex items-center gap-2 bg-green-600 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-green-700 transition shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Add New Listing
        </button>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search listings..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 transition"
          />
        </div>
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === tab.key
                  ? "bg-white text-green-700 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Listings Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <SkeletonListing key={i} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-gray-700">No listings found</h3>
          <p className="text-sm text-gray-500 mt-1">
            {searchQuery ? "Try a different search term" : "Create your first listing to get started"}
          </p>
          <button
            onClick={() => router.push("/dashboard/farmer/listing-new")}
            className="mt-4 inline-flex items-center gap-2 bg-green-600 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-green-700 transition"
          >
            <Plus className="w-4 h-4" />
            Add New Listing
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition group"
            >
              {/* Photo placeholder */}
              <div className={`h-40 ${item.color || "bg-green-100"} flex items-center justify-center`}>
                <span className="text-6xl">{item.emoji || "🌾"}</span>
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-gray-900">{item.crop}</h3>
                    <p className="text-sm text-gray-500 mt-0.5">{item.quantity}</p>
                  </div>
                  <p className="text-lg font-bold text-green-700">{item.price}</p>
                </div>

                <div className="flex items-center gap-2 mt-3 flex-wrap">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${gradeColors[item.grade]}`}>
                    Grade {item.grade}
                  </span>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${statusStyles[item.status]}`}>
                    {item.status}
                  </span>
                </div>

                <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
                  <button className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition">
                    <Edit3 className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 transition">
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
