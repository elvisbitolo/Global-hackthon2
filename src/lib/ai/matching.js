export function matchFarmersToBuyer(buyerRequest, farmers) {
  const { crop, quantity, quality, maxBudget, location } = buyerRequest;

  const scored = farmers
    .filter((f) => {
      const cropMatch = f.crops?.some(
        (c) => c.toLowerCase() === crop.toLowerCase()
      );
      const hasStock = f.availableQuantity >= quantity;
      return cropMatch && hasStock;
    })
    .map((farmer) => {
      let score = 0;

      const priceFit =
        farmer.pricePerUnit <= maxBudget
          ? 1 - (farmer.pricePerUnit / maxBudget) * 0.3
          : 0.3;
      score += priceFit * 35;

      const qualityMap = { A: 1, "B+": 0.85, B: 0.7, "C+": 0.5, C: 0.3 };
      const qualityScore = qualityMap[farmer.qualityGrade] || 0.5;
      score += qualityScore * 25;

      score += (farmer.reliabilityScore || 70) * 0.2;

      if (location && farmer.location) {
        const dist = calculateDistance(location, farmer.location);
        const proximityScore = Math.max(0, 1 - dist / 200);
        score += proximityScore * 15;
      } else {
        score += 7.5;
      }

      score += Math.min((farmer.completedOrders || 0) / 50, 1) * 5;

      return {
        ...farmer,
        matchScore: Math.round(score),
        matchReasons: generateMatchReasons(farmer, priceFit, qualityScore, crop),
      };
    });

  return scored
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 10);
}

function generateMatchReasons(farmer, priceFit, qualityScore, crop) {
  const reasons = [];

  if (priceFit > 0.7) reasons.push("Competitive pricing within your budget");
  if (qualityScore >= 0.85) reasons.push(`High quality grade (${farmer.qualityGrade})`);
  if ((farmer.reliabilityScore || 0) > 80) reasons.push("Highly reliable delivery track record");
  if ((farmer.completedOrders || 0) > 20) reasons.push(`Completed ${farmer.completedOrders}+ orders`);
  if (farmer.location) reasons.push(`Located in ${farmer.location}`);

  return reasons;
}

function calculateDistance(loc1, loc2) {
  const R = 6371;
  const dLat = ((loc2.lat - loc1.lat) * Math.PI) / 180;
  const dLon = ((loc2.lng - loc1.lng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((loc1.lat * Math.PI) / 180) *
      Math.cos((loc2.lat * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
