"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useContext } from "react";
import { LanguageContext } from "@/lib/ai/i18n";
import { useDarkMode } from "@/components/DarkMode";

function getNavItems(t, role) {
  const config = {
    farmer: [
      { label: t("nav.dashboard"), href: "/dashboard/farmer", icon: "home" },
      { label: t("nav.listings"), href: "/dashboard/farmer/listings", icon: "package" },
      { label: t("nav.grading"), href: "/dashboard/farmer/grading", icon: "camera" },
      { label: t("nav.orders"), href: "/dashboard/farmer/orders", icon: "shopping-cart" },
      { label: t("nav.market"), href: "/dashboard/farmer/market", icon: "trending-up" },
      { label: t("nav.settings"), href: "/dashboard/settings", icon: "settings" },
    ],
    buyer: [
      { label: t("nav.dashboard"), href: "/dashboard/buyer", icon: "home" },
      { label: t("nav.search"), href: "/dashboard/buyer/search", icon: "search" },
      { label: t("nav.orders"), href: "/dashboard/buyer/orders", icon: "shopping-cart" },
      { label: t("nav.alerts"), href: "/dashboard/buyer/alerts", icon: "handshake" },
      { label: t("nav.forecast"), href: "/dashboard/buyer/forecast", icon: "bar-chart" },
      { label: t("nav.settings"), href: "/dashboard/settings", icon: "settings" },
    ],
    admin: [
      { label: t("nav.dashboard"), href: "/dashboard/admin", icon: "home" },
      { label: t("nav.orders"), href: "/dashboard/admin/orders", icon: "shopping-cart" },
      { label: t("nav.users"), href: "/dashboard/admin/users", icon: "users" },
      { label: t("nav.messages"), href: "/dashboard/admin/messages", icon: "message-square" },
      { label: t("nav.disputes"), href: "/dashboard/admin/disputes", icon: "alert-triangle" },
    ],
  };
  return config[role] || config.farmer;
}

function Icon({ name, className = "w-5 h-5" }) {
  const icons = {
    home: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z" />
      </svg>
    ),
    package: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    camera: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    "shopping-cart": (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
      </svg>
    ),
    "trending-up": (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    settings: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    search: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    handshake: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    "bar-chart": (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    users: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    "message-square": (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z" />
      </svg>
    ),
    "alert-triangle": (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    "log-out": (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
      </svg>
    ),
    x: (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    ),
    "chevron-left": (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
      </svg>
    ),
    "chevron-right": (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    ),
  };

  return icons[name] || null;
}

const ROLE_COLORS = {
  farmer: "bg-green-100 text-green-700",
  buyer: "bg-blue-100 text-blue-700",
  admin: "bg-purple-100 text-purple-700",
};

export default function Sidebar({ isOpen, onClose, collapsed, onToggleCollapse, user, profile, role, onLogout }) {
  const pathname = usePathname();
  const { t } = useContext(LanguageContext);
  const { dark } = useDarkMode();
  const navItems = getNavItems(t, role);

  const SIDEBAR_W = collapsed ? "w-[72px]" : "w-64";

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={`flex items-center h-16 px-4 border-b ${dark ? "border-gray-700" : "border-gray-200"} ${collapsed ? "justify-center" : "justify-between"}`}>
        <Link href="/dashboard" className="flex items-center gap-2 overflow-hidden">
          <span className="text-xl shrink-0">🌾</span>
          {!collapsed && (
            <span className={`text-lg font-bold ${dark ? "text-gray-100" : "text-gray-900"} whitespace-nowrap`}>AI Patanisho</span>
          )}
        </Link>
        <button
          onClick={onClose}
          className="lg:hidden p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 shrink-0"
        >
          <Icon name="x" className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              title={collapsed ? item.label : undefined}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                collapsed ? "justify-center" : ""
              } ${
                isActive
                  ? "bg-green-600 text-white"
                  : dark
                    ? "text-gray-400 hover:bg-gray-700 hover:text-gray-200"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <span className="shrink-0">
                <Icon name={item.icon} className="w-5 h-5" />
              </span>
              {!collapsed && (
                <span className="whitespace-nowrap overflow-hidden">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Collapse toggle — desktop only */}
      <div className={`hidden lg:block border-t px-2 py-2 ${dark ? "border-gray-700" : "border-gray-200"}`}>
        <button
          onClick={onToggleCollapse}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${collapsed ? "justify-center" : ""} ${dark ? "text-gray-500 hover:bg-gray-700 hover:text-gray-300" : "text-gray-500 hover:bg-gray-100 hover:text-gray-700"}`}
          title={collapsed ? t("nav.expand") : t("nav.collapse")}
        >
          <Icon name={collapsed ? "chevron-right" : "chevron-left"} className="w-5 h-5 shrink-0" />
          {!collapsed && <span className="whitespace-nowrap">{t("nav.collapse")}</span>}
        </button>
      </div>

      {/* User info card */}
      <div className={`border-t p-3 ${dark ? "border-gray-700" : "border-gray-200"} ${collapsed ? "px-2" : ""}`}>
        <div className={`flex items-center gap-3 mb-3 ${collapsed ? "justify-center" : ""}`}>
          <div className="w-9 h-9 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-semibold shrink-0">
            {profile?.full_name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || "U"}
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className={`text-sm font-medium truncate ${dark ? "text-gray-100" : "text-gray-900"}`}>
                {profile?.full_name || "User"}
              </p>
              <span className={`inline-block mt-0.5 text-xs font-medium px-2 py-0.5 rounded-full ${ROLE_COLORS[role] || ROLE_COLORS.farmer}`}>
                {role ? role.charAt(0).toUpperCase() + role.slice(1) : "Farmer"}
              </span>
            </div>
          )}
        </div>
        <button
          onClick={onLogout}
          title={collapsed ? t("nav.signOut") : undefined}
          className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition ${collapsed ? "justify-center" : ""} ${dark ? "text-red-400 hover:bg-red-900/20" : "text-red-600 hover:bg-red-50"}`}
        >
          <Icon name="log-out" className="w-4 h-4 shrink-0" />
          {!collapsed && <span>{t("nav.signOut")}</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={`hidden lg:flex lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:flex-col border-r transition-all duration-300 ease-in-out ${dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} ${SIDEBAR_W}`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile sidebar overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/50 transition-opacity"
            onClick={onClose}
          />
          <aside className={`absolute inset-y-0 left-0 w-64 shadow-xl transform transition-transform animate-slide-in ${dark ? "bg-gray-800" : "bg-white"}`}>
            {sidebarContent}
          </aside>
        </div>
      )}

      <style jsx global>{`
        @keyframes slide-in {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in {
          animation: slide-in 0.2s ease-out;
        }
      `}</style>
    </>
  );
}
