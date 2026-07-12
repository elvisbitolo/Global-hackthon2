import { calculatePrice, getMarketTrends } from "./pricing";
import { generateForecast } from "./forecast";

export function generateFarmerRecommendations(farmerProfile, listings, orders) {
  const recs = [];
  const trends = getMarketTrends();
  const month = new Date().getMonth() + 1;

  if (!listings || listings.length === 0) {
    recs.push({
      type: "action",
      priority: "high",
      title: "Create Your First Listing",
      description: "You have no active listings. Start selling by adding your crops to the marketplace.",
      icon: "Package",
    });
  }

  const farmerCrops = farmerProfile?.crops || ["maize", "tomatoes"];
  for (const crop of farmerCrops) {
    const trend = trends.find((t) => t.crop === crop);
    if (trend && trend.changePercent > 8) {
      recs.push({
        type: "market",
        priority: "high",
        title: `${crop.charAt(0).toUpperCase() + crop.slice(1)} Prices Rising`,
        description: `${crop} prices are up ${trend.changePercent}% this month. Consider listing more stock now.`,
        icon: "TrendingUp",
      });
    }
  }

  const completedOrders = (orders || []).filter((o) => o.status === "delivered");
  const pendingOrders = (orders || []).filter((o) => o.status === "pending" || o.status === "matched");
  if (pendingOrders.length > 3) {
    recs.push({
      type: "order",
      priority: "medium",
      title: `${pendingOrders.length} Orders Awaiting Action`,
      description: "You have pending orders that need your attention. Check your order queue.",
      icon: "Clock",
    });
  }

  if (completedOrders.length > 0) {
    const avgRating =
      completedOrders.reduce((sum, o) => sum + (o.farmerRating || 4), 0) /
      completedOrders.length;
    if (avgRating < 4) {
      recs.push({
        type: "quality",
        priority: "medium",
        title: "Improve Quality Score",
        description: `Your average rating is ${avgRating.toFixed(1)}/5. Focus on quality consistency to attract more buyers.`,
        icon: "Star",
      });
    }
  }

  for (const crop of farmerCrops) {
    const forecast = generateForecast(crop, 3);
    const peakMonth = forecast.summary.peakMonth;
    recs.push({
      type: "planning",
      priority: "low",
      title: `Plan Ahead: ${crop.charAt(0).toUpperCase() + crop.slice(1)}`,
      description: `Peak demand for ${crop} is in ${peakMonth}. Start preparing 2-3 months ahead.`,
      icon: "Calendar",
    });
  }

  return recs.sort((a, b) => {
    const prio = { high: 0, medium: 1, low: 2 };
    return prio[a.priority] - prio[b.priority];
  });
}

export function generateBuyerRecommendations(buyerProfile, orders) {
  const recs = [];
  const trends = getMarketTrends();

  const frequentCrops = buyerProfile?.frequentCrops || ["tomatoes", "kale"];
  for (const crop of frequentCrops) {
    const trend = trends.find((t) => t.crop === crop);
    if (trend && trend.changePercent < -8) {
      recs.push({
        type: "opportunity",
        priority: "high",
        title: `${crop.charAt(0).toUpperCase() + crop.slice(1)} Prices Dropping`,
        description: `${crop} prices dropped ${Math.abs(trend.changePercent)}%. Great time to increase orders.`,
        icon: "TrendingDown",
      });
    }
  }

  const activeOrders = (orders || []).filter(
    (o) => o.status === "in_transit" || o.status === "matched"
  );
  if (activeOrders.length > 0) {
    recs.push({
      type: "logistics",
      priority: "medium",
      title: `${activeOrders.length} Active Deliveries`,
      description: "Track your incoming deliveries and prepare for quality inspection upon arrival.",
      icon: "Truck",
    });
  }

  recs.push({
    type: "forecast",
    priority: "medium",
    title: "Weekly Demand Forecast Available",
    description: "AI has generated your personalized demand forecast for the next 4 weeks. Review recommended order quantities.",
    icon: "BarChart3",
  });

  return recs.sort((a, b) => {
    const prio = { high: 0, medium: 1, low: 2 };
    return prio[a.priority] - prio[b.priority];
  });
}

export function generateAdminRecommendations(orders, users, disputes) {
  const recs = [];

  const pendingOrders = (orders || []).filter((o) => o.status === "pending");
  if (pendingOrders.length > 0) {
    recs.push({
      type: "action",
      priority: "high",
      title: `${pendingOrders.length} Orders Pending Review`,
      description: "Orders awaiting admin approval. Review and assign to matching farmers.",
      icon: "ClipboardList",
    });
  }

  const openDisputes = (disputes || []).filter((d) => d.status === "open");
  if (openDisputes.length > 0) {
    recs.push({
      type: "dispute",
      priority: "high",
      title: `${openDisputes.length} Open Disputes`,
      description: "Active disputes require mediation. Review evidence and resolve promptly.",
      icon: "AlertTriangle",
    });
  }

  const newUsers = (users || []).filter((u) => {
    const created = new Date(u.created_at);
    const dayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    return created > dayAgo;
  });
  if (newUsers.length > 0) {
    recs.push({
      type: "growth",
      priority: "low",
      title: `${newUsers.length} New Users Today`,
      description: "Platform is growing. Ensure smooth onboarding experience.",
      icon: "UserPlus",
    });
  }

  return recs.sort((a, b) => {
    const prio = { high: 0, medium: 1, low: 2 };
    return prio[a.priority] - prio[b.priority];
  });
}
