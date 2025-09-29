import { type NextRequest, NextResponse } from "next/server"

interface RecommendationRequest {
  disease: string
  severity: string
  cropType: string
  location?: string
  weatherConditions?: {
    temperature: number
    humidity: number
    rainfall: number
  }
}

// Mock weather-based recommendations
function getWeatherBasedRecommendations(weather: any, disease: string) {
  const recommendations = []

  if (weather?.humidity > 80) {
    recommendations.push("High humidity detected - increase ventilation and reduce irrigation frequency")
  }

  if (weather?.temperature > 30) {
    recommendations.push("High temperature - apply treatments during cooler parts of the day")
  }

  if (weather?.rainfall > 50) {
    recommendations.push("Recent rainfall - wait for leaves to dry before applying treatments")
  }

  return recommendations
}

// Mock location-based recommendations
function getLocationBasedRecommendations(location: string, disease: string) {
  const locationRecommendations: { [key: string]: string[] } = {
    punjab: [
      "Contact Punjab Agricultural University extension services",
      "Local cooperative societies have fungicide supplies",
      "Consider wheat-rice rotation practices common in the region",
    ],
    maharashtra: [
      "Consult Maharashtra State Agricultural Department",
      "Utilize drip irrigation systems prevalent in the region",
      "Consider intercropping with legumes",
    ],
    karnataka: [
      "Contact University of Agricultural Sciences, Bangalore",
      "Use integrated pest management practices",
      "Consider organic farming methods popular in the region",
    ],
  }

  return (
    locationRecommendations[location?.toLowerCase()] || [
      "Contact your local agricultural extension office",
      "Consult with nearby agricultural experts",
      "Join local farmer groups for knowledge sharing",
    ]
  )
}

export async function POST(request: NextRequest) {
  try {
    const body: RecommendationRequest = await request.json()
    const { disease, severity, cropType, location, weatherConditions } = body

    // Base recommendations based on disease and severity
    const baseRecommendations = {
      immediate: [] as string[],
      shortTerm: [] as string[],
      longTerm: [] as string[],
      preventive: [] as string[],
    }

    // Disease-specific recommendations
    if (disease.toLowerCase().includes("blight")) {
      baseRecommendations.immediate = [
        "Remove and destroy infected plant parts immediately",
        "Apply copper-based fungicide within 24 hours",
        "Improve air circulation around plants",
      ]
      baseRecommendations.shortTerm = [
        "Monitor plants daily for new infections",
        "Apply preventive fungicide spray weekly",
        "Adjust irrigation to avoid leaf wetness",
      ]
      baseRecommendations.longTerm = [
        "Consider planting resistant varieties next season",
        "Improve drainage in affected areas",
        "Implement crop rotation practices",
      ]
    } else if (disease.toLowerCase().includes("rust")) {
      baseRecommendations.immediate = [
        "Apply systemic fungicide containing propiconazole",
        "Remove infected leaves if feasible",
        "Monitor weather conditions for spread risk",
      ]
      baseRecommendations.shortTerm = [
        "Repeat fungicide application in 14 days",
        "Reduce nitrogen fertilization temporarily",
        "Increase monitoring frequency",
      ]
      baseRecommendations.longTerm = [
        "Select rust-resistant varieties for next planting",
        "Implement balanced fertilization program",
        "Plan for early detection systems",
      ]
    } else if (disease.toLowerCase().includes("healthy")) {
      baseRecommendations.immediate = [
        "Continue current management practices",
        "Maintain regular monitoring schedule",
        "Document current practices for future reference",
      ]
      baseRecommendations.preventive = [
        "Implement integrated pest management",
        "Maintain soil health through organic matter",
        "Ensure proper nutrition management",
        "Regular field sanitation practices",
      ]
    }

    // Add weather-based recommendations
    const weatherRecs = weatherConditions ? getWeatherBasedRecommendations(weatherConditions, disease) : []

    // Add location-based recommendations
    const locationRecs = location ? getLocationBasedRecommendations(location, disease) : []

    // Severity-based urgency
    const urgencyLevel = severity === "High" ? "critical" : severity === "Medium" ? "moderate" : "low"

    const response = {
      success: true,
      recommendations: {
        ...baseRecommendations,
        weather: weatherRecs,
        location: locationRecs,
        urgency: urgencyLevel,
        timeline: {
          immediate: "0-24 hours",
          shortTerm: "1-2 weeks",
          longTerm: "Next growing season",
          preventive: "Ongoing",
        },
        additionalResources: [
          "Contact local agricultural extension office",
          "Consult with certified crop advisors",
          "Join farmer WhatsApp groups for peer support",
          "Access government agricultural schemes",
        ],
      },
      metadata: {
        disease,
        severity,
        cropType,
        location,
        generatedAt: new Date().toISOString(),
      },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error("Recommendation error:", error)
    return NextResponse.json({ error: "Failed to generate recommendations" }, { status: 500 })
  }
}
