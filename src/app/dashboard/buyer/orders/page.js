"use client";

import { useState, useEffect, useContext } from "react";
import { createClient } from "@/lib/supabase/client";
import { UserContext } from "@/app/dashboard/layout";
import {
  Package,
  Plus,
  ChevronDown,
  ChevronUp,
  Clock,
  CheckCircle2,
  Truck,
  AlertCircle,
  X,
  Send,
  Shield,
  MapPin,
  FileText,
} from "lucide-react";
import BackButton from "@/components/BackButton";

const sampleOrders = [
  {
    id: "ORD-2847",
    crop: "Tomatoes",
    quantity: "500 kg",
    farmer: "Farmer #4821",
    amount: "$375",
    status: "In Transit",
    date: "Jul 10, 2026",
    adminStatus: "Verified",
    paymentStatus: "Escrow Held",
    timeline: [
      { step: "Order Placed", date: "Jul 10, 09:15 AM", done: true },
      { step: "Admin Verified", date: "Jul 10, 11:30 AM", done: true },
      { step: "Farmer Confirmed", date: "Jul 10, 02:45 PM", done: true },
      { step: "In Transit", date: "Jul 11, 08:00 AM", done: true },
      { step: "Delivered", date: "Pending", done: false },
    ],
    adminNotes: "Quality check passed at Farming Hub. Delivery estimated Jul 13.",
  },
  {
    id: "ORD-2831",
    crop: "Collard Greens",
    quantity: "200 kg",
    farmer: "Farmer #3192",
    amount: "$120",
    status: "Delivered",
    date: "Jul 8, 2026",
    adminStatus: "Completed",
    paymentStatus: "Released",
    timeline: [
      { step: "Order Placed", date: "Jul 8, 10:00 AM", done: true },
      { step: "Admin Verified", date: "Jul 8, 12:15 PM", done: true },
      { step: "Farmer Confirmed", date: "Jul 8, 03:00 PM", done: true },
      { step: "In Transit", date: "Jul 9, 07:30 AM", done: true },
      { step: "Delivered", date: "Jul 9, 02:00 PM", done: true },
    ],
    adminNotes: "Delivered in excellent condition. Buyer confirmed receipt.",
  },
  {
    id: "ORD-2819",
    crop: "Onions",
    quantity: "300 kg",
    farmer: "Farmer #5567",
    amount: "$240",
    status: "Confirmed",
    date: "Jul 6, 2026",
    adminStatus: "Under Review",
    paymentStatus: "Pending",
    timeline: [
      { step: "Order Placed", date: "Jul 6, 11:00 AM", done: true },
      { step: "Admin Verified", date: "Jul 6, 04:00 PM", done: true },
      { step: "Farmer Confirmed", date: "Pending", done: false },
      { step: "In Transit", date: "Pending", done: false },
      { step: "Delivered", date: "Pending", done: false },
    ],
    adminNotes: "Farmer confirming availability. Expected confirmation within 24hrs.",
  },
  {
    id: "ORD-2805",
    crop: "Avocados",
    quantity: "150 kg",
    farmer: "Farmer #2241",
    amount: "$225",
    status: "Pending",
    date: "Jul 5, 2026",
    adminStatus: "Pending Admin",
    paymentStatus: "Not Processed",
    timeline: [
      { step: "Order Placed", date: "Jul 5, 03:30 PM", done: true },
      { step: "Admin Verified", date: "Pending", done: false },
      { step: "Farmer Confirmed", date: "Pending", done: false },
      { step: "In Transit", date: "Pending", done: false },
      { step: "Delivered", date: "Pending", done: false },
    ],
    adminNotes: "Awaiting admin review. High priority due to perishable nature.",
  },
  {
    id: "ORD-2798",
    crop: "Cabbage",
    quantity: "400 kg",
    farmer: "Farmer #6083",
    amount: "$160",
    status: "Delivered",
    date: "Jul 3, 2026",
    adminStatus: "Completed",
    paymentStatus: "Released",
    timeline: [
      { step: "Order Placed", date: "Jul 3, 08:00 AM", done: true },
      { step: "Admin Verified", date: "Jul 3, 10:30 AM", done: true },
      { step: "Farmer Confirmed", date: "Jul 3, 01:00 PM", done: true },
      { step: "In Transit", date: "Jul 4, 07:00 AM", done: true },
      { step: "Delivered", date: "Jul 4, 11:30 AM", done: true },
    ],
    adminNotes: "All items delivered and quality verified by admin team.",
  },
];

