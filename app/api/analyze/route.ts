import { type NextRequest, NextResponse } from "next/server"

// Mock disease database - in a real app, this would be a proper database
const diseaseDatabase = {
  tomato_late_blight: {
    name: "Tomato Late Blight",
    scientificName: "Phytophthora infestans",
    symptoms: ["Dark brown spots on leaves", "White fuzzy growth on leaf undersides", "Rapid leaf death"],
    causes: ["High humidity", "Cool temperatures", "Poor air circulation"],
    treatments: [
      "Apply copper-based fungicide immediately",
      "Remove affected leaves and dispose properly",
      "Improve air circulation around plants",
      "Avoid overhead watering",
      "Apply preventive fungicide spray weekly",
    ],
    prevention: [
      "Plant resistant varieties",
      "Ensure proper spacing between plants",
      "Water at soil level, not on leaves",
      "Remove plant debris regularly",
    ],
    severity: "High",
    urgency: "Immediate action required",
  },
  wheat_rust: {
    name: "Wheat Rust",
    scientificName: "Puccinia triticina",
    symptoms: ["Orange-red pustules on leaves", "Yellow spots on upper leaf surface", "Premature leaf death"],
    causes: ["Warm temperatures", "High humidity", "Wind dispersal"],
    treatments: [
      "Apply fungicide containing propiconazole",
      "Remove infected plant material",
      "Monitor weather conditions",
      "Consider resistant varieties for next season",
    ],
    prevention: [
      "Plant rust-resistant varieties",
      "Avoid excessive nitrogen fertilization",
      "Monitor crops regularly during growing season",
      "Remove volunteer wheat plants",
    ],
    severity: "Medium",
    urgency: "Action needed within 1-2 weeks",
  },
  rice_blast: {
    name: "Rice Blast",
    scientificName: "Magnaporthe oryzae",
    symptoms: ["Diamond-shaped lesions on leaves", "Gray centers with brown borders", "Neck rot in severe cases"],
    causes: ["High nitrogen levels", "Dense planting", "Prolonged leaf wetness"],
    treatments: [
      "Apply tricyclazole or propiconazole",
      "Reduce nitrogen fertilization",
      "Improve field drainage",
      "Remove infected plant debris",
    ],
    prevention: [
      "Use resistant rice varieties",
      "Balanced fertilization",
      "Proper water management",
      "Crop rotation with non-host crops",
    ],
    severity: "High",
    urgency: "Immediate action required",
  },
  healthy: {
    name: "Healthy Plant",
    scientificName: "N/A",
    symptoms: ["Green, vibrant leaves", "No visible spots or lesions", "Normal growth pattern"],
    causes: ["Good agricultural practices", "Proper nutrition", "Adequate water management"],
    treatments: [
      "Continue current care routine",
      "Monitor for early signs of disease",
      "Maintain proper watering schedule",
      "Regular inspection recommended",
    ],
    prevention: [
      "Maintain current practices",
      "Regular monitoring",
      "Proper nutrition management",
      "Good field hygiene",
    ],
    severity: "None",
    urgency: "No action required",
  },
}

// Mock AI model prediction function
function predictDisease(imageData: string): {
  disease: string
  confidence: number
  severity: string
  status: "healthy" | "diseased" | "unknown"
} {
  // In a real application, this would call an actual ML model
  // For demo purposes, we'll randomly select a disease
  const diseases = ["tomato_late_blight", "wheat_rust", "rice_blast", "healthy"]
  const weights = [0.3, 0.2, 0.2, 0.3] // Probability weights

  let random = Math.random()
  let selectedDisease = "healthy"

  for (let i = 0; i < diseases.length; i++) {
    if (random < weights[i]) {
      selectedDisease = diseases[i]
      break
    }
    random -= weights[i]
  }

  const confidence = Math.floor(Math.random() * 15) + 85 // 85-99% confidence
  const diseaseInfo = diseaseDatabase[selectedDisease as keyof typeof diseaseDatabase]

  return {
    disease: selectedDisease,
    confidence,
    severity: diseaseInfo.severity,
    status: selectedDisease === "healthy" ? "healthy" : "diseased",
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { image, metadata } = body

    if (!image) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 })
    }

    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Get prediction from mock AI model
    const prediction = predictDisease(image)
    const diseaseInfo = diseaseDatabase[prediction.disease as keyof typeof diseaseDatabase]

    // Prepare response
    const response = {
      success: true,
      analysis: {
        disease: diseaseInfo.name,
        scientificName: diseaseInfo.scientificName,
        confidence: prediction.confidence,
        severity: prediction.severity,
        status: prediction.status,
        urgency: diseaseInfo.urgency,
        symptoms: diseaseInfo.symptoms,
        causes: diseaseInfo.causes,
        treatments: diseaseInfo.treatments,
        prevention: diseaseInfo.prevention,
        timestamp: new Date().toISOString(),
        metadata: metadata || {},
      },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error("Analysis error:", error)
    return NextResponse.json({ error: "Failed to analyze image" }, { status: 500 })
  }
}
