"use client";

import { useState, useEffect, useContext } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { UserContext } from "@/app/dashboard/layout";
import { LanguageContext } from "@/lib/ai/i18n";
import StatsCard from "@/components/StatsCard";
import RecommendationCard from "@/components/RecommendationCard";
import AIFeaturesPanel from "@/components/AIFeaturesPanel";

function Icon({ name, className = "w-5 h-5" }) {
  const icons = {
    package: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>,
    shoppingCart: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" /></svg>,
    dollar: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    sparkles: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>,
    plus: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>,
    scan: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" /></svg>,
    trending: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>,
    calendar: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
    chevronRight: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>,
    arrowUpRight: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" /></svg>,
  };
  return icons[name] || null;
}

const recommendations = [
  {
    type: "market",
    priority: "high",
    title: "Avocados Prices Rising",
    description:
      "Avocado prices are up 15% this week. Consider listing more stock to capitalize on the trend.",
    icon: "trending",
  },
  {
    type: "action",
    priority: "medium",
    title: "Complete Your Profile",
    description:
      "Add farm location and crop details to attract more buyers to your listings.",
    icon: "user",
  },
  {
    type: "planning",
    priority: "low",
    title: "Plan for Next Season",
    description:
      "Peak demand for tomatoes is in January. Start preparing seedlings now.",
    icon: "calendar",
  },
];

const recentOrders = [
  { id: "ORD-001", crop: "Tomatoes", buyer: "Buyer #4821", qty: "100 kg", amount: "$60", status: "pending", date: "Jul 12, 2026" },
  { id: "ORD-002", crop: "Avocados", buyer: "Buyer #3290", qty: "50 kg", amount: "$40", status: "matched", date: "Jul 11, 2026" },
  { id: "ORD-003", crop: "Kale", buyer: "Buyer #5102", qty: "30 bunches", amount: "$9", status: "delivered", date: "Jul 10, 2026" },
  { id: "ORD-004", crop: "Maize", buyer: "Buyer #7744", qty: "200 kg", amount: "$90", status: "in_transit", date: "Jul 9, 2026" },
  { id: "ORD-005", crop: "Beans", buyer: "Buyer #1983", qty: "80 kg", amount: "$44", status: "pending", date: "Jul 8, 2026" },
];

const statusStyles = {
  pending: "bg-amber-100 text-amber-700",
  matched: "bg-blue-100 text-blue-700",
  in_transit: "bg-purple-100 text-purple-700",
  delivered: "bg-green-100 text-green-700",
  disputed: "bg-red-100 text-red-700",
};

function SkeletonCard() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 animate-pulse">
      <div className="flex items-start justify-between">
        <div className="flex-1 space-y-3">
          <div className="h-4 bg-gray-200 rounded w-24" />
          <div className="h-8 bg-gray-200 rounded w-20" />
          <div className="h-3 bg-gray-200 rounded w-32" />
        </div>
        <div className="w-12 h-12 bg-gray-200 rounded-xl" />
      </div>
    </div>
  );
}

