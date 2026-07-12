"use client";

import { useState, useEffect, useContext } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { UserContext } from "@/app/dashboard/layout";
import { LanguageContext } from "@/lib/ai/i18n";
import AIFeaturesPanel from "@/components/AIFeaturesPanel";

function Icon({ name, className = "w-5 h-5" }) {
  const icons = {
    shoppingCart: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" /></svg>,
    trending: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>,
    users: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" /></svg>,
    brain: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
    trendingDown: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" /></svg>,
    truck: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10m10 0H3m10 0a2 2 0 104 0m-4 0a2 2 0 114 0m6-6v6a1 1 0 01-1 1h-1m-6-1a2 2 0 104 0h-4m-2 0h2" /></svg>,
    barChart: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
    search: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>,
    clipboardList: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>,
    lineChart: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" /></svg>,
    arrowRight: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>,
    bell: <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>,
  };
  return icons[name] || null;
}

const recommendations = [
  {
    type: "opportunity",
    priority: "high",
    title: "Tomato Prices Dropping",
    description: "Tomato prices dropped 12%. Great time to increase orders.",
    iconName: "trendingDown",
    bg: "bg-green-50",
    border: "border-green-200",
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    priorityBg: "bg-green-100 text-green-700",
  },
  {
    type: "logistics",
    priority: "medium",
    title: "3 Active Deliveries",
    description: "Track your incoming deliveries. Expected arrival: 2-3 days.",
    iconName: "truck",
    bg: "bg-amber-50",
    border: "border-amber-200",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    priorityBg: "bg-amber-100 text-amber-700",
  },
  {
    type: "forecast",
    priority: "medium",
    title: "Weekly Forecast Ready",
    description: "AI predicts kale prices will spike 20% next week. Order now.",
    iconName: "barChart",
    bg: "bg-blue-50",
    border: "border-blue-200",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    priorityBg: "bg-blue-100 text-blue-700",
  },
];

const recentOrders = [
  {
    id: "ORD-2847",
    crop: "Tomatoes",
    quantity: "500 kg",
    farmer: "Farmer #4821",
    amount: "$375",
    status: "In Transit",
    date: "Jul 10, 2026",
  },
  {
    id: "ORD-2831",
    crop: "Collard Greens",
    quantity: "200 kg",
    farmer: "Farmer #3192",
    amount: "$120",
    status: "Delivered",
    date: "Jul 8, 2026",
  },
  {
    id: "ORD-2819",
    crop: "Onions",
    quantity: "300 kg",
    farmer: "Farmer #5567",
    amount: "$240",
    status: "Confirmed",
    date: "Jul 6, 2026",
  },
  {
    id: "ORD-2805",
    crop: "Avocados",
    quantity: "150 kg",
    farmer: "Farmer #2241",
    amount: "$225",
    status: "Pending",
    date: "Jul 5, 2026",
  },
  {
    id: "ORD-2798",
    crop: "Cabbage",
    quantity: "400 kg",
    farmer: "Farmer #6083",
    amount: "$160",
    status: "Delivered",
    date: "Jul 3, 2026",
  },
];

const statusStyles = {
  "In Transit": "bg-blue-100 text-blue-700",
  Delivered: "bg-green-100 text-green-700",
  Confirmed: "bg-purple-100 text-purple-700",
  Pending: "bg-amber-100 text-amber-700",
};

