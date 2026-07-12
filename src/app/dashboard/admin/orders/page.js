"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import BackButton from "@/components/BackButton";

const sampleOrders = [
  { id: "ORD-142", buyer: "Fresh Foods Ltd", buyerId: "B2847", farmer: null, farmerId: null, crop: "Tomatoes", qty: "500 kg", amount: "$750", status: "pending", date: "2026-07-12", notes: "Organic preferred" },
  { id: "ORD-141", buyer: "GreenMart", buyerId: "B2901", farmer: "James Mwangi", farmerId: "F1203", crop: "Avocados", qty: "200 kg", amount: "$600", status: "approved", date: "2026-07-11", notes: "" },
  { id: "ORD-140", buyer: "City Harvest Co", buyerId: "B2856", farmer: "Grace Wanjiku", farmerId: "F1187", crop: "Kale (Collard Greens)", qty: "100 kg", amount: "$150", status: "in_transit", date: "2026-07-10", notes: "" },
  { id: "ORD-139", buyer: "Hotel Supplies KE", buyerId: "B2879", farmer: "Peter Ochieng", farmerId: "F1156", crop: "Mangoes", qty: "300 kg", amount: "$450", status: "completed", date: "2026-07-09", notes: "" },
  { id: "ORD-138", buyer: "Fresh Foods Ltd", buyerId: "B2847", farmer: "James Mwangi", farmerId: "F1203", crop: "Bananas", qty: "150 kg", amount: "$225", status: "completed", date: "2026-07-08", notes: "" },
  { id: "ORD-137", buyer: "GreenMart", buyerId: "B2901", farmer: "Mary Akinyi", farmerId: "F1210", crop: "Passion Fruit", qty: "80 kg", amount: "$240", status: "disputed", date: "2026-07-07", notes: "Quality issue reported" },
  { id: "ORD-136", buyer: "City Harvest Co", buyerId: "B2856", farmer: null, farmerId: null, crop: "Cabbage", qty: "400 kg", amount: "$400", status: "pending", date: "2026-07-06", notes: "" },
  { id: "ORD-135", buyer: "Hotel Supplies KE", buyerId: "B2879", farmer: "Grace Wanjiku", farmerId: "F1187", crop: "Tomatoes", qty: "250 kg", amount: "$375", status: "completed", date: "2026-07-05", notes: "" },
];

const sampleFarmers = [
  { id: "F1203", name: "James Mwangi", crop: "Avocados", rating: 4.8, location: "Highland Region", distance: "45 km", price: "$2.80/kg", reliability: "98%" },
  { id: "F1187", name: "Grace Wanjiku", crop: "Tomatoes", rating: 4.6, location: "Central Province", distance: "32 km", price: "$1.40/kg", reliability: "95%" },
  { id: "F1156", name: "Peter Ochieng", crop: "Mangoes", rating: 4.4, location: "Eastern District", distance: "68 km", price: "$1.50/kg", reliability: "92%" },
];

const statusConfig = {
  pending: { label: "Pending", color: "bg-yellow-100 text-yellow-700" },
  approved: { label: "Approved", color: "bg-blue-100 text-blue-700" },
  in_transit: { label: "In Transit", color: "bg-purple-100 text-purple-700" },
  completed: { label: "Completed", color: "bg-green-100 text-green-700" },
  disputed: { label: "Disputed", color: "bg-red-100 text-red-700" },
  cancelled: { label: "Cancelled", color: "bg-gray-100 text-gray-700" },
};

const statusCounts = {
  total: sampleOrders.length,
  pending: sampleOrders.filter((o) => o.status === "pending").length,
  active: sampleOrders.filter((o) => ["approved", "in_transit"].includes(o.status)).length,
  completed: sampleOrders.filter((o) => o.status === "completed").length,
};