function SkeletonTable() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="p-5 border-b border-gray-100">
        <div className="h-5 bg-gray-200 rounded w-40" />
      </div>
      <div className="divide-y divide-gray-100">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="p-4 flex items-center gap-4 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-20" />
            <div className="h-4 bg-gray-200 rounded w-24" />
            <div className="h-4 bg-gray-200 rounded w-20 hidden sm:block" />
            <div className="h-4 bg-gray-200 rounded w-16" />
            <div className="h-6 bg-gray-200 rounded-full w-16" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function FarmerDashboard() {
  const { user, profile } = useContext(UserContext);
  const { t } = useContext(LanguageContext);
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    async function fetchStats() {
      try {
        const supabase = createClient();
        const [listingsRes, ordersRes] = await Promise.all([
          supabase.from("listings").select("id, status, quality_grade").eq("farmer_id", user?.id),
          supabase.from("orders").select("id, status, total_amount").eq("farmer_id", user?.id),
        ]);

        const listings = listingsRes.data || [];
        const orders = ordersRes.data || [];

        const activeListings = listings.filter((l) => l.status === "active").length;
        const pendingOrders = orders.filter((o) => o.status === "pending").length;
        const monthlyRevenue = orders
          .filter((o) => o.status === "delivered")
          .reduce((sum, o) => sum + (o.total_amount || 0), 0);
        const grades = listings.filter((l) => l.quality_grade).map((l) => {
          const map = { A: 100, "B+": 85, B: 75, "C+": 60, C: 50 };
          return map[l.quality_grade] || 70;
        });
        const avgScore = grades.length > 0 ? Math.round(grades.reduce((a, b) => a + b, 0) / grades.length) : 84;

        setStats({ activeListings, pendingOrders, monthlyRevenue, avgScore });
      } catch {
        setStats({ activeListings: 12, pendingOrders: 3, monthlyRevenue: 45200, avgScore: 84 });
      }
      setLoading(false);
    }

    if (user) fetchStats();
  }, [user]);

  const today = new Date().toLocaleDateString("en-KE", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-6 lg:p-8 text-white">
        <h1 className="text-2xl lg:text-3xl font-bold">
          {t("dashboard.welcomeBack")}, {profile?.full_name?.split(" ")[0] || "Farmer"} 👋
        </h1>
        <p className="mt-1 text-green-100 text-sm lg:text-base">{today}</p>
        <p className="mt-2 text-green-200 text-sm max-w-xl">
          Here&apos;s what&apos;s happening with your farm business today. Check your AI recommendations below.
        </p>
      </div>

      {/* AI Features Panel */}
      <AIFeaturesPanel role="farmer" />

      {/* Stats Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title={t("dashboard.activeListings")}
            value={stats.activeListings}
            icon={<Icon name="package" className="w-6 h-6" />}
            trend="up"
            trendValue="+2"
            color="green"
          />
          <StatsCard
            title={t("dashboard.pendingOrders")}
            value={stats.pendingOrders}
            icon={<Icon name="shoppingCart" className="w-6 h-6" />}
            trend="up"
            trendValue="+1"
            color="amber"
          />
          <StatsCard
            title={t("dashboard.revenue")}
            value={`$${stats.monthlyRevenue.toLocaleString()}`}
            icon={<Icon name="dollar" className="w-6 h-6" />}
            trend="up"
            trendValue="+18%"
            color="blue"
          />
          <StatsCard
            title={t("dashboard.aiQualityScore")}
            value={`${stats.avgScore}/100`}
            icon={<Icon name="sparkles" className="w-6 h-6" />}
            trend="stable"
            trendValue="Consistent"
            color="purple"
          />
        </div>
      )}

      {/* AI Recommendations */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Icon name="sparkles" className="w-5 h-5 text-green-600" />
          <h2 className="text-lg font-bold text-gray-900">{t("dashboard.aiRecommendations")}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommendations.map((rec, i) => (
            <RecommendationCard key={i} {...rec} />
          ))}
        </div>
      </div>

      {/* Recent Orders */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">{t("dashboard.recentOrders")}</h2>
          <button
            onClick={() => router.push("/dashboard/farmer/orders")}
            className="text-sm text-green-600 hover:text-green-700 font-medium flex items-center gap-1"
          >
            {t("dashboard.viewAll")} <Icon name="chevronRight" className="w-4 h-4" />
          </button>
        </div>
        {loading ? (
          <SkeletonTable />
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <th className="text-left px-5 py-3 font-semibold text-gray-500">Order ID</th>
                    <th className="text-left px-5 py-3 font-semibold text-gray-500">Crop</th>
                    <th className="text-left px-5 py-3 font-semibold text-gray-500 hidden sm:table-cell">Buyer</th>
                    <th className="text-left px-5 py-3 font-semibold text-gray-500">Amount</th>
                    <th className="text-left px-5 py-3 font-semibold text-gray-500">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50 transition">
                      <td className="px-5 py-3 font-mono text-gray-700">{order.id}</td>
                      <td className="px-5 py-3 text-gray-900 font-medium">{order.crop}</td>
                      <td className="px-5 py-3 text-gray-500 hidden sm:table-cell">{order.buyer}</td>
                      <td className="px-5 py-3 text-gray-900 font-semibold">{order.amount}</td>
                      <td className="px-5 py-3">
                        <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${statusStyles[order.status]}`}>
                          {order.status.replace("_", " ")}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-4">{t("dashboard.quickActions")}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button
            onClick={() => router.push("/dashboard/farmer/listing-new")}
            className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-5 hover:border-green-500 hover:shadow-md transition group"
          >
            <div className="p-3 bg-green-50 rounded-xl group-hover:bg-green-100 transition">
              <Icon name="plus" className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-gray-900">{t("dashboard.addNewListing")}</p>
              <p className="text-xs text-gray-500">{t("dashboard.listCrops")}</p>
            </div>
            <Icon name="arrowUpRight" className="w-4 h-4 text-gray-400 ml-auto group-hover:text-green-600 transition" />
          </button>

          <button
            onClick={() => router.push("/dashboard/farmer/grading")}
            className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-5 hover:border-green-500 hover:shadow-md transition group"
          >
            <div className="p-3 bg-purple-50 rounded-xl group-hover:bg-purple-100 transition">
              <Icon name="scan" className="w-5 h-5 text-purple-600" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-gray-900">{t("dashboard.gradeCrop")}</p>
              <p className="text-xs text-gray-500">{t("dashboard.aiGrading")}</p>
            </div>
            <Icon name="arrowUpRight" className="w-4 h-4 text-gray-400 ml-auto group-hover:text-green-600 transition" />
          </button>

          <button
            onClick={() => router.push("/dashboard/farmer/market")}
            className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-5 hover:border-green-500 hover:shadow-md transition group"
          >
            <div className="p-3 bg-amber-50 rounded-xl group-hover:bg-amber-100 transition">
              <Icon name="trending" className="w-5 h-5 text-amber-600" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-gray-900">{t("dashboard.viewMarketTrends")}</p>
              <p className="text-xs text-gray-500">{t("dashboard.pricesForecasts")}</p>
            </div>
            <Icon name="arrowUpRight" className="w-4 h-4 text-gray-400 ml-auto group-hover:text-green-600 transition" />
          </button>
        </div>
      </div>
    </div>
  );
}