export default function BuyerDashboardPage() {
  const { user, profile } = useContext(UserContext);
  const { t } = useContext(LanguageContext);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    activeOrders: 0,
    totalSpend: 0,
    farmersConnected: 0,
    matchScore: 0,
  });
  const supabase = createClient();

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const { data: orders } = await supabase
          .from("orders")
          .select("id, total_amount, status, farmer_id")
          .eq("buyer_id", user?.id);

        if (orders) {
          const active = orders.filter(
            (o) => o.status !== "delivered" && o.status !== "cancelled"
          ).length;
          const spend = orders.reduce(
            (sum, o) => sum + (o.total_amount || 0),
            0
          );
          const farmers = new Set(
            orders.map((o) => o.farmer_id).filter(Boolean)
          ).size;

          setStats({
            activeOrders: active,
            totalSpend: spend,
            farmersConnected: farmers,
            matchScore: 87,
          });
        } else {
          setStats({
            activeOrders: 12,
            totalSpend: 284500,
            farmersConnected: 18,
            matchScore: 87,
          });
        }
      } catch {
        setStats({
          activeOrders: 12,
          totalSpend: 284500,
          farmersConnected: 18,
          matchScore: 87,
        });
      } finally {
        setLoading(false);
      }
    }

    loadDashboardData();
  }, [supabase, user]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(amount / 100);
  };

  const userName =
    profile?.full_name?.split(" ")[0] ||
    user?.email?.split("@")[0] ||
    "there";

  const statCards = [
    {
      label: t("dashboard.activeOrders"),
      value: stats.activeOrders,
      iconName: "shoppingCart",
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      change: "+2 this week",
      changeColor: "text-green-600",
    },
    {
      label: t("dashboard.totalSpend"),
      value: formatCurrency(stats.totalSpend),
      iconName: "trending",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      change: "-8% vs last month",
      changeColor: "text-green-600",
    },
    {
      label: t("dashboard.farmersConnected"),
      value: stats.farmersConnected,
      iconName: "users",
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      change: "+3 new",
      changeColor: "text-green-600",
    },
    {
      label: t("dashboard.matchScore"),
      value: `${stats.matchScore}%`,
      iconName: "brain",
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
      change: "Excellent",
      changeColor: "text-green-600",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">{t("dashboard.loadingDashboard")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-6 sm:p-8 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">
              {t("dashboard.welcomeBack")}, {userName}
            </h1>
            <p className="mt-1 text-green-100 text-sm sm:text-base">
              Here&apos;s what&apos;s happening with your orders today.
            </p>
          </div>
          <Link
            href="/dashboard/buyer/search"
            className="inline-flex items-center gap-2 bg-white text-green-700 font-semibold px-5 py-2.5 rounded-xl hover:bg-green-50 transition-colors text-sm shrink-0"
          >
            <Icon name="search" className="w-4 h-4" />
            {t("dashboard.findFarmers")}
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div
                className={`w-10 h-10 ${stat.iconBg} rounded-xl flex items-center justify-center`}
              >
                <Icon name={stat.iconName} className={`w-5 h-5 ${stat.iconColor}`} />
              </div>
              <span className={`text-xs font-medium ${stat.changeColor}`}>
                {stat.change}
              </span>
            </div>
            <p className="mt-3 text-2xl font-bold text-gray-900">
              {stat.value}
            </p>
            <p className="text-sm text-gray-500 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* AI Features Panel */}
      <AIFeaturesPanel role="buyer" />

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Icon name="brain" className="w-5 h-5 text-green-600" />
            {t("dashboard.aiRecommendations")}
          </h2>
          <span className="text-xs font-medium bg-green-100 text-green-700 px-2.5 py-1 rounded-full">
            3 new
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recommendations.map((rec) => (
            <div
              key={rec.title}
              className={`${rec.bg} border ${rec.border} rounded-xl p-5 hover:shadow-md transition-shadow cursor-pointer`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-10 h-10 ${rec.iconBg} rounded-xl flex items-center justify-center shrink-0`}
                >
                  <Icon name={rec.iconName} className={`w-5 h-5 ${rec.iconColor}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900 text-sm">
                      {rec.title}
                    </h3>
                    <span
                      className={`text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded ${rec.priorityBg}`}
                    >
                      {rec.priority}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {rec.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              {t("dashboard.recentOrders")}
            </h2>
            <Link
              href="/dashboard/buyer/orders"
              className="text-sm text-green-600 hover:text-green-700 font-medium flex items-center gap-1"
            >
              {t("dashboard.viewAll")}
              <Icon name="arrowRight" className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-left">
                  <th className="px-5 py-3 font-medium text-gray-500">
                    Order
                  </th>
                  <th className="px-5 py-3 font-medium text-gray-500">
                    Crop
                  </th>
                  <th className="px-5 py-3 font-medium text-gray-500 hidden sm:table-cell">
                    Farmer
                  </th>
                  <th className="px-5 py-3 font-medium text-gray-500 hidden md:table-cell">
                    Amount
                  </th>
                  <th className="px-5 py-3 font-medium text-gray-500">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <span className="font-medium text-gray-900">
                        {order.id}
                      </span>
                      <span className="block text-xs text-gray-400 sm:hidden">
                        {order.farmer}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-gray-700">
                      {order.crop}
                    </td>
                    <td className="px-5 py-3.5 text-gray-500 hidden sm:table-cell">
                      {order.farmer}
                    </td>
                    <td className="px-5 py-3.5 font-medium text-gray-900 hidden md:table-cell">
                      {order.amount}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${statusStyles[order.status]}`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">
              {t("dashboard.quickActions")}
            </h3>
            <div className="space-y-3">
              <Link
                href="/dashboard/buyer/search"
                className="flex items-center gap-3 p-3 rounded-xl bg-green-50 hover:bg-green-100 border border-green-100 transition-colors group"
              >
                <div className="w-9 h-9 bg-green-600 rounded-lg flex items-center justify-center">
                  <Icon name="search" className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 group-hover:text-green-700">
                    {t("dashboard.searchFarmers")}
                  </p>
                  <p className="text-xs text-gray-500">
                    {t("dashboard.aiMatchedSuppliers")}
                  </p>
                </div>
                <Icon name="arrowRight" className="w-4 h-4 text-gray-400 ml-auto group-hover:text-green-600" />
              </Link>

              <Link
                href="/dashboard/buyer/orders"
                className="flex items-center gap-3 p-3 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-100 transition-colors group"
              >
                <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Icon name="clipboardList" className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 group-hover:text-blue-700">
                    {t("dashboard.postMessage")}
                  </p>
                  <p className="text-xs text-gray-500">
                    {t("dashboard.letFarmersFindYou")}
                  </p>
                </div>
                <Icon name="arrowRight" className="w-4 h-4 text-gray-400 ml-auto group-hover:text-blue-600" />
              </Link>

              <Link
                href="/dashboard/buyer/forecast"
                className="flex items-center gap-3 p-3 rounded-xl bg-purple-50 hover:bg-purple-100 border border-purple-100 transition-colors group"
              >
                <div className="w-9 h-9 bg-purple-600 rounded-lg flex items-center justify-center">
                  <Icon name="lineChart" className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 group-hover:text-purple-700">
                    {t("nav.forecast")}
                  </p>
                  <p className="text-xs text-gray-500">
                    {t("dashboard.aiPricePredictions")}
                  </p>
                </div>
                <Icon name="arrowRight" className="w-4 h-4 text-gray-400 ml-auto group-hover:text-purple-600" />
              </Link>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <div className="flex gap-3">
              <Icon name="bell" className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-amber-800">
                  {t("dashboard.adminMediationActive")}
                </p>
                <p className="text-xs text-amber-600 mt-1 leading-relaxed">
                  {t("dashboard.adminMediationDesc")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
