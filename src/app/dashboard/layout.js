"use client";

import { useState, useEffect, createContext, useContext } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Sidebar from "@/components/Sidebar";
import { LanguageProvider, LanguageContext } from "@/lib/ai/i18n";
import LanguageToggle from "@/components/LanguageToggle";
import ChatBot from "@/components/ChatBot";
import ErrorBoundary from "@/components/ErrorBoundary";
import { ToastProvider } from "@/components/Toast";
import { DarkModeProvider, useDarkMode } from "@/components/DarkMode";
import DarkModeToggle from "@/components/DarkModeToggle";

export const UserContext = createContext(null);

function DashboardShell({ children }) {
  const { dark } = useDarkMode();
  const { language, setLanguage, t } = useContext(LanguageContext);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("sidebar-collapsed") === "true";
    }
    return false;
  });
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: "New order received", message: "Buyer #4821 wants to purchase 100kg tomatoes", time: "2 min ago", read: false, type: "order" },
    { id: 2, title: "Price alert", message: "Avocado prices up 15% this week", time: "1 hour ago", read: false, type: "price" },
    { id: 3, title: "Grading complete", message: "Your maize batch scored Grade A (92/100)", time: "3 hours ago", read: true, type: "grading" },
    { id: 4, title: "Delivery update", message: "Order #ORD-004 is now in transit", time: "5 hours ago", read: true, type: "delivery" },
  ]);
  const router = useRouter();

  const unreadCount = notifications.filter(n => !n.read).length;

  const LANGUAGES = [
    { code: "en", label: "English", flag: "🇬🇧" },
    { code: "sw", label: "Kiswahili", flag: "🌍" },
    { code: "fr", label: "Français", flag: "🇫🇷" },
    { code: "es", label: "Español", flag: "🇪🇸" },
    { code: "pt", label: "Português", flag: "🇧🇷" },
    { code: "ar", label: "العربية", flag: "🇸🇦" },
    { code: "zh", label: "中文", flag: "🇨🇳" },
    { code: "hi", label: "हिन्दी", flag: "🇮🇳" },
    { code: "ja", label: "日本語", flag: "🇯🇵" },
    { code: "ko", label: "한국어", flag: "🇰🇷" },
    { code: "de", label: "Deutsch", flag: "🇩🇪" },
    { code: "it", label: "Italiano", flag: "🇮🇹" },
    { code: "tr", label: "Türkçe", flag: "🇹🇷" },
    { code: "th", label: "ไทย", flag: "🇹🇭" },
    { code: "id", label: "Bahasa Indonesia", flag: "🇮🇩" },
    { code: "vi", label: "Tiếng Việt", flag: "🇻🇳" },
  ];

  useEffect(() => {
    async function loadUser() {
      const supabase = createClient();
      const {
        data: { user: authUser },
      } = await supabase.auth.getUser();

      if (!authUser) {
        router.push("/auth/login");
        return;
      }

      setUser(authUser);

      const { data: profileData } = await supabase
        .from("PROFILE")
        .select("*")
        .eq("id", authUser.id)
        .single();

      if (profileData) {
        setProfile(profileData);
        setRole(profileData.role || "farmer");
      } else {
        setRole(authUser.user_metadata?.role || "farmer");
        setProfile({
          id: authUser.id,
          email: authUser.email,
          full_name: authUser.user_metadata?.full_name || "",
          role: authUser.user_metadata?.role || "farmer",
        });
      }

      setLoading(false);
    }

    loadUser();
  }, [router]);

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${dark ? "bg-gray-900" : "bg-gray-50"}`}>
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin" />
          <p className={`text-sm ${dark ? "text-gray-400" : "text-gray-500"}`}>{t("dashboard.loadingApp")}</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/auth/login");
  };

  const currentLang = LANGUAGES.find(l => l.code === language) || LANGUAGES[0];

  return (
    <UserContext.Provider value={{ user, profile, role }}>
    <div className={`min-h-screen flex ${dark ? "bg-gray-900" : "bg-gray-50"}`}>
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => {
          const next = !sidebarCollapsed;
          setSidebarCollapsed(next);
          localStorage.setItem("sidebar-collapsed", String(next));
        }}
        user={user}
        profile={profile}
        role={role}
        onLogout={handleLogout}
      />

      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ease-in-out ${sidebarCollapsed ? "lg:ml-[72px]" : "lg:ml-64"}`}>
        <header className={`sticky top-0 z-30 h-16 flex items-center px-4 lg:px-6 gap-4 border-b ${dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"}`}>
          <button
            onClick={() => setSidebarOpen(true)}
            className={`lg:hidden p-2 rounded-lg ${dark ? "text-gray-400 hover:bg-gray-700" : "text-gray-500 hover:bg-gray-100"}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <div className="hidden sm:flex flex-1 max-w-md">
            <div className="relative w-full">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search listings, orders, buyers..."
                className={`w-full pl-10 pr-4 py-2 border border-transparent rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:border-green-500 transition ${dark ? "bg-gray-700 text-gray-200" : "bg-gray-100 text-gray-700 focus:bg-white"}`}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {/* Language dropdown */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full border transition-all select-none ${dark ? "border-gray-600 bg-gray-700 text-gray-200 hover:bg-gray-600" : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"}`}
                title="Change language"
              >
                <span>{currentLang.flag}</span>
                <span>{currentLang.code.toUpperCase()}</span>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {langOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setLangOpen(false)} />
                  <div className={`absolute right-0 mt-2 w-48 rounded-xl shadow-lg py-2 z-50 ${dark ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"}`}>
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => { setLanguage(lang.code); setLangOpen(false); }}
                        className={`w-full text-left px-4 py-2 text-sm flex items-center gap-3 transition ${dark ? "hover:bg-gray-700" : "hover:bg-gray-50"} ${language === lang.code ? (dark ? "text-green-400 bg-green-900/20" : "text-green-600 bg-green-50") : (dark ? "text-gray-300" : "text-gray-700")}`}
                      >
                        <span className="text-base">{lang.flag}</span>
                        <span className="font-medium">{lang.label}</span>
                        {language === lang.code && (
                          <svg className="w-4 h-4 ml-auto text-green-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <DarkModeToggle />

            {/* Notification bell */}
            <div className="relative">
              <button 
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className={`relative p-2 rounded-lg ${dark ? "text-gray-400 hover:bg-gray-700" : "text-gray-500 hover:bg-gray-100"}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>
              
              {notificationsOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setNotificationsOpen(false)} />
                  <div className={`absolute right-0 mt-2 w-80 rounded-xl shadow-lg z-50 overflow-hidden ${dark ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"}`}>
                    <div className={`px-4 py-3 border-b flex items-center justify-between ${dark ? "border-gray-700" : "border-gray-100"}`}>
                      <h3 className={`text-sm font-semibold ${dark ? "text-gray-100" : "text-gray-900"}`}>Notifications</h3>
                      {unreadCount > 0 && (
                        <button
                          onClick={() => setNotifications(prev => prev.map(n => ({ ...n, read: true })))}
                          className="text-xs text-green-600 hover:text-green-700 font-medium"
                        >
                          Mark all read
                        </button>
                      )}
                    </div>
                    <div className={`max-h-80 overflow-y-auto divide-y ${dark ? "divide-gray-700" : "divide-gray-50"}`}>
                      {notifications.map((notif) => (
                        <div
                          key={notif.id}
                          onClick={() => {
                            setNotifications(prev => prev.map(n => n.id === notif.id ? { ...n, read: true } : n));
                          }}
                          className={`px-4 py-3 cursor-pointer transition ${dark ? "hover:bg-gray-700" : "hover:bg-gray-50"} ${!notif.read ? (dark ? "bg-green-900/20" : "bg-green-50/50") : ""}`}
                        >
                          <div className="flex items-start gap-3">
                            <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${!notif.read ? "bg-green-500" : "bg-transparent"}`} />
                            <div className="min-w-0">
                              <p className={`text-sm ${!notif.read ? "font-semibold" : "font-medium"} ${dark ? "text-gray-100" : (!notif.read ? "text-gray-900" : "text-gray-700")}`}>
                                {notif.title}
                              </p>
                              <p className={`text-xs mt-0.5 line-clamp-2 ${dark ? "text-gray-400" : "text-gray-500"}`}>{notif.message}</p>
                              <p className={`text-xs mt-1 ${dark ? "text-gray-500" : "text-gray-400"}`}>{notif.time}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className={`px-4 py-2.5 border-t text-center ${dark ? "border-gray-700" : "border-gray-100"}`}>
                      <button className="text-xs font-medium text-green-600 hover:text-green-700">View all notifications</button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* User dropdown */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={`flex items-center gap-2 p-1.5 rounded-lg transition ${dark ? "hover:bg-gray-700" : "hover:bg-gray-100"}`}
              >
                <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                  {profile?.full_name?.charAt(0)?.toUpperCase() || user.email?.charAt(0)?.toUpperCase() || "U"}
                </div>
                <span className={`hidden md:block text-sm font-medium ${dark ? "text-gray-200" : "text-gray-700"}`}>
                  {profile?.full_name || user.email?.split("@")[0] || "User"}
                </span>
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {dropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
                  <div className={`absolute right-0 mt-2 w-56 rounded-xl shadow-lg py-2 z-50 ${dark ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"}`}>
                    <div className={`px-4 py-2 border-b ${dark ? "border-gray-700" : "border-gray-100"}`}>
                      <p className={`text-sm font-medium ${dark ? "text-gray-100" : "text-gray-900"}`}>{profile?.full_name || "User"}</p>
                      <p className={`text-xs ${dark ? "text-gray-400" : "text-gray-500"}`}>{user.email}</p>
                    </div>
                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        router.push("/dashboard/settings");
                      }}
                      className={`w-full text-left px-4 py-2 text-sm flex items-center gap-2 ${dark ? "text-gray-300 hover:bg-gray-700" : "text-gray-700 hover:bg-gray-50"}`}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {t("settings.title")}
                    </button>
                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        handleLogout();
                      }}
                      className={`w-full text-left px-4 py-2 text-sm flex items-center gap-2 ${dark ? "text-red-400 hover:bg-red-900/20" : "text-red-600 hover:bg-red-50"}`}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      {t("nav.signOut")}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-6">
          <ErrorBoundary>
            {children}
          </ErrorBoundary>
        </main>
      </div>
    </div>
    <ChatBot role={role} />
    </UserContext.Provider>
  );
}

export default function DashboardLayout({ children }) {
  return (
    <ToastProvider>
      <LanguageProvider>
        <DarkModeProvider>
          <DashboardShell>{children}</DashboardShell>
        </DarkModeProvider>
      </LanguageProvider>
    </ToastProvider>
  );
}
