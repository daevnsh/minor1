"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Upload, Camera, AlertTriangle, CheckCircle, Leaf, MapPin, Info, Download } from "lucide-react"
import { cn } from "@/lib/utils"
import { diseaseDetection, type DiseaseAnalysis, type ImageMetadata } from "@/lib/disease-detection"
import { i18n } from "@/lib/i18n"

export function UploadSection() {
  const [isDragging, setIsDragging] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<DiseaseAnalysis | null>(null)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)

  // Metadata form state
  const [metadata, setMetadata] = useState<ImageMetadata>({
    cropType: "",
    location: "",
    growthStage: "",
  })

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0 && files[0].type.startsWith("image/")) {
      handleImageUpload(files[0])
    }
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleImageUpload(file)
    }
  }

  const handleImageUpload = async (file: File) => {
    setError(null)

    // Validate image
    const validation = diseaseDetection.validateImage(file)
    if (!validation.valid) {
      setError(validation.error || "Invalid image")
      return
    }

    // Display image preview
    const reader = new FileReader()
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string)
    }
    reader.readAsDataURL(file)

    // Start analysis
    await analyzeImage(file)
  }

  const analyzeImage = async (file: File) => {
    setIsAnalyzing(true)
    setProgress(0)

    try {
      // Simulate progress updates
      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval)
            return 90
          }
          return prev + 10
        })
      }, 200)

      // Perform actual analysis
      const result = await diseaseDetection.analyzeImage(file, metadata)

      clearInterval(progressInterval)
      setProgress(100)

      setTimeout(() => {
        setAnalysisResult(result)
        setIsAnalyzing(false)
        setProgress(0)
      }, 500)
    } catch (error) {
      console.error("Analysis failed:", error)
      setError("Failed to analyze image. Please try again.")
      setIsAnalyzing(false)
      setProgress(0)
    }
  }

  const resetUpload = () => {
    setUploadedImage(null)
    setAnalysisResult(null)
    setError(null)
    setProgress(0)
  }

  const downloadReport = () => {
    if (!analysisResult) return

    const report = {
      analysis: analysisResult,
      metadata,
      generatedAt: new Date().toISOString(),
    }

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `crop-analysis-${Date.now()}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <section id="upload" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{i18n.t("upload.title")}</h2>
            <p className="text-lg text-muted-foreground">{i18n.t("upload.description")}</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Image Upload Card */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="h-5 w-5" />
                  {i18n.t("upload.imageUpload")}
                </CardTitle>
                <CardDescription>{i18n.t("upload.imageUploadDesc")}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div
                  className={cn(
                    "border-2 border-dashed rounded-lg p-6 text-center transition-colors",
                    isDragging ? "border-primary bg-primary/5" : "border-muted-foreground/25",
                    uploadedImage && "border-primary",
                  )}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  {uploadedImage ? (
                    <div className="space-y-4">
                      <img
                        src={uploadedImage || "/placeholder.svg"}
                        alt="Uploaded crop"
                        className="max-h-48 mx-auto rounded-lg object-cover"
                      />
                      <Button onClick={resetUpload} variant="outline" size="sm">
                        {i18n.t("upload.uploadDifferentImage")}
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Upload className="h-12 w-12 mx-auto text-muted-foreground" />
                      <div>
                        <p className="font-medium">{i18n.t("upload.dropImage")}</p>
                        <p className="text-sm text-muted-foreground">{i18n.t("upload.clickToBrowse")}</p>
                        <p className="text-xs text-muted-foreground mt-2">{i18n.t("upload.supportedFormats")}</p>
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileSelect}
                        className="hidden"
                        id="file-upload"
                      />
                      <Button asChild>
                        <label htmlFor="file-upload" className="cursor-pointer">
                          {i18n.t("upload.chooseFile")}
                        </label>
                      </Button>
                    </div>
                  )}
                </div>

                {/* Metadata Form */}
                <div className="space-y-4 pt-4 border-t">
                  <h4 className="font-medium text-sm">{i18n.t("upload.additionalInfo")}</h4>

                  <div className="space-y-3">
                    <div>
                      <Label htmlFor="crop-type" className="text-xs">
                        {i18n.t("upload.cropType")}
                      </Label>
                      <Select
                        value={metadata.cropType}
                        onValueChange={(value) => setMetadata((prev) => ({ ...prev, cropType: value }))}
                      >
                        <SelectTrigger id="crop-type">
                          <SelectValue placeholder={i18n.t("upload.selectCrop")} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tomato">{i18n.t("upload.tomato")}</SelectItem>
                          <SelectItem value="wheat">{i18n.t("upload.wheat")}</SelectItem>
                          <SelectItem value="rice">{i18n.t("upload.rice")}</SelectItem>
                          <SelectItem value="cotton">{i18n.t("upload.cotton")}</SelectItem>
                          <SelectItem value="maize">{i18n.t("upload.maize")}</SelectItem>
                          <SelectItem value="potato">{i18n.t("upload.potato")}</SelectItem>
                          <SelectItem value="other">{i18n.t("upload.other")}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="location" className="text-xs">
                        {i18n.t("upload.location")}
                      </Label>
                      <Input
                        id="location"
                        placeholder={i18n.t("upload.locationPlaceholder")}
                        value={metadata.location}
                        onChange={(e) => setMetadata((prev) => ({ ...prev, location: e.target.value }))}
                      />
                    </div>

                    <div>
                      <Label htmlFor="growth-stage" className="text-xs">
                        {i18n.t("upload.growthStage")}
                      </Label>
                      <Select
                        value={metadata.growthStage}
                        onValueChange={(value) => setMetadata((prev) => ({ ...prev, growthStage: value }))}
                      >
                        <SelectTrigger id="growth-stage">
                          <SelectValue placeholder={i18n.t("upload.selectStage")} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="seedling">{i18n.t("upload.seedling")}</SelectItem>
                          <SelectItem value="vegetative">{i18n.t("upload.vegetative")}</SelectItem>
                          <SelectItem value="flowering">{i18n.t("upload.flowering")}</SelectItem>
                          <SelectItem value="fruiting">{i18n.t("upload.fruiting")}</SelectItem>
                          <SelectItem value="maturity">{i18n.t("upload.maturity")}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {error && (
                  <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                    <p className="text-sm text-destructive">{error}</p>
                  </div>
                )}

                {isAnalyzing && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Leaf className="h-4 w-4 animate-pulse text-primary" />
                      <span className="text-sm font-medium">{i18n.t("upload.analyzing")}</span>
                    </div>
                    <Progress value={progress} className="w-full" />
                    <p className="text-xs text-muted-foreground">{i18n.t("upload.processingAI")}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Analysis Results Card */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {analysisResult?.status === "healthy" ? (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  ) : analysisResult?.status === "diseased" ? (
                    <AlertTriangle className="h-5 w-5 text-orange-500" />
                  ) : (
                    <Leaf className="h-5 w-5" />
                  )}
                  {i18n.t("upload.analysisResults")}
                </CardTitle>
                <CardDescription>{i18n.t("upload.analysisResultsDesc")}</CardDescription>
              </CardHeader>
              <CardContent>
                {!analysisResult && !isAnalyzing && (
                  <div className="text-center py-12 text-muted-foreground">
                    <Info className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p className="text-lg font-medium mb-2">{i18n.t("upload.uploadToSeeResults")}</p>
                    <p className="text-sm">{i18n.t("upload.aiAnalysis")}</p>
                  </div>
                )}

                {isAnalyzing && (
                  <div className="text-center py-12">
                    <div className="animate-pulse space-y-4">
                      <div className="h-6 bg-muted rounded w-3/4 mx-auto"></div>
                      <div className="h-4 bg-muted rounded w-1/2 mx-auto"></div>
                      <div className="h-4 bg-muted rounded w-2/3 mx-auto"></div>
                      <div className="space-y-2 mt-6">
                        <div className="h-3 bg-muted rounded w-full"></div>
                        <div className="h-3 bg-muted rounded w-5/6"></div>
                        <div className="h-3 bg-muted rounded w-4/6"></div>
                      </div>
                    </div>
                  </div>
                )}

                {analysisResult && (
                  <div className="space-y-6">
                    {/* Disease Information */}
                    <div className="p-4 rounded-lg border bg-card">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold text-lg">
                          {i18n.t(`diseases.${analysisResult.disease}`) || analysisResult.disease}
                        </h3>
                        <Badge variant={analysisResult.status === "healthy" ? "default" : "destructive"}>
                          {analysisResult.confidence}% {i18n.t("upload.confidence")}
                        </Badge>
                      </div>

                      {analysisResult.scientificName !== "N/A" && (
                        <p className="text-sm text-muted-foreground italic mb-2">{analysisResult.scientificName}</p>
                      )}

                      {analysisResult.status === "diseased" && (
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-muted-foreground">{i18n.t("upload.severity")}:</span>
                          <Badge
                            variant={
                              analysisResult.severity === "High"
                                ? "destructive"
                                : analysisResult.severity === "Medium"
                                  ? "secondary"
                                  : "outline"
                            }
                          >
                            {analysisResult.severity}
                          </Badge>
                          <span className="text-muted-foreground">•</span>
                          <span className="text-orange-600 font-medium">{analysisResult.urgency}</span>
                        </div>
                      )}
                    </div>

                    {/* Symptoms */}
                    {analysisResult.symptoms.length > 0 && (
                      <div>
                        <h4 className="font-medium mb-3 flex items-center gap-2">
                          <Info className="h-4 w-4" />
                          {i18n.t("upload.symptomsDetected")}
                        </h4>
                        <ul className="space-y-2">
                          {analysisResult.symptoms.map((symptom, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm">
                              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                              {symptom}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Immediate Treatments */}
                    <div>
                      <h4 className="font-medium mb-3 flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        {analysisResult.status === "healthy"
                          ? i18n.t("upload.maintenanceRecommendations")
                          : i18n.t("upload.treatmentRecommendations")}
                      </h4>
                      <ul className="space-y-2">
                        {analysisResult.treatments.map((treatment, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                            {treatment}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Prevention Measures */}
                    {analysisResult.prevention.length > 0 && (
                      <div>
                        <h4 className="font-medium mb-3">{i18n.t("upload.preventionMeasures")}</h4>
                        <ul className="space-y-2">
                          {analysisResult.prevention.map((measure, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground mt-2 flex-shrink-0" />
                              {measure}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
                      <Button className="flex-1">
                        <MapPin className="h-4 w-4 mr-2" />
                        {i18n.t("upload.findLocalExpert")}
                      </Button>
                      <Button variant="outline" onClick={downloadReport}>
                        <Download className="h-4 w-4 mr-2" />
                        {i18n.t("upload.downloadReport")}
                      </Button>
                    </div>

                    {/* Analysis Metadata */}
                    <div className="text-xs text-muted-foreground pt-2 border-t">
                      <p>
                        {i18n.t("upload.analysisCompleted")} {new Date(analysisResult.timestamp).toLocaleString()}
                      </p>
                      {metadata.cropType && (
                        <p>
                          {i18n.t("upload.crop")}: {metadata.cropType}
                        </p>
                      )}
                      {metadata.location && (
                        <p>
                          {i18n.t("upload.location")}: {metadata.location}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
