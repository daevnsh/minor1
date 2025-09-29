// Disease detection utilities and types

export interface DiseaseAnalysis {
  disease: string
  scientificName: string
  confidence: number
  severity: "None" | "Low" | "Medium" | "High"
  status: "healthy" | "diseased" | "unknown"
  urgency: string
  symptoms: string[]
  causes: string[]
  treatments: string[]
  prevention: string[]
  timestamp: string
  metadata?: any
}

export interface ImageMetadata {
  cropType?: string
  location?: string
  growthStage?: string
  weatherConditions?: {
    temperature: number
    humidity: number
    rainfall: number
  }
}

export class DiseaseDetectionService {
  private static instance: DiseaseDetectionService

  static getInstance(): DiseaseDetectionService {
    if (!DiseaseDetectionService.instance) {
      DiseaseDetectionService.instance = new DiseaseDetectionService()
    }
    return DiseaseDetectionService.instance
  }

  async analyzeImage(imageFile: File, metadata?: ImageMetadata): Promise<DiseaseAnalysis> {
    try {
      // Convert image to base64
      const imageData = await this.fileToBase64(imageFile)

      // Call analysis API
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image: imageData,
          metadata,
        }),
      })

      if (!response.ok) {
        throw new Error("Analysis failed")
      }

      const result = await response.json()
      return result.analysis
    } catch (error) {
      console.error("Disease detection error:", error)
      throw new Error("Failed to analyze image")
    }
  }

  async getRecommendations(
    disease: string,
    severity: string,
    cropType: string,
    location?: string,
    weatherConditions?: any,
  ) {
    try {
      const response = await fetch("/api/recommendations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          disease,
          severity,
          cropType,
          location,
          weatherConditions,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to get recommendations")
      }

      return await response.json()
    } catch (error) {
      console.error("Recommendations error:", error)
      throw new Error("Failed to get recommendations")
    }
  }

  private fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = (error) => reject(error)
    })
  }

  validateImage(file: File): { valid: boolean; error?: string } {
    // Check file type
    if (!file.type.startsWith("image/")) {
      return { valid: false, error: "Please upload an image file" }
    }

    // Check file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      return { valid: false, error: "Image size should be less than 10MB" }
    }

    // Check image dimensions (basic validation)
    return { valid: true }
  }
}

export const diseaseDetection = DiseaseDetectionService.getInstance()
