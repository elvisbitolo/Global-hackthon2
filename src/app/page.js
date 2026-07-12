"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

const MARKET_DATA = [
  { crop: "Tomatoes", price: "$0.60/kg", change: "+12%", up: true },
  { crop: "Avocados", price: "$0.80/kg", change: "-5%", up: false },
  { crop: "Maize", price: "$0.45/kg", change: "+3%", up: true },
  { crop: "Kale", price: "$0.30/bunch", change: "+8%", up: true },
  { crop: "Beans", price: "$0.55/kg", change: "-2%", up: false },
  { crop: "Potatoes", price: "$0.40/kg", change: "+6%", up: true },
  { crop: "Onions", price: "$0.50/kg", change: "+1%", up: true },
  { crop: "Carrots", price: "$0.35/kg", change: "-3%", up: false },
];

const FEATURES = [
  {
    title: "AI Crop Grading",
    description:
      "Photograph your harvest and get an instant quality grade. Our system analyzes color, size, freshness, and defects — giving buyers confidence and farmers fair prices.",
    stat: "94%",
    statLabel: "accuracy",
  },
  {
    title: "Smart Pricing Engine",
    description:
      "Pricing that adapts to real market conditions. Seasonal demand, quality grade, bulk volume, and location all factor into a fair price — no more middleman markups.",
    stat: "30%",
    statLabel: "less exploitation",
  },
  {
    title: "Farmer-Buyer Matching",
    description:
      "Our algorithm scores farmers on price, quality history, reliability, and proximity. Buyers get matched to the best suppliers — not just the nearest ones.",
    stat: "500+",
    statLabel: "farmers connected",
  },
  {
    title: "Demand Forecasting",
    description:
      "Six-month demand curves built from seasonal patterns and market trends. Plan your harvest or procurement schedule with data, not guesswork.",
    stat: "6mo",
    statLabel: "forecast horizon",
  },
];

const FARMER_STEPS = [
  {
    num: 1,
    title: "List your crops",
    desc: "Add photos, set quantity, mark your location. Takes two minutes.",
  },
  {
    num: 2,
    title: "AI grades and prices",
    description: undefined,
    desc: "Automatic quality grading and fair market pricing — no negotiation needed.",
  },
  {
    num: 3,
    title: "Get matched",
    desc: "Verified buyers see your listing and send offers within hours.",
  },
];

const BUYER_STEPS = [
  {
    num: 1,
    title: "Post what you need",
    desc: "Crop type, quantity, delivery location, budget. Done.",
  },
  {
    num: 2,
    title: "AI finds the best farmers",
    desc: "Matching on quality, price, reliability, and distance from your delivery point.",
  },
  {
    num: 3,
    title: "Order with escrow",
    desc: "Payment held securely until delivery is confirmed. Both sides protected.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "I was losing 40% of my income to middlemen. Now I sell directly at fair prices. The AI grading gives buyers confidence, so I don't have to haggle anymore.",
    name: "James M.",
    role: "Farmer — East Africa",
    initial: "J",
  },
  {
    quote:
      "We source vegetables daily for our restaurants. The demand forecasting helps us plan procurement perfectly — we've cut waste by half since switching.",
    name: "Fresh Foods Ltd",
    role: "Buyer — Urban Market",
    initial: "F",
  },
  {
    quote:
      "The smart pricing tool showed me I was undercharging for my avocados by 30%. I'm not a tech person, but this platform actually makes sense.",
    name: "Grace W.",
    role: "Farmer — Central Highlands",
    initial: "G",
  },
];

const NAV_LINKS = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "For Farmers", href: "#for-farmers" },
  { label: "For Buyers", href: "#for-buyers" },
  { label: "About", href: "#about" },
];

function useCountUp(end, duration = 2000, startOnView = true) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    if (!startOnView) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = Date.now();
          const tick = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration, startOnView]);

  return { count, ref };
}

