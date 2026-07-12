const priceKeywords = [
  "price", "cost", "value", "how much", "bei", "gharama", "thamani",
  "expensive", "cheap", "affordable", "market price", "prices today",
  "wholesale", "retail", "per kg", "per bag",
];

const sellKeywords = [
  "sell", "list", "listing", "crop", "offer", "supply", "harvest",
  "uzalishaji", "kuuza", "mazao", "mazao ya", "crops for sale",
  "post", "upload", "grade", "grading",
];

const buyKeywords = [
  "buy", "order", "need", "purchase", "want", "looking for",
  "ninunua", "nunua", "mahitaji", "hitaji", "search", "find",
  "bulk", "quantity", "tonnes",
];

const weatherKeywords = [
  "weather", "season", "plant", "rain", "drought", "climate",
  "hali ya hewa", "mvua", "kupanda", "planting season",
  "when to plant", "forecast", "temperature",
];

const diseaseKeywords = [
  "disease", "sick", "pest", "leaf", "blight", "fungus", "insect",
  "ugonjwa", "wadudu", "majani", "matunda yameugua",
  "spot", "wilting", "yellow", "spots",
];

const helloKeywords = [
  "hello", "hi", "habari", "hey", "good morning", "good afternoon",
  "mambo", "sasa", "niaje", "szawa",
];

const thanksKeywords = [
  "thanks", "thank you", "asante", "sawa", "poa", "sant",
];

const helpKeywords = [
  "help", "msaada", "how", "what can you", "guide", "assist",
  "nini unaweza", "can you",
];

const messageKeywords = [
  "message", "messages", "chat", "conversation", "mediation", "meditate",
  "communicate", "talk to", "ujumbe", "ongea", "send message",
];

function matchesAny(message, keywords) {
  const lower = message.toLowerCase();
  return keywords.some((kw) => lower.includes(kw));
}

function randomPick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

const priceResponses = {
  farmer: [
    "Right now tomatoes are going for $0.80-1.20/kg in local markets, while kale/collard greens is around $0.30-0.50/bunch. Our AI pricing tool gives you real-time data — check the Market Prices section for the latest rates near you.",
    "Market prices shift daily! Currently onions are strong at $0.60-0.90/kg and potatoes around $0.40-0.60/kg. Use our pricing dashboard to see prices across different markets and find the best place to sell your harvest.",
    "Fair pricing is key to good farming profits. Today's best prices are for capsicum ($1.00-1.50/kg) and tomatoes ($0.80-1.20/kg). I can help you track price trends so you time your sales perfectly!",
  ],
  buyer: [
    "Great question! Today's wholesale prices are quite competitive — tomatoes range $0.60-0.90/kg for bulk orders, and kale/collard greens is very affordable at $0.20-0.35/bunch. Our matching system connects you directly with farmers for the freshest produce at fair prices.",
    "Prices vary by market and season. Right now the best deals are on seasonal vegetables like managu and terere. Use our search feature to compare prices across multiple farmers and find the freshest produce near you.",
    "I can help you find the best value! Current bulk prices are favorable for potatoes ($0.35-0.50/kg) and maize ($0.40-0.55/kg). Our AI matching finds farmers who can supply your exact quantity at competitive rates.",
  ],
};

const sellResponses = {
  farmer: [
    "Listing your crops on Patanisho is easy! Head to the Listings section, add photos of your produce, set your price, and our AI grading system will help verify quality. Buyers in your area will see your listing right away.",
    "Want to reach more buyers? Create a listing with good photos and accurate descriptions. Our AI grading tool can assess your produce quality automatically, which builds trust with buyers and can fetch better prices.",
    "To get the best results, list your crops with clear photos, accurate weight, and a fair price. Our platform matches you with nearby buyers, and the AI grading system helps verify your quality. Karibu — let's get your harvest sold!",
  ],
  buyer: [
    "Looking to source crops? You can search our marketplace by crop type, location, or quality grade. Our AI matching system will find farmers who meet your exact requirements and connect you directly.",
    "The easiest way to find what you need is to post a buy request. Tell us the crop, quantity, and your budget — our system matches you with the best farmers. You can also browse current listings for immediate purchases.",
  ],
};

