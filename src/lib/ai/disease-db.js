const DISEASE_DATABASE = [
  // Tomato diseases
  {
    name: "Late Blight",
    crop: "tomato",
    symptoms: ["yellow leaves", "brown leaves", "white fuzzy growth", "dark spots", "wilting"],
    severity: "high",
    treatment: "Remove and destroy infected plants immediately. Apply copper-based fungicide (e.g., copper hydroxide) every 7-10 days. Avoid overhead irrigation.",
    prevention: "Plant resistant varieties (e.g., Defiant, Mountain Magic). Ensure proper spacing for air circulation. Avoid working with wet plants. Rotate crops annually.",
    yieldImpact: 75,
    organicSolution: "Spray a solution of 1 tablespoon baking soda + 1 teaspoon vegetable oil + a few drops of dish soap in 1 gallon of water. Apply neem oil extract every 7 days. Remove infected foliage promptly.",
    chemicalSolution: "Apply chlorothalonil or mancozeb-based fungicides at first sign. For severe infections, use metalaxyl + mancozeb (Ridomil Gold). Follow 7-day spray intervals.",
  },
  {
    name: "Early Blight",
    crop: "tomato",
    symptoms: ["dark spots", "brown spots", "yellow leaves", "leaf spots with rings"],
    severity: "medium",
    treatment: "Apply fungicides containing chlorothalonil or copper. Remove affected lower leaves. Mulch around the base to prevent soil splash.",
    prevention: "Rotate tomato crops with non-solanaceous plants for at least 2 years. Use drip irrigation. Stake plants to improve airflow. Remove crop debris after harvest.",
    yieldImpact: 45,
    organicSolution: "Apply compost tea or Bacillus subtilis-based bio-fungicide. Use a 1:10 milk-to-water spray solution. Practice strict crop rotation and sanitize tools.",
    chemicalSolution: "Chlorothalonil (Daconil) every 7-10 days. Azoxystrobin or pyraclostrobin for advanced infections. Begin applications at first fruit set.",
  },
  {
    name: "Blossom End Rot",
    crop: "tomato",
    symptoms: ["dark bottom of fruit", "fruit spots", "black spot on fruit", "sunken areas on fruit"],
    severity: "medium",
    treatment: "This is a calcium deficiency, not a disease. Maintain consistent watering — 1-2 inches per week. Apply calcium foliar spray or add gypsum to soil.",
    prevention: "Avoid over-fertilizing with nitrogen. Maintain soil pH between 6.2-6.8. Use mulch to regulate soil moisture. Do not disturb roots when cultivating.",
    yieldImpact: 30,
    organicSolution: "Add crushed eggshells or bone meal to planting holes. Spray calcium chloride solution (2 tablespoons per gallon) on foliage. Maintain even soil moisture with mulching.",
    chemicalSolution: "Apply calcium chloride foliar spray (Calcinit or similar). Use a balanced fertilizer with adequate calcium. Avoid excessive ammonium-based nitrogen fertilizers.",
  },
  {
    name: "Septoria Leaf Spot",
    crop: "tomato",
    symptoms: ["small circular spots", "brown spots", "yellow leaves", "leaf spots", "lower leaf damage"],
    severity: "medium",
    treatment: "Remove infected leaves and destroy them. Apply copper-based fungicide or chlorothalonil. Mulch to prevent rain splash from spreading spores.",
    prevention: "Use disease-free seeds and transplants. Stake and prune for airflow. Water at the base, not overhead. Rotate crops for 2-3 years.",
    yieldImpact: 40,
    organicSolution: "Apply Bacillus subtilis-based bio-fungicide. Remove and destroy affected foliage. Mulch heavily around plants. Apply neem oil every 10 days.",
    chemicalSolution: "Chlorothalonil (Daconil) or copper hydroxide every 7 days. Mancozeb for severe outbreaks. Start treatment at first sign of spots.",
  },
  // Maize diseases
  {
    name: "Maize Streak Virus",
    crop: "maize",
    symptoms: ["yellow streaks on leaves", "yellow leaves", "stunted growth", "narrow leaves", "chlorosis"],
    severity: "high",
    infection: "transmitted by leafhoppers (Cicadulina mbila)",
    treatment: "There is no cure once plants are infected. Remove and destroy infected plants to prevent spread. Control leafhopper vectors with appropriate insecticides.",
    prevention: "Plant certified virus-free seed. Use resistant varieties (e.g., KAT/SSR-1, KAT/SSR-6). Plant early to avoid peak leafhopper populations. Control alternative grass hosts around the farm.",
    yieldImpact: 85,
    organicSolution: "Use neem-based repellents to reduce leafhopper populations. Plant trap crops (e.g., Napier grass) around borders. Introduce natural predators like parasitoid wasps.",
    chemicalSolution: "Imidacloprid or thiamethoxam seed treatment. Lambda-cyhalothrin foliar spray for leafhopper control. Use systemic insecticides at early infestation.",
  },
  {
    name: "Gray Leaf Spot",
    crop: "maize",
    symptoms: ["brown lesions", "rectangular spots", "brown spots on leaves", "leaf lesions", "yellowing leaves"],
    severity: "high",
    treatment: "Apply foliar fungicides containing pyraclostrobin or azoxystrobin at first symptoms. Ensure proper plant nutrition to boost natural resistance.",
    prevention: "Plant resistant hybrids. Practice crop rotation with non-cereal crops for at least one season. Reduce plant density to improve airflow. Remove crop residue from previous season.",
    yieldImpact: 60,
    organicSolution: "Practice deep plowing to bury crop residue. Ensure balanced soil nutrition (especially potassium). Use compost-enriched soil to boost plant immunity.",
    chemicalSolution: "Pyraclostrobin + epoxiconazole (Headline AMP) or azoxystrobin. Apply at VT stage for best results. Repeat if conditions remain favorable for disease.",
  },
  {
    name: "Maize Rust",
    crop: "maize",
    symptoms: ["orange pustules", "brown pustules", "orange spots on leaves", "reddish-brown spots", "leaf damage"],
    severity: "medium",
    treatment: "Apply fungicides with azoxystrobin or propiconazole at first pustule appearance. Ensure adequate plant nutrition, especially nitrogen and potassium.",
    prevention: "Plant early-maturing varieties to avoid peak rust periods. Use resistant hybrids. Rotate crops and manage crop residues. Monitor fields regularly.",
    yieldImpact: 35,
    organicSolution: "Maintain optimal plant nutrition to strengthen natural defenses. Remove heavily infected plants. Apply sulfur-based sprays as a mild fungicide alternative.",
    chemicalSolution: "Azoxystrobin or propiconazole-based fungicides. Apply at early pustule stage for maximum efficacy. Repeat application after 14 days if needed.",
  },
  // Kale / Collard Greens diseases
  {
    name: "Downy Mildew",
    crop: "kale",
    symptoms: ["yellow patches on upper leaf", "white fuzz on leaf underside", "yellow leaves", "white growth on leaves", "wilting"],
    severity: "medium",
    treatment: "Apply copper-based fungicide or phosphorous acid sprays. Remove and destroy heavily infected leaves. Improve air circulation between plants.",
    prevention: "Ensure good air circulation with proper spacing. Water early in the morning so foliage dries quickly. Use drip irrigation instead of overhead watering. Rotate brassica crops.",
    yieldImpact: 50,
    organicSolution: "Apply neem oil spray every 7-10 days. Use baking soda spray (1 tablespoon per gallon). Ensure proper plant spacing. Remove affected leaves promptly.",
    chemicalSolution: "Fosetyl-aluminium (Aliette) or metalaxyl-based products. Copper hydroxide for preventive sprays. Apply before expected wet periods.",
  },
  {
    name: "Black Rot",
    crop: "kale",
    symptoms: ["V-shaped yellow lesions", "yellow leaves", "black veins on leaves", "leaf edge browning", "wilted leaves"],
    severity: "high",
    treatment: "Remove and destroy all infected plants immediately. Apply copper-based bactericides. Avoid overhead irrigation and working with wet plants.",
    prevention: "Use disease-free seeds and transplants. Treat seeds with hot water (50°C for 25 minutes). Practice 3-year crop rotation. Avoid field flooding.",
    yieldImpact: 65,
    organicSolution: "Use bio-fungicides based on Bacillus amyloliquefaciens. Practice strict crop rotation (3+ years). Remove plant debris thoroughly after harvest.",
    chemicalSolution: "Copper hydroxide + mancozeb combination sprays. Streptomycin sulfate for severe bacterial infections. Apply preventively during wet seasons.",
  },
  // Avocado diseases
  {
    name: "Cercospora Leaf Spot",
    crop: "avocado",
    symptoms: ["brown spots on leaves", "leaf spots", "circular brown lesions", "leaf yellowing", "premature leaf drop"],
    severity: "low",
    treatment: "Apply copper-based fungicide during wet seasons. Remove fallen infected leaves to reduce inoculum. Maintain tree vigor through proper nutrition.",
    prevention: "Maintain tree health with balanced fertilization. Prune for good canopy airflow. Remove leaf litter from under trees. Avoid overhead irrigation.",
    yieldImpact: 20,
    organicSolution: "Apply compost tea foliar spray to boost plant immunity. Remove and compost fallen leaves. Use neem oil as a preventative during rainy periods.",
    chemicalSolution: "Copper hydroxide spray during wet periods. Chlorothalonil for persistent infections. Apply in early morning or evening to avoid leaf burn.",
  },
  {
    name: "Avocado Fruit Rot",
    crop: "avocado",
    symptoms: ["dark sunken areas on fruit", "fruit spots", "soft spots on fruit", "fruit decay", "fruit drop"],
    severity: "medium",
    treatment: "Harvest fruit at the correct maturity stage. Handle carefully to avoid bruising. Apply fungicide sprays 2-3 weeks before harvest.",
    prevention: "Harvest fruit before full ripeness. Store and transport at proper temperatures (5-7°C). Avoid mechanical damage during harvest. Keep orchard floor clean.",
    yieldImpact: 40,
    organicSolution: "Maintain tree nutrition with organic compost. Use biological control agents (Trichoderma-based products). Practice good orchard hygiene and remove rotting fruit.",
    chemicalSolution: "Fosetyl-aluminium pre-harvest spray. Propiconazole for post-harvest treatment. Carbendazim for storage rot prevention. Follow withholding periods.",
  },
  // Beans diseases
  {
    name: "Angular Leaf Spot",
    crop: "beans",
    symptoms: ["water-soaked patches on leaves", "brown spots", "angular leaf spots", "leaf yellowing", "holes in leaves"],
    severity: "medium",
    treatment: "Remove and destroy infected plant debris. Treat seeds with hot water before planting. Apply copper-based fungicide if symptoms appear early.",
    prevention: "Use certified disease-free seed. Treat seed with fungicide before planting. Practice 2-year rotation with non-legume crops. Remove crop residue after harvest.",
    yieldImpact: 45,
    organicSolution: "Use bio-fungicides (Bacillus subtilis). Practice strict crop rotation. Ensure good soil drainage. Apply wood ash around plants for potassium boost.",
    chemicalSolution: "Copper oxychloride spray at first symptoms. Mancozeb for moderate infections. Seed treatment with thiram or captan before planting.",
  },
  {
    name: "Bean Rust",
    crop: "beans",
    symptoms: ["orange-brown pustules", "orange spots on leaves", "rust-colored spots", "brown spots on leaves", "leaf yellowing"],
    severity: "medium",
    treatment: "Apply fungicides containing propiconazole or triadimefon at first sign of pustules. Remove and destroy heavily infected plants to reduce spread.",
    prevention: "Plant resistant varieties (e.g., KAT/B-1, Maasai). Avoid overhead watering. Space plants for good airflow. Plant early to avoid cool, wet conditions that favor rust.",
    yieldImpact: 40,
    organicSolution: "Apply sulfur-based sprays as a natural fungicide. Use neem oil every 7-10 days. Remove infected leaves. Plant early to avoid peak rust seasons.",
    chemicalSolution: "Propiconazole (Tilt) or triadimefon (Bayleton) spray. Mancozeb for broader protection. Apply at first pustule appearance, repeat every 14 days.",
  },
];