export default function AdminOrdersPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [orders] = useState(sampleOrders);
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showAssignModal, setShowAssignModal] = useState(null);
  const supabase = createClient();

  useEffect(() => {
    async function load() {
      try {
        await supabase.from("orders").select("id").limit(1);
        setLoading(false);
      } catch {
        setLoading(false);
      }
    }
    load();
  }, [supabase]);

  const filteredOrders = orders.filter((order) => {
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    const matchesSearch = searchQuery === "" ||
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.buyer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.crop.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (order.farmer && order.farmer.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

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

  if (error) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <p className="text-red-600 font-medium">Failed to load orders</p>
          <p className="text-gray-500 text-sm mt-1">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <BackButton href="/dashboard/admin" />
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Order Management</h1>
        <p className="text-gray-500 text-sm mt-1">Mediate all buyer-farmer communication and order fulfillment</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total Orders", value: statusCounts.total, bg: "bg-gray-50" },
          { label: "Pending", value: statusCounts.pending, bg: "bg-yellow-50" },
          { label: "Active", value: statusCounts.active, bg: "bg-blue-50" },
          { label: "Completed", value: statusCounts.completed, bg: "bg-green-50" },
        ].map((stat) => (
          <div key={stat.label} className={`${stat.bg} rounded-xl p-4 text-center`}>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search by Order ID, buyer, farmer, crop..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-green-500 transition"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {["all", "pending", "approved", "in_transit", "completed", "disputed"].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition ${
                statusFilter === s
                  ? "bg-green-600 text-white"
                  : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              {s === "all" ? "All" : statusConfig[s]?.label || s}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 font-medium text-gray-600">Order ID</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600 hidden md:table-cell">Buyer</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600 hidden lg:table-cell">Farmer</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Crop</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600 hidden sm:table-cell">Qty</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600 hidden sm:table-cell">Amount</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Status</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600 hidden lg:table-cell">Date</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-medium text-gray-900">{order.id}</td>
                  <td className="px-4 py-3 text-gray-600 hidden md:table-cell">{order.buyer}</td>
                  <td className="px-4 py-3 text-gray-600 hidden lg:table-cell">
                    {order.farmer || <span className="text-gray-400 italic">Unassigned</span>}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{order.crop}</td>
                  <td className="px-4 py-3 text-gray-600 hidden sm:table-cell">{order.qty}</td>
                  <td className="px-4 py-3 text-gray-600 hidden sm:table-cell">{order.amount}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusConfig[order.status]?.color}`}>
                      {statusConfig[order.status]?.label}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 hidden lg:table-cell">{order.date}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="text-green-600 hover:text-green-700 text-xs font-medium px-2 py-1 rounded hover:bg-green-50 transition"
                      >
                        View
                      </button>
                      {order.status === "pending" && !order.farmer && (
                        <button
                          onClick={() => setShowAssignModal(order)}
                          className="text-blue-600 hover:text-blue-700 text-xs font-medium px-2 py-1 rounded hover:bg-blue-50 transition"
                        >
                          Assign
                        </button>
                      )}
                      {order.status === "pending" && (
                        <button className="text-emerald-600 hover:text-emerald-700 text-xs font-medium px-2 py-1 rounded hover:bg-emerald-50 transition">
                          Approve
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredOrders.length === 0 && (
          <div className="py-12 text-center text-gray-500">
            <p className="text-sm">No orders match your filters</p>
          </div>
        )}
      </div>

      {/* Assign Farmer Modal */}
      {showAssignModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setShowAssignModal(null)}>
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[80vh] overflow-y-auto shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Assign Farmer</h3>
                  <p className="text-sm text-gray-500 mt-1">AI-recommended farmers for {showAssignModal.id} ({showAssignModal.crop})</p>
                </div>
                <button onClick={() => setShowAssignModal(null)} className="p-2 rounded-lg hover:bg-gray-100 transition">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="p-4 space-y-3">
              {sampleFarmers.map((farmer) => (
                <div key={farmer.id} className="border border-gray-200 rounded-xl p-4 hover:border-green-300 hover:bg-green-50/50 transition-all cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-gray-900">{farmer.name}</p>
                      <p className="text-sm text-gray-500">{farmer.location} · {farmer.distance}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1">
                        <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-sm font-medium text-gray-700">{farmer.rating}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{farmer.reliability} reliable</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                    <div className="flex gap-2">
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">{farmer.crop}</span>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">{farmer.price}</span>
                    </div>
                    <button className="text-xs font-medium text-green-600 hover:text-green-700 px-3 py-1.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
                      Assign Farmer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Order Detail Slide-In Panel */}
      {selectedOrder && (
        <>
          <div className="fixed inset-0 bg-black/30 z-40" onClick={() => setSelectedOrder(null)} />
          <div className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-white z-50 shadow-2xl overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">{selectedOrder.id} Details</h3>
              <button onClick={() => setSelectedOrder(null)} className="p-2 rounded-lg hover:bg-gray-100 transition">
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6 space-y-6">
              {/* Status */}
              <div className="flex items-center gap-2">
                <span className={`text-xs px-3 py-1.5 rounded-full font-medium ${statusConfig[selectedOrder.status]?.color}`}>
                  {statusConfig[selectedOrder.status]?.label}
                </span>
                <span className="text-sm text-gray-500">{selectedOrder.date}</span>
              </div>

              {/* Order Info */}
              <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                <h4 className="text-sm font-medium text-gray-900">Order Information</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-gray-500">Crop</p>
                    <p className="font-medium text-gray-900">{selectedOrder.crop}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Quantity</p>
                    <p className="font-medium text-gray-900">{selectedOrder.qty}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Total Amount</p>
                    <p className="font-medium text-gray-900">{selectedOrder.amount}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Platform Fee</p>
                    <p className="font-medium text-gray-900">$ {(parseInt(selectedOrder.amount.replace(/[^0-9]/g, "")) * 0.05).toLocaleString()}</p>
                  </div>
                </div>
              </div>

              {/* Buyer Request */}
              <div className="bg-blue-50 rounded-xl p-4 space-y-2">
                <h4 className="text-sm font-medium text-blue-900">Buyer Request</h4>
                <div className="text-sm">
                  <p className="text-blue-800"><span className="font-medium">{selectedOrder.buyer}</span> ({selectedOrder.buyerId})</p>
                  {selectedOrder.notes && <p className="text-blue-700 mt-1">Note: {selectedOrder.notes}</p>}
                </div>
              </div>

              {/* Matched Farmer */}
              {selectedOrder.farmer ? (
                <div className="bg-green-50 rounded-xl p-4 space-y-2">
                  <h4 className="text-sm font-medium text-green-900">Matched Farmer</h4>
                  <div className="text-sm">
                    <p className="text-green-800"><span className="font-medium">{selectedOrder.farmer}</span> ({selectedOrder.farmerId})</p>
                  </div>
                </div>
              ) : (
                <div className="bg-amber-50 rounded-xl p-4">
                  <p className="text-sm text-amber-800 font-medium">No farmer assigned yet</p>
                  <p className="text-xs text-amber-600 mt-1">AI matching is analyzing available farmers</p>
                </div>
              )}

              {/* AI Pricing */}
              <div className="bg-purple-50 rounded-xl p-4 space-y-2">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  <h4 className="text-sm font-medium text-purple-900">AI Pricing Analysis</h4>
                </div>
                <div className="text-sm space-y-1">
                  <p className="text-purple-800">Market avg: <span className="font-medium">$1.40/kg</span></p>
                  <p className="text-purple-800">This order: <span className="font-medium">$1.50/kg</span></p>
                  <p className="text-green-700 font-medium">+7% above market — Fair pricing</p>
                </div>
              </div>

              {/* Admin Actions */}
              <div className="space-y-2">
                <button className="w-full py-2.5 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition text-sm">
                  Approve Order
                </button>
                <button className="w-full py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition text-sm">
                  Reject Order
                </button>
                <button className="w-full py-2.5 bg-white border border-red-200 text-red-600 rounded-xl font-medium hover:bg-red-50 transition text-sm">
                  Escalate to Dispute
                </button>
              </div>

              <p className="text-xs text-gray-400 text-center">Admin mediates all buyer-farmer communication</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