const buyResponses = {
  farmer: [
    "As a farmer, you might be interested in buying farming inputs! Check our marketplace for seeds, fertilizers, and tools from verified suppliers. Many suppliers offer seasonal deals for our farmer community.",
    "Need farming supplies? Our marketplace includes agricultural inputs like seeds, pesticides, and equipment. You can also connect with other farmers for group buying discounts on bulk supplies.",
  ],
  buyer: [
    "Let me help you find exactly what you need! What crops are you looking for, and in what quantity? Our AI matching connects you with the best farmers who can supply fresh produce to your specifications.",
    "Searching for specific produce? Try our marketplace search — filter by crop type, location, quality grade, and price. For large orders, our matching system finds multiple farmers who can fulfill your needs quickly.",
    "I can help you source produce efficiently! Tell me what you need — whether it's 50kg of tomatoes or 2 tonnes of potatoes — and I'll guide you through our matching and ordering system.",
  ],
};

const weatherResponses = {
  farmer: [
    "Great timing to think about the season! Currently we're in a good planting window for short-season crops like beans, kale/collard greens, and tomatoes. Check our Crop Planner tool for personalized planting recommendations based on your location and soil type.",
    "The long rains are ideal for maize and beans, while the dry season is perfect for tomatoes and onions. Our Crop Planner considers your specific region's weather patterns to suggest the best crops to plant. Give it a try!",
    "Weather-smart farming is the way to go! For your area, I'd recommend checking our forecast tool for rain predictions in the next 2 weeks. This helps you plan planting, harvesting, and even market timing for the best prices.",
  ],
  buyer: [
    "Seasonal produce is always fresher and more affordable! Right now we're seeing good supply of seasonal greens and root vegetables. Want me to show you what's in season and available from local farmers?",
    "Great question! Understanding seasons helps you source the best produce. Our platform highlights seasonal availability, so you can plan your orders around peak harvest times for the freshest produce and best prices.",
  ],
};

const diseaseResponses = [
  "I'm sorry to hear about your crops! For quick diagnosis, try our Crop Disease Detection feature — just take a photo of the affected leaves or plants, and our AI will identify the disease and suggest treatment options.",
  "Crop diseases need fast action! Our disease detection tool can identify common issues like blight, leaf spot, and pest damage from a simple photo. It also recommends organic and chemical treatment options tailored to local farming conditions.",
  "Don't worry, we can help! Take a clear photo of the affected plant part and use our Disease Detection feature. It covers common crop diseases and provides both prevention tips and treatment recommendations.",
];

const helloResponses = [
  "Habari! 🌾 Welcome to Patanisho — your smart agricultural marketplace. I'm here to help with everything from market prices to crop advice. How can I assist you today?",
  "Karibu to Patanisho! 🌱 Whether you're looking to buy or sell fresh produce, check market prices, or get farming advice, I've got you covered. What would you like to know?",
  "Habari yako! 🥬 It's great to have you here. I'm your Patanisho assistant — ask me about crop prices, listing produce, finding buyers, or any farming question. Sawa?",
  "Hey there! 🌽 Welcome to Patanisho AI. I can help you navigate the marketplace, check real-time prices, or give farming tips. What's on your mind today?",
];

const thanksResponses = [
  "You're welcome! 😊 That's what I'm here for. Don't hesitate to ask if you need anything else — from market prices to farming tips, I'm always happy to help!",
  "Karibu! Happy to help anytime. If you think of more questions about the marketplace or farming, just ask. Have a productive day! 🌾",
  "Asante sana for using Patanisho! Remember, I'm here 24/7 whenever you need market info, crop advice, or help with your orders. Take care! 🙌",
  "Poa! Glad I could help. Remember, Patanisho is here to make your agricultural journey smoother. Come back anytime! 💚",
];

