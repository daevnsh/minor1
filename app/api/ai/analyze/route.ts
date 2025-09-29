import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

// Simulated AI disease detection (replace with actual Python API call)
async function analyzeImageWithAI(imageUrl: string, cropType: string) {
  // In production, this would call your Python FastAPI backend
  // For now, we'll simulate the AI analysis

  const diseases = [
    { name: "Tomato Late Blight", confidence: 0.87, severity: "Medium" },
    { name: "Tomato Early Blight", confidence: 0.92, severity: "Low" },
    { name: "Tomato Bacterial Spot", confidence: 0.78, severity: "High" },
    { name: "Healthy Plant", confidence: 0.95, severity: "None" },
  ]

  // Simulate processing delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // Random selection for demo (replace with actual AI)
  const randomDisease = diseases[Math.floor(Math.random() * diseases.length)]

  return {
    disease_name: randomDisease.name,
    confidence_score: randomDisease.confidence,
    severity_level: randomDisease.severity,
    metadata: {
      model_version: "1.2.3",
      processing_time_ms: Math.floor(Math.random() * 500) + 200,
      image_quality_score: 0.85,
      detection_algorithm: "CNN-ResNet50",
    },
    recommendations: {
      immediate_actions:
        randomDisease.severity === "None"
          ? ["Continue current care routine", "Monitor regularly"]
          : ["Remove affected leaves", "Apply appropriate treatment", "Monitor closely"],
      treatment_options:
        randomDisease.severity === "None"
          ? ["No treatment needed"]
          : ["Neem oil spray", "Copper fungicide", "Systemic treatment"],
      preventive_measures: ["Improve air circulation", "Proper watering", "Regular monitoring"],
    },
    analysis_timestamp: new Date().toISOString(),
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Check authentication
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { imageUrl, cropType, location } = body

    if (!imageUrl) {
      return NextResponse.json({ error: "Image URL is required" }, { status: 400 })
    }

    // Analyze image with AI
    const aiResult = await analyzeImageWithAI(imageUrl, cropType || "tomato")

    // Get crop type ID
    const { data: cropData } = await supabase
      .from("crop_types")
      .select("id")
      .eq("name", cropType || "Tomato")
      .single()

    // Get disease type ID
    const { data: diseaseData } = await supabase
      .from("disease_types")
      .select("id")
      .eq("name", aiResult.disease_name)
      .single()

    // Store analysis result in database
    const { data: analysisData, error: insertError } = await supabase
      .from("disease_analyses")
      .insert({
        user_id: user.id,
        image_url: imageUrl,
        crop_type_id: cropData?.id,
        detected_disease_id: diseaseData?.id,
        confidence_score: aiResult.confidence_score,
        severity_level: aiResult.severity_level,
        analysis_metadata: aiResult.metadata,
        location_data: location ? { coordinates: location } : null,
      })
      .select()
      .single()

    if (insertError) {
      console.error("Database insert error:", insertError)
      return NextResponse.json({ error: "Failed to save analysis" }, { status: 500 })
    }

    // Log analysis history
    await supabase.from("analysis_history").insert({
      user_id: user.id,
      analysis_id: analysisData.id,
      action_type: "created",
      notes: `AI analysis completed with ${(aiResult.confidence_score * 100).toFixed(1)}% confidence`,
    })

    return NextResponse.json({
      success: true,
      analysis: {
        id: analysisData.id,
        ...aiResult,
        crop_type: cropType,
        image_url: imageUrl,
      },
    })
  } catch (error) {
    console.error("Analysis error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