export function detectDisease(cropType, symptomKeywords) {
  const normalizedCrop = (cropType || "").toLowerCase().trim();
  const normalizedSymptoms = (symptomKeywords || []).map((s) =>
    s.toLowerCase().trim()
  );

  const cropAliases = {
    tomato: ["tomato", "tomatoes"],
    maize: ["maize", "corn"],
    kale: ["kale", "sukuma wiki", "sukumawiki", "collard greens"],
    avocado: ["avocado", "avocados"],
    beans: ["beans", "bean", "dengu", "maharage"],
  };

  let matchedCrop = null;
  for (const [key, aliases] of Object.entries(cropAliases)) {
    if (aliases.some((a) => normalizedCrop.includes(a))) {
      matchedCrop = key;
      break;
    }
  }

  const matchingDiseases = [];

  for (const disease of DISEASE_DATABASE) {
    const cropMatch = matchedCrop
      ? disease.crop === matchedCrop
      : true;

    if (!cropMatch) continue;

    let matchCount = 0;
    const matchedSymptoms = [];

    for (const keyword of normalizedSymptoms) {
      for (const symptom of disease.symptoms) {
        if (
          symptom.includes(keyword) ||
          keyword.includes(symptom) ||
          symptom.split(" ").some((w) => keyword.includes(w) && w.length > 3)
        ) {
          matchCount++;
          matchedSymptoms.push(symptom);
          break;
        }
      }
    }

    if (matchCount > 0) {
      const confidence = Math.min(
        Math.round((matchCount / Math.max(disease.symptoms.length, normalizedSymptoms.length)) * 100),
        98
      );
      const adjustedConfidence = Math.max(confidence, matchCount >= 2 ? 55 : 30);

      matchingDiseases.push({
        name: disease.name,
        crop: disease.crop,
        confidence: adjustedConfidence,
        severity: disease.severity,
        treatment: disease.treatment,
        prevention: disease.prevention,
        yieldImpact: disease.yieldImpact,
        organicSolution: disease.organicSolution,
        chemicalSolution: disease.chemicalSolution,
        matchedSymptoms: [...new Set(matchedSymptoms)],
      });
    }
  }

  matchingDiseases.sort((a, b) => b.confidence - a.confidence);

  if (matchingDiseases.length > 0) {
    return {
      detected: true,
      diseases: matchingDiseases.slice(0, 3),
      generalAdvice: `We identified ${matchingDiseases.length} possible disease${matchingDiseases.length > 1 ? "s" : ""} for your ${matchedCrop || "crop"}. The most likely is ${matchingDiseases[0].name} (${matchingDiseases[0].confidence}% confidence). Follow the treatment recommendations and consult your local agricultural extension officer for a confirmed diagnosis.`,
    };
  }

  return {
    detected: false,
    diseases: [],
    generalAdvice: "No specific disease was identified based on the symptoms provided. To maintain crop health: ensure proper watering (1-2 inches per week), maintain balanced soil nutrition, practice crop rotation, remove dead plant material regularly, and monitor your crops daily for early signs of problems. If symptoms persist, consult a local agricultural officer with photos of the affected plants.",
  };
}
