const GRADE_CRITERIA = {
  A: {
    label: "Premium",
    minScore: 90,
    description: "Excellent quality, market-ready, premium pricing",
    color: "#16a34a",
  },
  "B+": {
    label: "Very Good",
    minScore: 75,
    description: "Good quality with minor imperfections",
    color: "#2563eb",
  },
  B: {
    label: "Good",
    minScore: 60,
    description: "Standard quality, suitable for general market",
    color: "#ca8a04",
  },
  "C+": {
    label: "Fair",
    minScore: 45,
    description: "Below average, may need processing",
    color: "#ea580c",
  },
  C: {
    label: "Below Standard",
    minScore: 0,
    description: "Quality issues detected, not recommended for fresh sale",
    color: "#dc2626",
  },
};

export function gradeProduce(analysisData) {
  const { freshness, color, size, uniformity, defects } = analysisData;

  const scores = {
    freshness: (freshness || 70) * 0.35,
    color: (color || 70) * 0.2,
    size: (size || 70) * 0.15,
    uniformity: (uniformity || 70) * 0.15,
    defects: ((100 - (defects || 10)) * 0.15),
  };

  const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);

  let grade = "C";
  for (const [key, criteria] of Object.entries(GRADE_CRITERIA)) {
    if (totalScore >= criteria.minScore) {
      grade = key;
      break;
    }
  }

  const gradeInfo = GRADE_CRITERIA[grade];

  return {
    grade,
    totalScore: Math.round(totalScore),
    breakdown: {
      freshness: Math.round(scores.freshness / 0.35),
      color: Math.round(scores.color / 0.2),
      size: Math.round(scores.size / 0.15),
      uniformity: Math.round(scores.uniformity / 0.15),
      defectFree: Math.round((100 - (defects || 10))),
    },
    label: gradeInfo.label,
    description: gradeInfo.description,
    color: gradeInfo.color,
    recommendations: generateGradeRecommendations(grade, analysisData),
  };
}

function generateGradeRecommendations(grade, data) {
  const recs = [];

  if (grade === "A" || grade === "B+") {
    recs.push("Ideal for direct market sale or premium buyers");
    recs.push("Consider listing at premium pricing tier");
  } else if (grade === "B") {
    recs.push("Suitable for standard market channels");
    recs.push("Good for bulk orders and regular buyers");
  } else {
    recs.push("Consider processing or secondary markets");
    recs.push("May be suitable for juice, sauce, or animal feed production");
  }

  if (data.freshness < 60) {
    recs.push("Act quickly — freshness is declining. List for immediate sale");
  }
  if (data.defects > 20) {
    recs.push("Sort and remove defective portions before listing");
  }

  return recs;
}

export function simulateImageAnalysis() {
  return {
    freshness: Math.round(Math.random() * 40 + 60),
    color: Math.round(Math.random() * 30 + 65),
    size: Math.round(Math.random() * 35 + 60),
    uniformity: Math.round(Math.random() * 30 + 65),
    defects: Math.round(Math.random() * 20 + 2),
  };
}
