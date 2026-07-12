"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import BackButton from "@/components/BackButton";

const sampleUsers = [
  { id: "U001", name: "James Mwangi", email: "james.mwangi@email.com", role: "farmer", status: "active", joined: "2026-01-15", lastActive: "2 hrs ago", location: "Highland Region", crops: ["Avocados", "Mangoes"], rating: 4.8, completedOrders: 34, totalEarned: "$4,800", phone: "+1 (555) 123-4567" },
  { id: "U002", name: "Grace Wanjiku", email: "grace.w@email.com", role: "farmer", status: "active", joined: "2026-02-03", lastActive: "1 hr ago", location: "Central Province", crops: ["Tomatoes", "Kale"], rating: 4.6, completedOrders: 28, totalEarned: "$3,500", phone: "+1 (555) 234-5678" },
  { id: "U003", name: "Peter Ochieng", email: "peter.o@email.com", role: "farmer", status: "active", joined: "2026-02-20", lastActive: "5 hrs ago", location: "Eastern District", crops: ["Mangoes", "Passion Fruit"], rating: 4.4, completedOrders: 19, totalEarned: "$2,250", phone: "+1 (555) 345-6789" },
  { id: "U004", name: "Mary Akinyi", email: "mary.a@email.com", role: "farmer", status: "suspended", joined: "2026-03-10", lastActive: "2 days ago", location: "Lakeside City", crops: ["Passion Fruit"], rating: 3.9, completedOrders: 8, totalEarned: "$960", phone: "+1 (555) 456-7890" },
  { id: "U005", name: "David Kipchoge", email: "david.k@email.com", role: "farmer", status: "active", joined: "2026-04-01", lastActive: "30 min ago", location: "Western Region", crops: ["Tea", "Avocados"], rating: 4.7, completedOrders: 12, totalEarned: "$1,800", phone: "+1 (555) 567-8901" },
  { id: "U006", name: "Fresh Foods Ltd", email: "orders@freshfoods.com", role: "buyer", status: "active", joined: "2026-01-20", lastActive: "3 hrs ago", location: "Metro Area", crops: [], rating: 4.9, completedOrders: 42, totalSpend: "$12,500", phone: "+1 (555) 678-9012" },
  { id: "U007", name: "GreenMart", email: "procurement@greenmart.com", role: "buyer", status: "active", joined: "2026-02-14", lastActive: "1 hr ago", location: "Metro Area", crops: [], rating: 4.7, completedOrders: 31, totalSpend: "$8,900", phone: "+1 (555) 789-0123" },
  { id: "U008", name: "City Harvest Co", email: "buy@cityharvest.com", role: "buyer", status: "active", joined: "2026-03-05", lastActive: "6 hrs ago", location: "Coastal City", crops: [], rating: 4.5, completedOrders: 18, totalSpend: "$5,400", phone: "+1 (555) 890-1234" },
  { id: "U009", name: "Hotel Supplies KE", email: "info@hotelsupplies.com", role: "buyer", status: "active", joined: "2026-03-22", lastActive: "12 hrs ago", location: "Metro Area", crops: [], rating: 4.3, completedOrders: 15, totalSpend: "$4,200", phone: "+1 (555) 901-2345" },
  { id: "U010", name: "Admin User", email: "admin@aipatanisho.com", role: "admin", status: "active", joined: "2025-12-01", lastActive: "Now", location: "Metro Area", crops: [], rating: 0, completedOrders: 0, totalSpend: "", phone: "+1 (555) 000-0000" },
];

const activityLogs = [
  { action: "Placed order #139", time: "2 days ago" },
  { action: "Left 5-star review for Farmer #1203", time: "3 days ago" },
  { action: "Updated delivery address", time: "5 days ago" },
  { action: "Registered account", time: "2 weeks ago" },
  { action: "Uploaded KYC documents", time: "2 weeks ago" },
];

const userCounts = {
  total: sampleUsers.length,
  farmers: sampleUsers.filter((u) => u.role === "farmer").length,
  buyers: sampleUsers.filter((u) => u.role === "buyer").length,
  admins: sampleUsers.filter((u) => u.role === "admin").length,
};

