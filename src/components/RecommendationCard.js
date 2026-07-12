"use client";

import { TrendingUp, User, Calendar, AlertTriangle, Lightbulb, BarChart3 } from "lucide-react";

const iconMap = {
  TrendingUp,
  User,
  Calendar,
  AlertTriangle,
  Lightbulb,
  BarChart3,
};

const priorityStyles = {
  high: "border-l-red-500 bg-red-50/50",
  medium: "border-l-amber-500 bg-amber-50/50",
  low: "border-l-blue-500 bg-blue-50/50",
};

const typeBadge = {
  market: "bg-green-100 text-green-700",
  action: "bg-amber-100 text-amber-700",
  planning: "bg-blue-100 text-blue-700",
};

export default function RecommendationCard({ type, priority, title, description, icon }) {
  const IconComponent = iconMap[icon] || Lightbulb;

  return (
    <div className={`border-l-4 rounded-xl p-4 ${priorityStyles[priority]} transition hover:shadow-sm`}>
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-lg bg-white shadow-sm">
          <IconComponent className="w-5 h-5 text-green-600" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h4 className="text-sm font-semibold text-gray-900">{title}</h4>
            <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${typeBadge[type]}`}>
              {type}
            </span>
          </div>
          <p className="mt-1 text-sm text-gray-600 leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );
}
