"use client";

import { useState, useEffect, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import BackButton from "@/components/BackButton";

const sampleConversations = [
  {
    id: "CONV-001",
    participants: [
      { name: "Fresh Foods Ltd", role: "buyer", color: "bg-blue-600" },
      { name: "James Mwangi", role: "farmer", color: "bg-amber-500" },
    ],
    orderId: "ORD-137",
    subject: "Quality Dispute - Passion Fruit",
    unread: 2,
    lastMessage: "Comparing pre-shipment and received photos. Will update both parties.",
    lastTime: "10 min ago",
    messages: [
      { id: 1, sender: "Fresh Foods Ltd", role: "buyer", text: "The passion fruit I received were not the quality shown in the listing. Many were overripe and damaged.", time: "Yesterday 2:30 PM" },
      { id: 2, sender: "Admin", role: "admin", text: "We're reviewing the AI grading report for this batch. Please hold while we investigate.", time: "Yesterday 3:15 PM" },
      { id: 3, sender: "James Mwangi", role: "farmer", text: "I uploaded photos before shipping, AI grade was A. The fruit was in perfect condition when dispatched.", time: "Yesterday 4:00 PM" },
      { id: 4, sender: "Admin", role: "admin", text: "Comparing pre-shipment and received photos. Will update both parties.", time: "Today 9:00 AM" },
    ],
  },
  {
    id: "CONV-002",
    participants: [
      { name: "GreenMart", role: "buyer", color: "bg-blue-600" },
      { name: "Grace Wanjiku", role: "farmer", color: "bg-amber-500" },
    ],
    orderId: "ORD-140",
    subject: "Delivery Schedule Inquiry",
    unread: 0,
    lastMessage: "Delivery confirmed for tomorrow between 8-10 AM.",
    lastTime: "2 hrs ago",
    messages: [
      { id: 1, sender: "GreenMart", role: "buyer", text: "Can we confirm the delivery time for Order #140? We need the kale by noon.", time: "Yesterday 11:00 AM" },
      { id: 2, sender: "Admin", role: "admin", text: "Contacting farmer for delivery schedule update.", time: "Yesterday 11:30 AM" },
      { id: 3, sender: "Grace Wanjiku", role: "farmer", text: "I can deliver tomorrow morning. Leaving farm at 6 AM.", time: "Yesterday 1:00 PM" },
      { id: 4, sender: "Admin", role: "admin", text: "Delivery confirmed for tomorrow between 8-10 AM.", time: "Yesterday 1:45 PM" },
    ],
  },
  {
    id: "CONV-003",
    participants: [
      { name: "City Harvest Co", role: "buyer", color: "bg-blue-600" },
      { name: "Peter Ochieng", role: "farmer", color: "bg-amber-500" },
    ],
    orderId: "ORD-139",
    subject: "Order Completion Confirmation",
    unread: 0,
    lastMessage: "Order marked as delivered. Awaiting buyer confirmation.",
    lastTime: "1 day ago",
    messages: [
      { id: 1, sender: "Peter Ochieng", role: "farmer", text: "Mangoes delivered to City Harvest warehouse. 300 kg confirmed.", time: "2 days ago" },
      { id: 2, sender: "Admin", role: "admin", text: "Order marked as delivered. Awaiting buyer confirmation.", time: "2 days ago" },
    ],
  },
  {
    id: "CONV-004",
    participants: [
      { name: "Hotel Supplies KE", role: "buyer", color: "bg-blue-600" },
      { name: "Mary Akinyi", role: "farmer", color: "bg-amber-500" },
    ],
    orderId: "ORD-135",
    subject: "Payment Delay Issue",
    unread: 1,
    lastMessage: "Payment processing will be completed within 24 hours.",
    lastTime: "3 hrs ago",
    messages: [
      { id: 1, sender: "Hotel Supplies KE", role: "buyer", text: "We haven't received the payment confirmation for Order #135. When will it be processed?", time: "Today 7:00 AM" },
      { id: 2, sender: "Admin", role: "admin", text: "Payment processing will be completed within 24 hours.", time: "Today 8:00 AM" },
    ],
  },
  {
    id: "CONV-005",
    participants: [
      { name: "Fresh Foods Ltd", role: "buyer", color: "bg-blue-600" },
      { name: "David Kipchoge", role: "farmer", color: "bg-amber-500" },
    ],
    orderId: "ORD-141",
    subject: "New Order Discussion",
    unread: 0,
    lastMessage: "Both parties have agreed on the terms. Order approved.",
    lastTime: "5 hrs ago",
    messages: [
      { id: 1, sender: "Fresh Foods Ltd", role: "buyer", text: "Interested in bulk avocado order. Can you supply 500kg weekly?", time: "Today 6:00 AM" },
      { id: 2, sender: "Admin", role: "admin", text: "Connecting with farmer David Kipchoge who has avocado listings.", time: "Today 6:30 AM" },
      { id: 3, sender: "David Kipchoge", role: "farmer", text: "Yes, I can supply 500kg weekly at $2.80/kg. Delivery every Monday.", time: "Today 7:30 AM" },
      { id: 4, sender: "Admin", role: "admin", text: "Both parties have agreed on the terms. Order approved.", time: "Today 8:30 AM" },
    ],
  },
];

export default function AdminMessagesPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [conversations] = useState(sampleConversations);
  const [selectedConv, setSelectedConv] = useState(null);
  const [newMessage, setNewMessage] = useState("");
  const [mobileView, setMobileView] = useState("list");
  const messagesEndRef = useRef(null);
  const supabase = createClient();

  const unreadCount = conversations.reduce((sum, c) => sum + c.unread, 0);

  useEffect(() => {
    async function load() {
      try {
        await supabase.from("conversations").select("id").limit(1);
        setLoading(false);
      } catch {
        setLoading(false);
      }
    }
    load();
  }, [supabase]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [selectedConv]);

  // Realtime subscription for new messages
  useEffect(() => {
    const channel = supabase
      .channel("admin-messages")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "messages" },
        (payload) => {
          setSelectedConv((prev) => {
            if (!prev) return prev;
            return {
              ...prev,
              messages: [...prev.messages, { ...payload.new, id: payload.new.id, sender: payload.new.sender_role, text: payload.new.content, time: "Just now" }],
            };
          });
        }
      )
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [supabase]);

  const handleSelectConv = (conv) => {
    setSelectedConv(conv);
    setMobileView("chat");
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConv) return;
    const msg = {
      id: selectedConv.messages.length + 1,
      sender: "Admin",
      role: "admin",
      text: newMessage.trim(),
      time: "Just now",
    };
    setSelectedConv({
      ...selectedConv,
      messages: [...selectedConv.messages, msg],
    });
    setNewMessage("");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Loading messages...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <p className="text-red-600 font-medium">Failed to load messages</p>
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
        <h1 className="text-2xl font-bold text-gray-900">Message Center</h1>
        <p className="text-gray-500 text-sm mt-1">
          Mediate buyer-farmer communication
          {unreadCount > 0 && (
            <span className="ml-2 text-red-600 font-medium">({unreadCount} unread)</span>
          )}
        </p>
      </div>

      {/* Chat Container */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden" style={{ height: "calc(100vh - 220px)", minHeight: "500px" }}>
        <div className="flex h-full">
          {/* Conversation List */}
          <div className={`${mobileView === "list" ? "flex" : "hidden"} md:flex flex-col w-full md:w-80 lg:w-96 border-r border-gray-200`}>
            <div className="p-3 border-b border-gray-200">
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search conversations..."
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-green-500 transition"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {conversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => handleSelectConv(conv)}
                  className={`w-full text-left p-4 border-b border-gray-100 hover:bg-gray-50 transition ${
                    selectedConv?.id === conv.id ? "bg-green-50 border-l-2 border-l-green-600" : ""
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex -space-x-2 flex-shrink-0">
                      {conv.participants.map((p, i) => (
                        <div key={i} className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-white ${p.color}`}>
                          {p.name.charAt(0)}
                        </div>
                      ))}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-900 truncate">{conv.subject}</p>
                        {conv.unread > 0 && (
                          <span className="w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center font-medium flex-shrink-0">
                            {conv.unread}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">{conv.participants.map((p) => p.name).join(" & ")}</p>
                      <p className="text-xs text-gray-400 truncate mt-1">{conv.lastMessage}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{conv.lastTime}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Chat View */}
          <div className={`${mobileView === "chat" ? "flex" : "hidden"} md:flex flex-col flex-1 min-w-0`}>
            {selectedConv ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-200 flex items-center gap-3">
                  <button
                    onClick={() => setMobileView("list")}
                    className="md:hidden p-1.5 rounded-lg hover:bg-gray-100 transition"
                  >
                    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <div className="flex -space-x-1">
                    {selectedConv.participants.map((p, i) => (
                      <div key={i} className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-white ${p.color}`}>
                        {p.name.charAt(0)}
                      </div>
                    ))}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{selectedConv.subject}</p>
                    <p className="text-xs text-gray-500">{selectedConv.orderId} · {selectedConv.participants.map((p) => p.name).join(" & ")}</p>
                  </div>
                  <div className="ml-auto">
                    <span className="text-xs bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full font-medium">Mediation</span>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {selectedConv.messages.map((msg) => (
                    <div key={msg.id} className={`flex flex-col ${msg.role === "admin" ? "items-end" : "items-start"}`}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                          msg.role === "admin" ? "bg-green-100 text-green-700" :
                          msg.role === "buyer" ? "bg-blue-100 text-blue-700" :
                          "bg-amber-100 text-amber-700"
                        }`}>
                          {msg.role === "admin" ? "Admin" : msg.role === "buyer" ? "Buyer" : "Farmer"} · {msg.sender}
                        </span>
                        <span className="text-xs text-gray-400">{msg.time}</span>
                      </div>
                      <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
                        msg.role === "admin"
                          ? "bg-green-600 text-white rounded-br-md"
                          : msg.role === "buyer"
                          ? "bg-blue-100 text-blue-900 rounded-bl-md"
                          : "bg-amber-100 text-amber-900 rounded-bl-md"
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-4 border-t border-gray-200 bg-gray-50">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Type a message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                      className="flex-1 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 transition"
                    />
                    <button
                      onClick={handleSendMessage}
                      disabled={!newMessage.trim()}
                      className="px-4 py-2.5 bg-green-600 text-white rounded-xl font-medium text-sm hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Send as Admin
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <svg className="w-12 h-12 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <p className="text-sm">Select a conversation to view messages</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
