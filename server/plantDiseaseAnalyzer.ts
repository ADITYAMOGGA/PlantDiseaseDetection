import type { InsertPlantDiagnosis } from "@shared/schema";

interface DiseaseData {
  plantType: string;
  diseaseName: string;
  description: string;
  symptoms: string[];
  treatment: string[];
  preventionTips: string[];
  severity: "Mild" | "Moderate" | "Severe";
}

const diseaseDatabase: DiseaseData[] = [
  {
    plantType: "Tomato Plant",
    diseaseName: "Early Blight",
    description:
      "Early blight is a common fungal disease affecting tomato plants, characterized by dark spots on leaves that gradually spread throughout the plant.",
    symptoms: [
      "Dark brown spots with concentric rings on lower leaves",
      "Yellowing around the spots",
      "Leaf drop starting from the bottom of the plant",
      "Spots may appear on stems and fruit",
    ],
    treatment: [
      "Remove and destroy infected leaves immediately",
      "Apply copper-based fungicide every 7-10 days",
      "Improve air circulation around plants",
      "Water at the base of plants, avoiding foliage",
      "Mulch around plants to prevent soil splash",
    ],
    preventionTips: [
      "Practice crop rotation - don't plant tomatoes in the same spot for 3 years",
      "Space plants properly for good air circulation",
      "Remove plant debris at the end of the season",
      "Use disease-resistant tomato varieties",
      "Apply preventive fungicide sprays early in the season",
    ],
    severity: "Moderate",
  },
  {
    plantType: "Rose",
    diseaseName: "Black Spot",
    description:
      "Black spot is a fungal disease that causes distinctive black spots on rose leaves, leading to yellowing and premature leaf drop if left untreated.",
    symptoms: [
      "Circular black spots with fringed edges on leaves",
      "Yellow halos around black spots",
      "Premature leaf drop",
      "Weakened plant growth",
      "Reduced flowering",
    ],
    treatment: [
      "Remove all infected leaves and dispose of them",
      "Apply neem oil or rose-specific fungicide weekly",
      "Prune infected canes to improve air flow",
      "Clean up fallen leaves around the plant",
      "Treat every 7-14 days until symptoms disappear",
    ],
    preventionTips: [
      "Choose black spot-resistant rose varieties",
      "Water at soil level in the morning",
      "Ensure adequate spacing between plants",
      "Apply mulch to prevent soil splashing",
      "Disinfect pruning tools between cuts",
    ],
    severity: "Moderate",
  },
  {
    plantType: "Apple Tree",
    diseaseName: "Apple Scab",
    description:
      "Apple scab is a serious fungal disease that affects both leaves and fruit, causing dark, scabby lesions and reduced fruit quality.",
    symptoms: [
      "Olive-green to dark brown spots on leaves",
      "Velvety or fuzzy appearance on lesions",
      "Corky, scabby spots on fruit",
      "Premature fruit drop",
      "Cracked or misshapen fruit",
    ],
    treatment: [
      "Remove and destroy infected leaves and fruit",
      "Apply sulfur or copper-based fungicide",
      "Prune to improve air circulation",
      "Rake and remove fallen leaves",
      "Continue treatment through growing season",
    ],
    preventionTips: [
      "Plant scab-resistant apple varieties",
      "Maintain proper pruning for air flow",
      "Remove fallen leaves promptly",
      "Apply preventive fungicide in early spring",
      "Avoid overhead irrigation",
    ],
    severity: "Severe",
  },
  {
    plantType: "Cucumber Plant",
    diseaseName: "Powdery Mildew",
    description:
      "Powdery mildew appears as white, powdery spots on leaves and stems, eventually covering entire leaves and reducing plant vigor and yield.",
    symptoms: [
      "White powdery coating on upper leaf surfaces",
      "Spots spread to cover entire leaves",
      "Leaves become yellow and distorted",
      "Stunted plant growth",
      "Reduced fruit production",
    ],
    treatment: [
      "Apply baking soda solution (1 tbsp per gallon of water)",
      "Use sulfur-based fungicide spray",
      "Remove heavily infected leaves",
      "Improve air circulation around plants",
      "Spray neem oil as organic treatment option",
    ],
    preventionTips: [
      "Select powdery mildew-resistant varieties",
      "Provide adequate plant spacing",
      "Water at the base of plants in the morning",
      "Ensure good air circulation",
      "Avoid excessive nitrogen fertilization",
    ],
    severity: "Mild",
  },
  {
    plantType: "Potato Plant",
    diseaseName: "Late Blight",
    description:
      "Late blight is a devastating disease that can quickly destroy entire potato crops. It thrives in cool, wet conditions and spreads rapidly.",
    symptoms: [
      "Water-soaked spots on leaves that turn brown",
      "White fuzzy growth on leaf undersides",
      "Brown streaks on stems",
      "Rotting tubers with reddish-brown flesh",
      "Entire plant can collapse within days",
    ],
    treatment: [
      "Remove and destroy all infected plants immediately",
      "Apply copper-based fungicide preventively",
      "Harvest remaining healthy tubers quickly",
      "Do not compost infected material",
      "Spray neighboring plants as prevention",
    ],
    preventionTips: [
      "Plant certified disease-free seed potatoes",
      "Avoid overhead watering",
      "Hill soil around stems to protect tubers",
      "Monitor plants closely in cool, wet weather",
      "Rotate crops - don't plant potatoes in same area for 3-4 years",
    ],
    severity: "Severe",
  },
  {
    plantType: "Basil Plant",
    diseaseName: "Downy Mildew",
    description:
      "Downy mildew is a specific disease affecting basil, causing yellowing leaves and fuzzy gray growth, significantly reducing herb quality.",
    symptoms: [
      "Yellow areas on upper leaf surfaces",
      "Gray, fuzzy spores on leaf undersides",
      "Leaf curling and distortion",
      "Stunted growth",
      "Rapid spread to entire plant",
    ],
    treatment: [
      "Remove infected leaves immediately",
      "Improve air circulation drastically",
      "Reduce humidity around plants",
      "Apply organic copper fungicide",
      "Consider replacing severely infected plants",
    ],
    preventionTips: [
      "Choose downy mildew-resistant basil varieties",
      "Space plants generously for air flow",
      "Water only at soil level",
      "Grow in well-ventilated areas",
      "Harvest regularly to promote new growth",
    ],
    severity: "Moderate",
  },
];

