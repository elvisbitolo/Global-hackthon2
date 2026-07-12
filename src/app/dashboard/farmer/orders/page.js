"use client";

import { useState, useEffect, useContext } from "react";
import { createClient } from "@/lib/supabase/client";
import { UserContext } from "@/app/dashboard/layout";
import {
  ChevronDown,
  ChevronUp,
  Info,
  Filter,
  Package,
} from "lucide-react";
import BackButton from "@/components/BackButton";

const sampleOrders = [
  {
    id: "ORD-2847",
    buyer: "Buyer #4821",
    crop: "Tomatoes",
    quantity: "100 kg",
    amount: "$60",
    status: "pending",
    date: "Jul 12, 2026",
    notes: "Buyer has confirmed availability. Awaiting delivery scheduling.",
    timeline: [
      { step: "Order Placed", time: "Jul 12, 10:30 AM", done: true },
      { step: "Admin Review", time: "Pending", done: false },
      { step: "Matched", time: "—", done: false },
      { step: "In Transit", time: "—", done: false },
      { step: "Delivered", time: "—", done: false },
    ],
  },
  {
    id: "ORD-2843",
    buyer: "Buyer #3290",
    crop: "Avocados",
    quantity: "50 kg",
    amount: "$40",
    status: "matched",
    date: "Jul 11, 2026",
    notes: "Delivery to be coordinated through admin. Pickup from Nyeri depot.",
    timeline: [
      { step: "Order Placed", time: "Jul 11, 09:15 AM", done: true },
      { step: "Admin Review", time: "Jul 11, 11:00 AM", done: true },
      { step: "Matched", time: "Jul 11, 02:45 PM", done: true },
      { step: "In Transit", time: "—", done: false },
      { step: "Delivered", time: "—", done: false },
    ],
  },
  {
    id: "ORD-2830",
    buyer: "Buyer #5102",
    crop: "Kale",
    quantity: "30 bunches",
    amount: "$9",
    status: "delivered",
    date: "Jul 10, 2026",
    notes: "Successfully delivered. Payment processed. Buyer left positive feedback.",
    timeline: [
      { step: "Order Placed", time: "Jul 10, 08:00 AM", done: true },
      { step: "Admin Review", time: "Jul 10, 09:30 AM", done: true },
      { step: "Matched", time: "Jul 10, 11:15 AM", done: true },
      { step: "In Transit", time: "Jul 10, 02:00 PM", done: true },
      { step: "Delivered", time: "Jul 10, 05:30 PM", done: true },
    ],
  },
  {
    id: "ORD-2818",
    buyer: "Buyer #7744",
    crop: "Maize",
    quantity: "200 kg",
    amount: "$90",
    status: "in_transit",
    date: "Jul 9, 2026",
    notes: "In transit via certified logistics partner. ETA: Jul 13.",
    timeline: [
      { step: "Order Placed", time: "Jul 9, 10:00 AM", done: true },
      { step: "Admin Review", time: "Jul 9, 11:30 AM", done: true },
      { step: "Matched", time: "Jul 9, 03:00 PM", done: true },
      { step: "In Transit", time: "Jul 11, 08:00 AM", done: true },
      { step: "Delivered", time: "—", done: false },
    ],
  },
  {
    id: "ORD-2805",
    buyer: "Buyer #1983",
    crop: "Beans",
    quantity: "80 kg",
    amount: "$44",
    status: "pending",
    date: "Jul 8, 2026",
    notes: "Order under admin review. Awaiting quality verification.",
    timeline: [
      { step: "Order Placed", time: "Jul 8, 02:15 PM", done: true },
      { step: "Admin Review", time: "In progress", done: false },
      { step: "Matched", time: "—", done: false },
      { step: "In Transit", time: "—", done: false },
      { step: "Delivered", time: "—", done: false },
    ],
  },
];

const statusStyles = {
  pending: "bg-amber-100 text-amber-700",
  matched: "bg-blue-100 text-blue-700",
  in_transit: "bg-purple-100 text-purple-700",
  delivered: "bg-green-100 text-green-700",
  disputed: "bg-red-100 text-red-700",
};

const statusLabels = {
  pending: "Pending",
  matched: "Matched",
  in_transit: "In Transit",
  delivered: "Delivered",
  disputed: "Disputed",
};

const filterOptions = ["All", "Pending", "Matched", "In Transit", "Delivered"];

function SkeletonOrder() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 animate-pulse">
      <div className="flex items-center gap-4">
        <div className="h-5 bg-gray-200 rounded w-24" />
        <div className="h-5 bg-gray-200 rounded w-20" />
        <div className="h-5 bg-gray-200 rounded w-24 hidden sm:block" />
        <div className="h-6 bg-gray-200 rounded-full w-20 ml-auto" />
      </div>
    </div>
  );
}