const helpResponses = {
  farmer: [
    "I'm here to help you succeed! Here's what I can do:\n\n• **Market Prices** — Real-time crop prices across global markets\n• **Sell Produce** — Guide you through listing your crops with AI grading\n• **Crop Planning** — Seasonal planting advice and crop recommendations\n• **Disease Detection** — Identify crop diseases from photos\n• **Weather Tips** — Farming weather forecasts and seasonal guidance\n\nJust ask me anything — habari, bei za mazao, or whatever you need!",
  ],
  buyer: [
    "Welcome! Here's how I can help you:\n\n• **Find Produce** — Search for specific crops from verified farmers\n• **Price Comparison** — Compare prices across different farmers and markets\n• **Order Tracking** — Check the status of your current orders\n• **AI Matching** — Get matched with the best farmers for your needs\n• **Bulk Orders** — Set up recurring orders with volume discounts\n\nWhat would you like to start with?",
  ],
  admin: [
    "Welcome to the admin panel! Here's what I can help with:\n\n• **User Management** — View, suspend, or reactivate farmer/buyer accounts\n• **Order Oversight** — Monitor pending orders, matched orders, and delivery status\n• **Dispute Resolution** — Review open disputes, check evidence, and propose resolutions\n• **Message Mediation** — Facilitate conversations between farmers and buyers\n• **Platform Analytics** — User growth, order volume, dispute rates\n\nWhat would you like to review?",
  ],
};

const generalResponses = [
  "That's an interesting question! While I specialize in farming and marketplace topics, I'd love to help you explore Patanisho. You can check market prices, list your crops, find buyers, or use our AI tools for grading and disease detection. What interests you most?",
  "Great question! Patanisho offers a lot — from AI-powered crop grading to real-time market pricing and smart buyer-farmer matching. Would you like me to walk you through any of these features, or do you have a specific farming question?",
  "I'm all ears! While my expertise is in agriculture and the Patanisho marketplace, I'm happy to help however I can. Try asking about market prices, crop listing, seasonal advice, or our AI grading tool. What would you like to explore?",
  "Let me help you get the most out of Patanisho! You can ask me about current market prices for any crop, how to list your produce, finding the best buyers, or even crop disease identification. Just let me know what you need!",
];

const adminGeneralResponses = [
  "That's a good question for platform management. You can check the Users dashboard for account details, Orders for transaction status, or Disputes for resolution tracking. What specific area do you need help with?",
  "For admin tasks, I can guide you on user management, order oversight, dispute resolution, and message mediation. Which area would you like to focus on?",
  "As an admin, your dashboard gives you full visibility. Check Users for account management, Orders for transaction monitoring, Disputes for conflict resolution, or Messages for buyer-farmer communication. What do you need?",
];

// Admin-specific keyword sets
const orderKeywords = ["order", "orders", "pending", "matched", "delivery", "delivered", "transit", "status", "wapi order", "order yangu"];

const userKeywords = ["user", "users", "farmer", "buyer", "account", "suspend", "activate", "profile", "mtu", "account ya"];

const disputeKeywords = ["dispute", "complaint", "conflict", "issue", "problem", "refund", "quality issue", "malalamiko", "tatizo"];

const adminOrderResponses = [
  "To review orders, go to Admin > Orders. You'll see all pending, matched, and in-transit orders. Pending orders need your review to match farmers with buyers. You can approve, reject, or flag orders for further investigation.",
  "Orders flow through several stages: Pending → Matched → Confirmed → In Transit → Delivered. Your role is to review pending orders, ensure fair matching, and monitor delivery status. Check the Orders dashboard for the full list.",
  "For order issues, check the specific order's details in the Orders section. You can add admin notes, update status, and communicate with both parties through the Messages feature if needed.",
];

const adminUserResponses = [
  "Under Users, you can view all farmer and buyer accounts. You can filter by role, status, or registration date. To suspend an account, click on the user and select Suspend — they'll lose access immediately.",
  "User management is straightforward: filter by role (Farmer/Buyer), check registration dates, and monitor activity. Suspended users can be reactivated from the same panel. All changes are logged.",
  "For new registrations, check the most recent accounts at the top. Farmers need to complete their profile with farm details and crop types. Buyers should verify their business information. You can message users directly from their profile.",
];

