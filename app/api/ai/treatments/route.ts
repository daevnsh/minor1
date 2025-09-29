import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(request: NextRequest) {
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

    const { searchParams } = new URL(request.url)
    const diseaseId = searchParams.get("diseaseId")
    const severity = searchParams.get("severity") || "Medium"

    if (!diseaseId) {
      return NextResponse.json({ error: "Disease ID is required" }, { status: 400 })
    }

    // Get treatment recommendations
    const { data: treatments, error } = await supabase
      .from("treatment_recommendations")
      .select(`
        *,
        disease_types (
          name,
          description,
          symptoms
        )
      `)
      .eq("disease_type_id", diseaseId)
      .eq("severity_level", severity)
      .order("effectiveness_rating", { ascending: false })

    if (error) {
      console.error("Database query error:", error)
      return NextResponse.json({ error: "Failed to fetch treatments" }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      treatments: treatments || [],
      severity_level: severity,
    })
  } catch (error) {
    console.error("Treatment fetch error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