export default function FarmerOrders() {
  const { user } = useContext(UserContext);
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const supabase = createClient();
        const { data } = await supabase
          .from("orders")
          .select("*")
          .eq("farmer_id", user?.id)
          .order("created_at", { ascending: false });

        if (data && data.length > 0) {
          setOrders(data);
        } else {
          setOrders(sampleOrders);
        }
      } catch {
        setOrders(sampleOrders);
      }
      setLoading(false);
    }

    if (user) fetchOrders();
  }, [user]);

  // Realtime subscription for order updates
  useEffect(() => {
    if (!user) return;
    const supabase = createClient();
    const channel = supabase
      .channel("farmer-orders")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "orders", filter: `farmer_id=eq.${user.id}` },
        (payload) => {
          setOrders((prev) => {
            if (payload.eventType === "INSERT") return [payload.new, ...prev];
            if (payload.eventType === "UPDATE") {
              return prev.map((o) => (o.id === payload.new.id ? { ...o, ...payload.new } : o));
            }
            if (payload.eventType === "DELETE") {
              return prev.filter((o) => o.id !== payload.old.id);
            }
            return prev;
          });
        }
      )
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [user]);

  const filtered = orders.filter(
    (o) => filter === "All" || statusLabels[o.status] === filter
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <BackButton href="/dashboard/farmer" />
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Orders</h1>
          <p className="text-sm text-gray-500 mt-1">Track and manage your orders</p>
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-green-500 transition appearance-none"
          >
            {filterOptions.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Admin Note */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-amber-800">Communication Policy</p>
          <p className="text-sm text-amber-700 mt-0.5">
            All communication goes through the admin. You will be notified of updates regarding your orders.
          </p>
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-3">
        {loading ? (
          [...Array(5)].map((_, i) => <SkeletonOrder key={i} />)
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-gray-700">No orders found</h3>
            <p className="text-sm text-gray-500 mt-1">
              {filter !== "All" ? "No orders with this status" : "Orders from buyers will appear here"}
            </p>
          </div>
        ) : (
          filtered.map((order) => {
            const isExpanded = expanded === order.id;
            return (
              <div
                key={order.id}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-sm transition"
              >
                {/* Order Row */}
                <button
                  onClick={() => setExpanded(isExpanded ? null : order.id)}
                  className="w-full flex items-center gap-3 sm:gap-4 p-4 text-left"
                >
                  <span className="font-mono text-sm text-gray-500 w-24 shrink-0">{order.id}</span>
                  <span className="text-sm font-medium text-gray-900 w-24 shrink-0">{order.crop}</span>
                  <span className="text-xs text-gray-500 hidden sm:block w-28 shrink-0">{order.buyer}</span>
                  <span className="text-sm font-semibold text-gray-900 hidden sm:block w-28 shrink-0">{order.amount}</span>
                  <span className="text-xs text-gray-400 hidden md:block">{order.date}</span>
                  <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyles[order.status]} ml-auto`}>
                    {statusLabels[order.status]}
                  </span>
                  <div className="ml-2 text-gray-400">
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="border-t border-gray-100 p-4 bg-gray-50/50 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Crop</span>
                        <p className="font-medium text-gray-900">{order.crop}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Quantity</span>
                        <p className="font-medium text-gray-900">{order.quantity}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Total Amount</span>
                        <p className="font-bold text-green-700">{order.amount}</p>
                      </div>
                    </div>

                    {order.notes && (
                      <div className="bg-white rounded-lg border border-gray-200 p-3">
                        <p className="text-xs font-semibold text-gray-500 mb-1">Admin Notes</p>
                        <p className="text-sm text-gray-700">{order.notes}</p>
                      </div>
                    )}

                    {/* Timeline */}
                    <div>
                      <p className="text-xs font-semibold text-gray-500 mb-3">Delivery Timeline</p>
                      <div className="flex items-center gap-0 overflow-x-auto pb-2">
                        {order.timeline.map((step, i) => (
                          <div key={i} className="flex items-center shrink-0">
                            <div className="flex flex-col items-center">
                              <div
                                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                  step.done
                                    ? "bg-green-500 border-green-500"
                                    : "bg-white border-gray-300"
                                }`}
                              >
                                {step.done && (
                                  <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                  </svg>
                                )}
                              </div>
                              <span className="text-[10px] font-medium text-gray-600 mt-1.5 whitespace-nowrap">{step.step}</span>
                              <span className="text-[10px] text-gray-400 whitespace-nowrap">{step.time}</span>
                            </div>
                            {i < order.timeline.length - 1 && (
                              <div
                                className={`w-12 sm:w-16 h-0.5 mx-1 mt-[-18px] ${
                                  step.done ? "bg-green-500" : "bg-gray-200"
                                }`}
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