const adminDisputeResponses = [
  "Disputes are filed by farmers or buyers when there's a quality, quantity, or delivery issue. Go to Admin > Disputes to see open cases. Each dispute includes evidence, order details, and an AI suggestion for resolution.",
  "When reviewing a dispute, check the order details, both parties' profiles, and any uploaded evidence. The AI suggests a resolution based on similar past cases. You can accept the suggestion or propose your own resolution.",
  "To resolve a dispute: review the evidence, check order history, read both parties' statements, then propose a resolution. Options include full refund, partial refund, replacement, or mediation. Both parties are notified of your decision.",
];

const adminMessageResponses = [
  "As a mediator, you facilitate communication between farmers and buyers. Go to Admin > Messages to see active conversations. You can join any conversation to mediate, provide information, or resolve issues.",
  "Mediation messages help resolve disputes and clarify order details. You can message both parties simultaneously or individually. All messages are logged for accountability. Check the Messages dashboard for active threads.",
  "When mediating, remain neutral and gather facts from both sides. Use the order details and dispute history to inform your mediation. You can escalate to a formal dispute if needed.",
];

// processMessage handles admin role
export function processMessage(message, userRole = "farmer") {
  if (!message || typeof message !== "string") {
    return userRole === "admin"
      ? "I'm here to help with platform management. Ask about orders, users, disputes, or mediation."
      : "I'm here to help! Ask me about farming, market prices, or how to use Patanisho. Sawa?";
  }

  const trimmed = message.trim();
  if (trimmed.length === 0) {
    return userRole === "admin"
      ? "I'm here to help with platform management. Ask about orders, users, disputes, or mediation."
      : "I'm here to help! Ask me about farming, market prices, or how to use Patanisho. Sawa?";
  }

  if (matchesAny(trimmed, helloKeywords)) {
    return randomPick(helloResponses);
  }

  if (matchesAny(trimmed, thanksKeywords)) {
    return randomPick(thanksResponses);
  }

  if (matchesAny(trimmed, helpKeywords)) {
    const roleKey = userRole === "admin" ? "admin" : userRole === "buyer" ? "buyer" : "farmer";
    return randomPick(helpResponses[roleKey]);
  }

  // Admin-specific responses take priority
  if (userRole === "admin") {
    if (matchesAny(trimmed, disputeKeywords)) {
      return randomPick(adminDisputeResponses);
    }
    if (matchesAny(trimmed, orderKeywords)) {
      return randomPick(adminOrderResponses);
    }
    if (matchesAny(trimmed, userKeywords)) {
      return randomPick(adminUserResponses);
    }
    if (matchesAny(trimmed, messageKeywords)) {
      return randomPick(adminMessageResponses);
    }
    return randomPick(adminGeneralResponses);
  }

  // Farmer/buyer responses
  if (matchesAny(trimmed, diseaseKeywords)) {
    return randomPick(diseaseResponses);
  }

  if (matchesAny(trimmed, priceKeywords)) {
    const roleKey = userRole === "buyer" ? "buyer" : "farmer";
    return randomPick(priceResponses[roleKey]);
  }

  if (matchesAny(trimmed, weatherKeywords)) {
    const roleKey = userRole === "buyer" ? "buyer" : "farmer";
    return randomPick(weatherResponses[roleKey]);
  }

  if (matchesAny(trimmed, sellKeywords)) {
    const roleKey = userRole === "buyer" ? "buyer" : "farmer";
    return randomPick(sellResponses[roleKey]);
  }

  if (matchesAny(trimmed, buyKeywords)) {
    const roleKey = userRole === "buyer" ? "buyer" : "farmer";
    return randomPick(buyResponses[roleKey]);
  }

  return randomPick(generalResponses);
}

const farmerSuggestions = [
  "What's today's market price?",
  "How do I list my crops?",
  "What should I plant next month?",
  "Help me grade my produce",
  "Weather forecast for farming",
];

const buyerSuggestions = [
  "Find me fresh tomatoes",
  "What are today's best deals?",
  "How does matching work?",
  "Track my order",
  "Bulk order discounts",
];

const adminSuggestions = [
  "Show pending orders",
  "Review open disputes",
  "Check new users this week",
  "How does mediation work?",
  "Platform activity today",
];

export function getChatSuggestions(userRole) {
  if (userRole === "buyer") return [...buyerSuggestions];
  if (userRole === "admin") return [...adminSuggestions];
  return [...farmerSuggestions];
}