function StatCard({ value, suffix, label }) {
  const numericValue = parseInt(value.replace(/[^0-9]/g, ""), 10);
  const { count, ref } = useCountUp(numericValue, 2000);
  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl sm:text-5xl font-extrabold text-white tabular-nums">
        {count.toLocaleString()}
        {suffix || value.replace(/[0-9]/g, "")}
      </div>
      <div className="mt-2 text-green-100 text-sm sm:text-base font-medium uppercase tracking-wider">
        {label}
      </div>
    </div>
  );
}

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* ── NAVBAR ── */}
      <nav
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 backdrop-blur-lg shadow-lg shadow-green-900/5 border-b border-gray-100"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-18">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl sm:text-2xl">
              <span className="text-2xl sm:text-3xl">🌾</span>
              <span className="text-green-700">
                AI Patanisho
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-sm font-medium text-slate-600 hover:text-green-700 transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/auth/login"
                className="px-4 py-2 text-sm font-semibold text-green-700 border border-green-200 rounded-full hover:bg-green-50 transition-colors"
              >
                Login
              </Link>
              <Link
                href="/auth/signup"
                className="px-5 py-2 text-sm font-semibold text-white bg-green-600 rounded-full hover:bg-green-700 shadow-lg shadow-green-600/25 transition-all hover:shadow-green-600/40"
              >
                Sign Up
              </Link>
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden transition-all duration-300 overflow-hidden ${
            mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white/95 backdrop-blur-lg border-t border-gray-100 px-4 pb-4 pt-2 space-y-1">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 text-sm font-medium text-slate-600 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors"
              >
                {l.label}
              </a>
            ))}
            <div className="flex gap-3 pt-3">
              <Link
                href="/auth/login"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center px-4 py-2.5 text-sm font-semibold text-green-700 border border-green-200 rounded-full hover:bg-green-50 transition-colors"
              >
                Login
              </Link>
              <Link
                href="/auth/signup"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center px-4 py-2.5 text-sm font-semibold text-white bg-green-600 rounded-full hover:bg-green-700 transition-colors"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-green-700 via-green-800 to-green-900 overflow-hidden pt-16">
        {/* Decorative blobs */}
        <div className="absolute top-16 left-4 w-72 h-72 bg-green-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-8 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />

        {/* Hand-drawn decorative element */}
        <svg className="absolute top-24 right-12 w-40 h-40 text-white/5 hidden lg:block" viewBox="0 0 200 200" fill="none">
          <path d="M30 170 C50 30, 170 20, 160 160" stroke="currentColor" strokeWidth="2" strokeDasharray="8 6" />
          <path d="M60 180 C80 50, 180 40, 170 170" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 8" />
          <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="1" strokeDasharray="6 4" />
        </svg>

        {/* Wavy bottom */}
        <svg className="absolute bottom-0 left-0 w-full h-24 text-white/10" viewBox="0 0 1440 100" preserveAspectRatio="none">
          <path d="M0,60 C240,20 480,80 720,50 C960,20 1200,70 1440,40 L1440,100 L0,100 Z" fill="currentColor" />
        </svg>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-green-100 text-sm font-medium mb-8">
                AI-powered agricultural marketplace
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
                Where Fair Trade{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 text-amber-400">
                    Meets Intelligence
                  </span>
                  <svg className="absolute -bottom-2 left-0 w-full h-4 text-amber-400/40" viewBox="0 0 200 12" preserveAspectRatio="none">
                    <path d="M2 8 C40 2, 80 10, 120 5 C140 3, 170 7, 198 4" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-green-100/90 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                AI Patanisho eliminates middleman exploitation by using
                smart pricing, crop grading, and intelligent matching to
                connect farmers directly with buyers worldwide.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="/auth/signup?role=farmer"
                  className="group inline-flex items-center justify-center gap-3 px-8 py-4 text-base font-bold text-green-900 bg-amber-400 rounded-[1.2rem] hover:bg-amber-300 shadow-xl shadow-amber-500/25 transition-all hover:shadow-amber-500/40 hover:-translate-y-0.5"
                >
                  I&apos;m a Farmer
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
                <Link
                  href="/auth/signup?role=buyer"
                  className="group inline-flex items-center justify-center gap-3 px-7 py-4 text-base font-bold text-white bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-[1rem] hover:bg-white/20 transition-all hover:-translate-y-0.5"
                >
                  I&apos;m a Buyer
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Right — AI stats panel */}
            <div className="relative hidden lg:flex items-center justify-center">
              <div className="w-80 space-y-4">
                {/* Central stat block */}
                <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center">
                  <div className="text-5xl font-extrabold text-white">94%</div>
                  <div className="text-green-200 text-sm mt-1">AI grading accuracy</div>
                  <div className="mt-3 h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-400 rounded-full" style={{ width: "94%" }} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4 text-center">
                    <div className="text-2xl font-bold text-white">500+</div>
                    <div className="text-green-200 text-xs mt-1">Farmers</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4 text-center">
                    <div className="text-2xl font-bold text-white">200+</div>
                    <div className="text-green-200 text-xs mt-1">Buyers</div>
                  </div>
                </div>

                <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-green-200">Tomatoes</span>
                    <span className="text-white font-semibold">$0.60/kg</span>
                    <span className="text-green-400 text-xs font-medium">+12%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-2">
                    <span className="text-green-200">Avocados</span>
                    <span className="text-white font-semibold">$0.80/kg</span>
                    <span className="text-red-400 text-xs font-medium">-5%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-2">
                    <span className="text-green-200">Maize</span>
                    <span className="text-white font-semibold">$0.45/kg</span>
                    <span className="text-green-400 text-xs font-medium">+3%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── LIVE MARKET PULSE ── */}
      <section className="relative -mt-1 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="flex-shrink-0 inline-flex items-center gap-2 px-3 py-1 bg-red-50 text-red-600 text-xs font-bold uppercase tracking-wider rounded-full">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              Live
            </span>
            <div className="overflow-hidden relative flex-1">
              <div
                className="flex gap-8 whitespace-nowrap"
                style={{
                  animation: "scroll-ticker 30s linear infinite",
                }}
              >
                {[...MARKET_DATA, ...MARKET_DATA].map((item, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-600"
                  >
                    <span className="font-bold text-slate-800">
                      {item.crop}
                    </span>
                    {item.price}
                    <span
                      className={
                        item.up
                          ? "text-green-600 font-semibold"
                          : "text-red-500 font-semibold"
                      }
                    >
                      {item.up ? "↑" : "↓"} {item.change}
                    </span>
                    <span className="text-slate-300">|</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <style>{`
          @keyframes scroll-ticker {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </section>

      {/* ── AI CAPABILITIES ── */}
      <section id="about" className="py-20 sm:py-28 bg-slate-50 relative">
        <svg className="absolute top-0 left-0 w-full h-12 text-slate-50" viewBox="0 0 1440 50" preserveAspectRatio="none">
          <path d="M0,30 C360,0 720,50 1080,20 C1260,8 1380,25 1440,15 L1440,0 L0,0 Z" fill="currentColor" />
        </svg>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">
              Intelligence Built Into{" "}
              <span className="text-green-600">Every Decision</span>
            </h2>
            <p className="mt-5 text-lg text-slate-500 leading-relaxed">
              Not just a marketplace — every feature is powered by AI that
              learns from agricultural data to give you better
              prices, better matches, and better outcomes.
            </p>
          </div>

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-100 hover:shadow-lg transition-shadow duration-300 group"
              >
                <div className="text-3xl font-extrabold text-green-600 mb-3">
                  {f.stat}
                </div>
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
                  {f.statLabel}
                </div>
                <h3 className="text-lg font-bold text-slate-900">{f.title}</h3>
                <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">
              How It <span className="text-green-600">Works</span>
            </h2>
            <p className="mt-5 text-lg text-slate-500">
              Three steps to a fairer, smarter marketplace.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Farmers */}
            <div
              id="for-farmers"
              className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 sm:p-10 border border-green-100"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                  F
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  For Farmers
                </h3>
              </div>
              <div className="space-y-6">
                {FARMER_STEPS.map((s) => (
                  <div key={s.num} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                      {s.num}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{s.title}</h4>
                      <p className="mt-1 text-sm text-slate-500">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Buyers */}
            <div
              id="for-buyers"
              className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-8 sm:p-10 border border-amber-100"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                  B
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  For Buyers
                </h3>
              </div>
              <div className="space-y-6">
                {BUYER_STEPS.map((s) => (
                  <div key={s.num} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-amber-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                      {s.num}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{s.title}</h4>
                      <p className="mt-1 text-sm text-slate-500">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-20 sm:py-28 bg-gradient-to-br from-green-700 via-green-800 to-green-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              Trusted by Farmers &amp; Buyers
            </h2>
            <p className="mt-4 text-lg text-green-100/80">
              Numbers that speak for themselves
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            <StatCard value="500" suffix="+" label="Farmers" />
            <StatCard value="200" suffix="+" label="Buyers" />
            <StatCard value="10000" suffix="+" label="Kg Traded" />
            <StatCard value="94" suffix="%" label="AI Accuracy" />
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 sm:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">
              What Our Users <span className="text-green-600">Say</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-100 hover:shadow-lg transition-shadow duration-300"
              >
                <svg className="w-8 h-8 text-green-200 mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151C7.563 6.068 6 8.789 6 11h4v10H0z" />
                </svg>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                  {t.quote}
                </p>
                <div className="mt-6 flex items-center gap-3 pt-4 border-t border-slate-100">
                  <div className="w-11 h-11 bg-green-100 rounded-full flex items-center justify-center text-sm font-bold text-green-700">
                    {t.initial}
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 text-sm">
                      {t.name}
                    </div>
                    <div className="text-xs text-slate-400">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 sm:py-28 bg-gradient-to-r from-green-600 via-green-700 to-green-800 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/5 rounded-full" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-amber-400/10 rounded-full" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
            Ready to Trade <span className="text-amber-400">Smarter</span>?
          </h2>
          <p className="mt-5 text-lg text-green-100/90 max-w-2xl mx-auto">
            Join hundreds of farmers and buyers already getting fair
            prices and quality produce through smart market tools. Free to start.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/auth/signup?role=farmer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-amber-400 text-green-900 font-bold rounded-2xl hover:bg-amber-300 shadow-xl shadow-amber-500/25 transition-all hover:shadow-amber-500/40 hover:-translate-y-0.5 text-sm"
            >
              Start as Farmer
            </Link>
            <Link
              href="/auth/signup?role=buyer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/20 text-white font-bold rounded-2xl hover:bg-white/20 transition-all hover:-translate-y-0.5 text-sm"
            >
              Start as Buyer
            </Link>
          </div>

          <p className="mt-4 text-xs text-green-200/60">
            No credit card required. Start trading in minutes.
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-slate-900 text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
            {/* Brand */}
            <div className="lg:col-span-2">
              <Link
                href="/"
                className="flex items-center gap-2 font-bold text-xl text-white mb-4"
              >
                <span className="text-2xl">🌾</span>
                <span className="text-green-400">AI Patanisho</span>
              </Link>
              <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                A global agricultural marketplace connecting
                farmers directly with buyers. Fair pricing and crop grading
                through smart market tools and intelligent matching.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2.5">
                {["Home", "About", "Features", "Pricing"].map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-slate-400 hover:text-green-400 transition-colors"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* For Farmers */}
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
                For Farmers
              </h4>
              <ul className="space-y-2.5">
                {["List Crops", "AI Grading", "Market Trends", "Pricing"].map(
                  (l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-sm text-slate-400 hover:text-green-400 transition-colors"
                      >
                        {l}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* For Buyers */}
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
                For Buyers
              </h4>
              <ul className="space-y-2.5">
                {["Search Produce", "Place Orders", "Demand Forecast", "Quality Reports"].map(
                  (l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-sm text-slate-400 hover:text-green-400 transition-colors"
                      >
                        {l}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div className="mt-12 pt-8 border-t border-slate-800 grid sm:grid-cols-3 gap-6">
            <a
              href="mailto:hello@aipatanisho.com"
              className="flex items-center gap-3 text-sm text-slate-400 hover:text-green-400 transition-colors"
            >
              hello@aipatanisho.com
            </a>
            <a
              href="tel:1-800-FARM-AI"
              className="flex items-center gap-3 text-sm text-slate-400 hover:text-green-400 transition-colors"
            >
              1-800-327-624
            </a>
            <div className="flex items-center gap-3 text-sm text-slate-400">
              Global Marketplace — Connecting Farmers & Buyers Worldwide
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>
              © 2026 AI Patanisho. Built at Developers Institute
              AI Patanisho | Global AI Hackathon 2026
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-green-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-green-400 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
