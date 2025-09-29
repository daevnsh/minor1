import { NextResponse } from "next/server"

// Mock disease database for reference
const diseases = [
  {
    id: "tomato_late_blight",
    name: "Tomato Late Blight",
    scientificName: "Phytophthora infestans",
    crops: ["Tomato", "Potato"],
    severity: "High",
    description: "A devastating disease that can destroy entire crops within days under favorable conditions.",
    symptoms: [
      "Dark brown to black spots on leaves",
      "White fuzzy growth on leaf undersides",
      "Rapid leaf death and defoliation",
      "Brown lesions on stems and fruits",
    ],
    favorableConditions: [
      "Temperature: 15-25°C",
      "High humidity (>90%)",
      "Prolonged leaf wetness",
      "Poor air circulation",
    ],
    management: {
      cultural: [
        "Plant resistant varieties",
        "Ensure proper plant spacing",
        "Avoid overhead irrigation",
        "Remove plant debris",
      ],
      chemical: ["Copper-based fungicides", "Mancozeb", "Chlorothalonil", "Metalaxyl-M + Mancozeb"],
      biological: ["Bacillus subtilis", "Trichoderma species", "Pseudomonas fluorescens"],
    },
  },
  {
    id: "wheat_rust",
    name: "Wheat Rust",
    scientificName: "Puccinia triticina",
    crops: ["Wheat", "Barley"],
    severity: "Medium",
    description: "A fungal disease that reduces grain yield and quality in wheat crops.",
    symptoms: [
      "Orange-red pustules on leaves",
      "Yellow spots on upper leaf surface",
      "Premature leaf senescence",
      "Reduced grain filling",
    ],
    favorableConditions: ["Temperature: 20-25°C", "Moderate humidity", "Wind for spore dispersal", "Dense crop canopy"],
    management: {
      cultural: [
        "Plant resistant varieties",
        "Avoid excessive nitrogen",
        "Proper crop rotation",
        "Remove volunteer plants",
      ],
      chemical: ["Propiconazole", "Tebuconazole", "Azoxystrobin", "Pyraclostrobin"],
      biological: ["Bacillus amyloliquefaciens", "Trichoderma harzianum"],
    },
  },
  {
    id: "rice_blast",
    name: "Rice Blast",
    scientificName: "Magnaporthe oryzae",
    crops: ["Rice"],
    severity: "High",
    description: "One of the most serious diseases of rice, causing significant yield losses worldwide.",
    symptoms: [
      "Diamond-shaped lesions on leaves",
      "Gray centers with brown borders",
      "Neck rot in panicles",
      "Node infection causing lodging",
    ],
    favorableConditions: ["Temperature: 25-28°C", "High humidity", "Prolonged leaf wetness", "High nitrogen levels"],
    management: {
      cultural: ["Use resistant varieties", "Balanced fertilization", "Proper water management", "Crop rotation"],
      chemical: ["Tricyclazole", "Propiconazole", "Isoprothiolane", "Kasugamycin"],
      biological: ["Pseudomonas fluorescens", "Bacillus cereus", "Trichoderma viride"],
    },
  },
]

export async function GET() {
  return NextResponse.json({
    success: true,
    diseases: diseases,
    total: diseases.length,
  })
}