const tabs = ["All", "Pending", "Confirmed", "In Transit", "Delivered"];

const statusStyles = {
  "In Transit": { bg: "bg-blue-100", text: "text-blue-700", icon: Truck },
  Delivered: { bg: "bg-green-100", text: "text-green-700", icon: CheckCircle2 },
  Confirmed: { bg: "bg-purple-100", text: "text-purple-700", icon: CheckCircle2 },
  Pending: { bg: "bg-amber-100", text: "text-amber-700", icon: Clock },
};

const cropOptions = [
  "Tomatoes",
  "Collard Greens",
  "Onions",
  "Avocados",
  "Cabbage",
  "Maize",
  "Beans",
  "Potatoes",
  "Carrots",
  "Capsicum",
];

export default function BuyerOrdersPage() {
  const { user } = useContext(UserContext);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("All");
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [showNewOrder, setShowNewOrder] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [newOrder, setNewOrder] = useState({
    crop: "",
    quantity: "",
    quality: "Grade B (Standard)",
    maxBudget: "",
    deliveryLocation: "",
    notes: "",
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

  const filteredOrders =
    activeTab === "All"
      ? sampleOrders
      : sampleOrders.filter((o) => o.status === activeTab);

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setShowNewOrder(false);
        setNewOrder({
          crop: "",
          quantity: "",
          quality: "Grade B (Standard)",
          maxBudget: "",
          deliveryLocation: "",
          notes: "",
        });
      }, 2000);
    }, 1500);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Loading orders...</p>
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
            <Package className="w-6 h-6 text-green-600" />
            My Orders
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Track and manage your produce orders
          </p>
        </div>
        <button
          onClick={() => setShowNewOrder(true)}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors flex items-center gap-2 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          Place New Order
        </button>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
        <Shield className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <p className="text-sm text-amber-800">
          Orders are processed through our admin team for quality assurance
        </p>
      </div>

      <div className="flex gap-1 overflow-x-auto pb-1 -mx-1 px-1">
        {tabs.map((tab) => {
          const count =
            tab === "All"
              ? sampleOrders.length
              : sampleOrders.filter((o) => o.status === tab).length;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === tab
                  ? "bg-green-600 text-white"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {tab}
              <span
                className={`ml-1.5 text-xs ${
                  activeTab === tab ? "text-green-200" : "text-gray-400"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
            <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">
              No orders found for this status
            </p>
          </div>
        ) : (
          filteredOrders.map((order) => {
            const StatusIcon = statusStyles[order.status]?.icon || Clock;
            const statusStyle = statusStyles[order.status] || statusStyles.Pending;
            const isExpanded = expandedOrder === order.id;

            return (
              <div
                key={order.id}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
              >
                <button
                  onClick={() =>
                    setExpandedOrder(isExpanded ? null : order.id)
                  }
                  className="w-full px-5 py-4 flex items-center gap-4 text-left cursor-pointer"
                >
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center shrink-0">
                    <StatusIcon
                      className={`w-5 h-5 ${statusStyle.text}`}
                    />
                  </div>

                  <div className="flex-1 min-w-0 grid grid-cols-2 sm:grid-cols-5 gap-2 items-center">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        {order.id}
                      </p>
                      <p className="text-xs text-gray-400 sm:hidden">
                        {order.crop}
                      </p>
                    </div>
                    <div className="hidden sm:block">
                      <p className="text-sm text-gray-700">{order.crop}</p>
                      <p className="text-xs text-gray-400">{order.quantity}</p>
                    </div>
                    <div className="hidden sm:block">
                      <p className="text-sm text-gray-500">{order.farmer}</p>
                    </div>
                    <div className="hidden md:block">
                      <p className="text-sm font-medium text-gray-900">
                        {order.amount}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${statusStyle.bg} ${statusStyle.text}`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>

                  <div className="shrink-0">
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-5 pb-5 border-t border-gray-100 pt-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                          <Clock className="w-4 h-4 text-green-600" />
                          Order Timeline
                        </h4>
                        <div className="space-y-0">
                          {order.timeline.map((step, i) => (
                            <div key={i} className="flex gap-3">
                              <div className="flex flex-col items-center">
                                <div
                                  className={`w-3 h-3 rounded-full shrink-0 mt-1 ${
                                    step.done
                                      ? "bg-green-600"
                                      : "bg-gray-300"
                                  }`}
                                />
                                {i < order.timeline.length - 1 && (
                                  <div
                                    className={`w-0.5 flex-1 my-1 ${
                                      step.done ? "bg-green-200" : "bg-gray-200"
                                    }`}
                                  />
                                )}
                              </div>
                              <div className="pb-4">
                                <p
                                  className={`text-sm font-medium ${
                                    step.done ? "text-gray-900" : "text-gray-400"
                                  }`}
                                >
                                  {step.step}
                                </p>
                                <p className="text-xs text-gray-400">
                                  {step.date}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="bg-gray-50 rounded-lg p-4">
                          <div className="grid grid-cols-2 gap-3 text-sm">
                            <div>
                              <p className="text-gray-500">Order Date</p>
                              <p className="font-medium text-gray-900">
                                {order.date}
                              </p>
                            </div>
                            <div>
                              <p className="text-gray-500">Payment</p>
                              <p className="font-medium text-gray-900">
                                {order.paymentStatus}
                              </p>
                            </div>
                            <div>
                              <p className="text-gray-500">Admin Status</p>
                              <p className="font-medium text-gray-900">
                                {order.adminStatus}
                              </p>
                            </div>
                            <div>
                              <p className="text-gray-500">Total</p>
                              <p className="font-medium text-green-600">
                                {order.amount}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                          <div className="flex items-start gap-2">
                            <FileText className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                            <div>
                              <p className="text-xs font-semibold text-blue-800 uppercase tracking-wide mb-1">
                                Admin Notes
                              </p>
                              <p className="text-sm text-blue-700">
                                {order.adminNotes}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {showNewOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => !submitting && !submitted && setShowNewOrder(false)}
          />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Plus className="w-5 h-5 text-green-600" />
                Place New Order
              </h2>
              <button
                onClick={() => !submitting && !submitted && setShowNewOrder(false)}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            {submitted ? (
              <div className="px-6 py-12 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Order Submitted!
                </h3>
                <p className="text-sm text-gray-500">
                  Your order has been sent to our admin team for matching and
                  quality verification. You&apos;ll be notified once a farmer is
                  matched.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitOrder} className="px-6 py-5 space-y-4">
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 flex items-start gap-2">
                  <Shield className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                  <p className="text-xs text-amber-700">
                    Your order will be reviewed by our admin team who will match
                    you with the best farmer and verify quality standards.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Crop Type *
                    </label>
                    <select
                      value={newOrder.crop}
                      onChange={(e) =>
                        setNewOrder({ ...newOrder, crop: e.target.value })
                      }
                      required
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">Select crop</option>
                      {cropOptions.map((crop) => (
                        <option key={crop} value={crop}>
                          {crop}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Quantity (kg) *
                    </label>
                    <input
                      type="number"
                      min="10"
                      step="10"
                      value={newOrder.quantity}
                      onChange={(e) =>
                        setNewOrder({ ...newOrder, quantity: e.target.value })
                      }
                      required
                      placeholder="e.g. 500"
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Quality Preference
                    </label>
                    <select
                      value={newOrder.quality}
                      onChange={(e) =>
                        setNewOrder({ ...newOrder, quality: e.target.value })
                      }
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="Grade A (Premium)">Grade A (Premium)</option>
                      <option value="Grade B (Standard)">
                        Grade B (Standard)
                      </option>
                      <option value="Grade C (Basic)">Grade C (Basic)</option>
                      <option value="Any">Any Grade</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Max Budget ($/kg) *
                    </label>
                    <input
                      type="number"
                      min="10"
                      step="5"
                      value={newOrder.maxBudget}
                      onChange={(e) =>
                        setNewOrder({ ...newOrder, maxBudget: e.target.value })
                      }
                      required
                      placeholder="e.g. 80"
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Delivery Location *
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={newOrder.deliveryLocation}
                      onChange={(e) =>
                        setNewOrder({
                          ...newOrder,
                          deliveryLocation: e.target.value,
                        })
                      }
                      required
                      placeholder="e.g. your delivery address..."
                      className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Additional Notes
                  </label>
                  <textarea
                    value={newOrder.notes}
                    onChange={(e) =>
                      setNewOrder({ ...newOrder, notes: e.target.value })
                    }
                    rows={3}
                    placeholder="Special instructions, preferred delivery time, etc."
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowNewOrder(false)}
                    className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 font-medium rounded-lg text-sm hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white font-semibold px-4 py-2.5 rounded-lg text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Submit Order
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