const roleTabs = ["all", "farmer", "buyer", "admin"];

export default function AdminUsersPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [users] = useState(sampleUsers);
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const supabase = createClient();

  useEffect(() => {
    async function load() {
      try {
        await supabase.from("PROFILE").select("id").limit(1);
        setLoading(false);
      } catch {
        setLoading(false);
      }
    }
    load();
  }, [supabase]);

  const filteredUsers = users.filter((user) => {
    const matchesTab = activeTab === "all" || user.role === activeTab;
    const matchesSearch = searchQuery === "" ||
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Loading users...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <p className="text-red-600 font-medium">Failed to load users</p>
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
        <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
        <p className="text-gray-500 text-sm mt-1">Manage platform users and accounts</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total Users", value: userCounts.total, color: "bg-gray-50" },
          { label: "Farmers", value: userCounts.farmers, color: "bg-green-50" },
          { label: "Buyers", value: userCounts.buyers, color: "bg-blue-50" },
          { label: "Admins", value: userCounts.admins, color: "bg-purple-50" },
        ].map((stat) => (
          <div key={stat.label} className={`${stat.color} rounded-xl p-4 text-center`}>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs + Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
          {roleTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition ${
                activeTab === tab
                  ? "bg-green-600 text-white shadow-sm"
                  : "text-gray-600 hover:bg-gray-200"
              }`}
            >
              {tab === "all" ? "All" : tab.charAt(0).toUpperCase() + tab.slice(1) + "s"}
            </button>
          ))}
        </div>
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-green-500 transition"
          />
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 font-medium text-gray-600">Name</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600 hidden sm:table-cell">Email</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Role</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Status</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600 hidden lg:table-cell">Joined</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600 hidden lg:table-cell">Last Active</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-medium flex-shrink-0 ${
                        user.role === "farmer" ? "bg-green-600" : user.role === "buyer" ? "bg-blue-600" : "bg-purple-600"
                      }`}>
                        {user.name.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-gray-900 truncate">{user.name}</p>
                        <p className="text-xs text-gray-500 truncate sm:hidden">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-500 hidden sm:table-cell">{user.email}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                      user.role === "farmer" ? "bg-green-100 text-green-700" :
                      user.role === "buyer" ? "bg-blue-100 text-blue-700" :
                      "bg-purple-100 text-purple-700"
                    }`}>
                      {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <div className={`w-2 h-2 rounded-full ${user.status === "active" ? "bg-green-500" : "bg-red-500"}`} />
                      <span className={`text-xs font-medium ${user.status === "active" ? "text-green-700" : "text-red-700"}`}>
                        {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-500 hidden lg:table-cell">{user.joined}</td>
                  <td className="px-4 py-3 text-gray-500 hidden lg:table-cell">{user.lastActive}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setSelectedUser(user)}
                        className="text-green-600 hover:text-green-700 text-xs font-medium px-2 py-1 rounded hover:bg-green-50 transition"
                      >
                        View
                      </button>
                      {user.status === "active" ? (
                        <button className="text-red-600 hover:text-red-700 text-xs font-medium px-2 py-1 rounded hover:bg-red-50 transition">
                          Suspend
                        </button>
                      ) : (
                        <button className="text-emerald-600 hover:text-emerald-700 text-xs font-medium px-2 py-1 rounded hover:bg-emerald-50 transition">
                          Activate
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredUsers.length === 0 && (
          <div className="py-12 text-center text-gray-500">
            <p className="text-sm">No users match your filters</p>
          </div>
        )}
      </div>

      {/* User Detail Slide-In Panel */}
      {selectedUser && (
        <>
          <div className="fixed inset-0 bg-black/30 z-40" onClick={() => setSelectedUser(null)} />
          <div className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-white z-50 shadow-2xl overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between z-10">
              <h3 className="font-semibold text-gray-900">User Profile</h3>
              <button onClick={() => setSelectedUser(null)} className="p-2 rounded-lg hover:bg-gray-100 transition">
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6 space-y-6">
              {/* User Header */}
              <div className="flex items-center gap-4">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold ${
                  selectedUser.role === "farmer" ? "bg-green-600" : selectedUser.role === "buyer" ? "bg-blue-600" : "bg-purple-600"
                }`}>
                  {selectedUser.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">{selectedUser.name}</h4>
                  <p className="text-sm text-gray-500">{selectedUser.email}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      selectedUser.role === "farmer" ? "bg-green-100 text-green-700" :
                      selectedUser.role === "buyer" ? "bg-blue-100 text-blue-700" :
                      "bg-purple-100 text-purple-700"
                    }`}>
                      {selectedUser.role.charAt(0).toUpperCase() + selectedUser.role.slice(1)}
                    </span>
                    <div className={`flex items-center gap-1 text-xs font-medium ${selectedUser.status === "active" ? "text-green-700" : "text-red-700"}`}>
                      <div className={`w-2 h-2 rounded-full ${selectedUser.status === "active" ? "bg-green-500" : "bg-red-500"}`} />
                      {selectedUser.status.charAt(0).toUpperCase() + selectedUser.status.slice(1)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Info Grid */}
              <div className="bg-gray-50 rounded-xl p-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-gray-500">Phone</p>
                  <p className="font-medium text-gray-900">{selectedUser.phone}</p>
                </div>
                <div>
                  <p className="text-gray-500">Location</p>
                  <p className="font-medium text-gray-900">{selectedUser.location}</p>
                </div>
                <div>
                  <p className="text-gray-500">Joined</p>
                  <p className="font-medium text-gray-900">{selectedUser.joined}</p>
                </div>
                <div>
                  <p className="text-gray-500">Last Active</p>
                  <p className="font-medium text-gray-900">{selectedUser.lastActive}</p>
                </div>
              </div>

              {/* Role-specific info */}
              {selectedUser.role === "farmer" && (
                <div className="space-y-4">
                  <div className="bg-green-50 rounded-xl p-4 space-y-3">
                    <h4 className="text-sm font-medium text-green-900">Farmer Details</h4>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-green-700">Rating</p>
                        <div className="flex items-center gap-1">
                          <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          <span className="font-medium text-green-900">{selectedUser.rating}</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-green-700">Completed Orders</p>
                        <p className="font-medium text-green-900">{selectedUser.completedOrders}</p>
                      </div>
                      <div>
                        <p className="text-green-700">Total Earned</p>
                        <p className="font-medium text-green-900">{selectedUser.totalEarned}</p>
                      </div>
                    </div>
                  </div>
                  {selectedUser.crops?.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {selectedUser.crops.map((crop) => (
                        <span key={crop} className="text-xs bg-green-100 text-green-700 px-2.5 py-1 rounded-full font-medium">{crop}</span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {selectedUser.role === "buyer" && (
                <div className="bg-blue-50 rounded-xl p-4 space-y-3">
                  <h4 className="text-sm font-medium text-blue-900">Buyer Details</h4>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-blue-700">Completed Orders</p>
                      <p className="font-medium text-blue-900">{selectedUser.completedOrders}</p>
                    </div>
                    <div>
                      <p className="text-blue-700">Total Spend</p>
                      <p className="font-medium text-blue-900">{selectedUser.totalSpend}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Activity Log */}
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-gray-900">Recent Activity</h4>
                <div className="space-y-2">
                  {activityLogs.map((log, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm">
                      <div className="w-2 h-2 rounded-full bg-gray-300 flex-shrink-0" />
                      <p className="text-gray-600 flex-1">{log.action}</p>
                      <span className="text-xs text-gray-400 whitespace-nowrap">{log.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                {selectedUser.status === "active" ? (
                  <button className="flex-1 py-2.5 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition text-sm">
                    Suspend User
                  </button>
                ) : (
                  <button className="flex-1 py-2.5 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition text-sm">
                    Activate User
                  </button>
                )}
                <button className="flex-1 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition text-sm">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