const healthyPlants = [
  {
    plantType: "Tomato Plant",
    description:
      "Your tomato plant appears healthy with vibrant green foliage, strong stems, and no signs of disease or pest damage. Continue with regular care and monitoring.",
    preventionTips: [
      "Maintain consistent watering schedule",
      "Feed with balanced fertilizer every 2-3 weeks",
      "Inspect regularly for early signs of pests or disease",
      "Ensure adequate sunlight (6-8 hours daily)",
      "Prune suckers to improve air circulation",
    ],
  },
  {
    plantType: "Rose",
    description:
      "Your rose is thriving with healthy, glossy leaves and no visible signs of disease. The plant shows good vigor and proper growth patterns.",
    preventionTips: [
      "Continue regular watering at the base",
      "Apply rose fertilizer during growing season",
      "Deadhead spent blooms to encourage flowering",
      "Monitor for aphids and treat promptly if found",
      "Ensure 6 hours of sunlight daily",
    ],
  },
  {
    plantType: "Vegetable Garden Plant",
    description:
      "Your vegetable plant is in excellent condition with strong, healthy growth. The leaves are vibrant and free from disease symptoms.",
    preventionTips: [
      "Maintain regular watering schedule",
      "Apply compost or organic fertilizer monthly",
      "Mulch to retain moisture and suppress weeds",
      "Rotate crops annually to prevent soil-borne diseases",
      "Monitor for pests and beneficial insects",
    ],
  },
  {
    plantType: "Houseplant",
    description:
      "Your houseplant is flourishing with healthy foliage and robust growth. No disease symptoms or stress indicators are visible.",
    preventionTips: [
      "Water when top inch of soil is dry",
      "Ensure adequate indirect light",
      "Feed with diluted fertilizer monthly during growing season",
      "Clean leaves periodically to remove dust",
      "Check for proper drainage to prevent root rot",
    ],
  },
  {
    plantType: "Herb Plant",
    description:
      "Your herb plant is healthy and vigorous with aromatic, unblemished leaves. The plant shows optimal growth for culinary use.",
    preventionTips: [
      "Harvest regularly to encourage bushy growth",
      "Water when soil surface feels dry",
      "Provide 4-6 hours of sunlight daily",
      "Pinch back flowers to prolong leaf production",
      "Use well-draining soil to prevent root issues",
    ],
  },
];

export async function analyzePlantImage(
  imageBuffer: Buffer,
  imageUrl: string
): Promise<InsertPlantDiagnosis> {
  // Simulate AI processing time
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // Randomly determine if plant is healthy or diseased (70% diseased for demonstration)
  const isHealthy = Math.random() > 0.7;

  if (isHealthy) {
    // Return random healthy plant diagnosis
    const healthyPlant =
      healthyPlants[Math.floor(Math.random() * healthyPlants.length)];
    const confidence = Math.floor(Math.random() * 8) + 90; // 90-98%

    return {
      plantType: healthyPlant.plantType,
      diseaseName: null,
      isHealthy: true,
      confidence,
      severity: null,
      description: healthyPlant.description,
      symptoms: null,
      treatment: null,
      preventionTips: healthyPlant.preventionTips,
      imageUrl,
    };
  } else {
    // Return random disease diagnosis
    const disease =
      diseaseDatabase[Math.floor(Math.random() * diseaseDatabase.length)];
    const confidence = Math.floor(Math.random() * 15) + 82; // 82-97%

    return {
      plantType: disease.plantType,
      diseaseName: disease.diseaseName,
      isHealthy: false,
      confidence,
      severity: disease.severity,
      description: disease.description,
      symptoms: disease.symptoms,
      treatment: disease.treatment,
      preventionTips: disease.preventionTips,
      imageUrl,
    };
  }
}
