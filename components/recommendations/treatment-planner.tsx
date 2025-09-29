"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Calendar, Clock, AlertTriangle, CheckCircle, Droplets, Thermometer, Wind, Sun } from "lucide-react"

interface TreatmentPlan {
  immediate: Array<{ action: string; priority: "high" | "medium" | "low"; timeline: string }>
  shortTerm: Array<{ action: string; priority: "high" | "medium" | "low"; timeline: string }>
  longTerm: Array<{ action: string; priority: "high" | "medium" | "low"; timeline: string }>
  preventive: Array<{ action: string; priority: "high" | "medium" | "low"; timeline: string }>
}

export function TreatmentPlanner() {
  const [selectedDisease, setSelectedDisease] = useState("")
  const [cropType, setCropType] = useState("")
  const [severity, setSeverity] = useState("")
  const [location, setLocation] = useState("")
  const [fieldSize, setFieldSize] = useState("")
  const [notes, setNotes] = useState("")
  const [treatmentPlan, setTreatmentPlan] = useState<TreatmentPlan | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const generateTreatmentPlan = async () => {
    setIsGenerating(true)

    // Simulate API call
    setTimeout(() => {
      const mockPlan: TreatmentPlan = {
        immediate: [
          { action: "Apply copper-based fungicide (Bordeaux mixture)", priority: "high", timeline: "0-24 hours" },
          { action: "Remove and destroy infected plant parts", priority: "high", timeline: "0-24 hours" },
          { action: "Improve field drainage and air circulation", priority: "medium", timeline: "1-3 days" },
        ],
        shortTerm: [
          { action: "Monitor plants daily for disease progression", priority: "high", timeline: "1-2 weeks" },
          { action: "Apply preventive fungicide spray weekly", priority: "medium", timeline: "2-4 weeks" },
          { action: "Adjust irrigation to avoid leaf wetness", priority: "medium", timeline: "1-2 weeks" },
        ],
        longTerm: [
          { action: "Plant resistant varieties in next season", priority: "high", timeline: "Next season" },
          { action: "Implement crop rotation with non-host crops", priority: "medium", timeline: "Next season" },
          { action: "Install drip irrigation system", priority: "low", timeline: "3-6 months" },
        ],
        preventive: [
          { action: "Regular field inspection and monitoring", priority: "high", timeline: "Ongoing" },
          { action: "Maintain proper plant spacing", priority: "medium", timeline: "Ongoing" },
          { action: "Remove crop residues after harvest", priority: "medium", timeline: "Post-harvest" },
        ],
      }

      setTreatmentPlan(mockPlan)
      setIsGenerating(false)
    }, 2000)
  }

  const getPriorityColor = (priority: "high" | "medium" | "low") => {
    switch (priority) {
      case "high":
        return "destructive"
      case "medium":
        return "secondary"
      case "low":
        return "outline"
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Treatment Plan Generator
          </CardTitle>
          <CardDescription>
            Create a customized treatment plan based on your specific crop disease and conditions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            <div>
              <Label htmlFor="disease">Disease Type</Label>
              <Select value={selectedDisease} onValueChange={setSelectedDisease}>
                <SelectTrigger id="disease">
                  <SelectValue placeholder="Select disease" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="late_blight">Late Blight</SelectItem>
                  <SelectItem value="early_blight">Early Blight</SelectItem>
                  <SelectItem value="powdery_mildew">Powdery Mildew</SelectItem>
                  <SelectItem value="rust">Rust</SelectItem>
                  <SelectItem value="leaf_spot">Leaf Spot</SelectItem>
                  <SelectItem value="bacterial_wilt">Bacterial Wilt</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="crop">Crop Type</Label>
              <Select value={cropType} onValueChange={setCropType}>
                <SelectTrigger id="crop">
                  <SelectValue placeholder="Select crop" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tomato">Tomato</SelectItem>
                  <SelectItem value="potato">Potato</SelectItem>
                  <SelectItem value="wheat">Wheat</SelectItem>
                  <SelectItem value="rice">Rice</SelectItem>
                  <SelectItem value="cotton">Cotton</SelectItem>
                  <SelectItem value="maize">Maize</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="severity">Severity Level</Label>
              <Select value={severity} onValueChange={setSeverity}>
                <SelectTrigger id="severity">
                  <SelectValue placeholder="Select severity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low (1-25% affected)</SelectItem>
                  <SelectItem value="medium">Medium (26-50% affected)</SelectItem>
                  <SelectItem value="high">High (51-75% affected)</SelectItem>
                  <SelectItem value="severe">Severe (&gt;75% affected)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                placeholder="e.g., Punjab, India"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="field-size">Field Size (acres)</Label>
              <Input
                id="field-size"
                placeholder="e.g., 5"
                value={fieldSize}
                onChange={(e) => setFieldSize(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="notes">Additional Notes</Label>
              <Textarea
                id="notes"
                placeholder="Any specific conditions or observations..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="min-h-[80px]"
              />
            </div>
          </div>

          <Button
            onClick={generateTreatmentPlan}
            disabled={!selectedDisease || !cropType || !severity || isGenerating}
            className="w-full"
          >
            {isGenerating ? "Generating Plan..." : "Generate Treatment Plan"}
          </Button>
        </CardContent>
      </Card>

      {treatmentPlan && (
        <Card>
          <CardHeader>
            <CardTitle>Your Customized Treatment Plan</CardTitle>
            <CardDescription>Follow this step-by-step plan to effectively manage the disease</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="immediate" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="immediate">Immediate</TabsTrigger>
                <TabsTrigger value="short-term">Short Term</TabsTrigger>
                <TabsTrigger value="long-term">Long Term</TabsTrigger>
                <TabsTrigger value="preventive">Preventive</TabsTrigger>
              </TabsList>

              <TabsContent value="immediate" className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                  <h3 className="font-semibold">Immediate Actions (0-24 hours)</h3>
                </div>
                {treatmentPlan.immediate.map((action, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg border">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                    <div className="flex-1">
                      <p className="font-medium">{action.action}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant={getPriorityColor(action.priority)}>{action.priority} priority</Badge>
                        <span className="text-sm text-muted-foreground">
                          <Clock className="h-3 w-3 inline mr-1" />
                          {action.timeline}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="short-term" className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="h-5 w-5 text-orange-500" />
                  <h3 className="font-semibold">Short Term Actions (1-4 weeks)</h3>
                </div>
                {treatmentPlan.shortTerm.map((action, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg border">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                    <div className="flex-1">
                      <p className="font-medium">{action.action}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant={getPriorityColor(action.priority)}>{action.priority} priority</Badge>
                        <span className="text-sm text-muted-foreground">
                          <Clock className="h-3 w-3 inline mr-1" />
                          {action.timeline}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="long-term" className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="h-5 w-5 text-blue-500" />
                  <h3 className="font-semibold">Long Term Planning (Next season)</h3>
                </div>
                {treatmentPlan.longTerm.map((action, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg border">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                    <div className="flex-1">
                      <p className="font-medium">{action.action}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant={getPriorityColor(action.priority)}>{action.priority} priority</Badge>
                        <span className="text-sm text-muted-foreground">
                          <Clock className="h-3 w-3 inline mr-1" />
                          {action.timeline}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="preventive" className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <h3 className="font-semibold">Preventive Measures (Ongoing)</h3>
                </div>
                {treatmentPlan.preventive.map((action, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg border">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                    <div className="flex-1">
                      <p className="font-medium">{action.action}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant={getPriorityColor(action.priority)}>{action.priority} priority</Badge>
                        <span className="text-sm text-muted-foreground">
                          <Clock className="h-3 w-3 inline mr-1" />
                          {action.timeline}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </TabsContent>
            </Tabs>

            {/* Weather Considerations */}
            <div className="mt-6 p-4 rounded-lg bg-muted/50">
              <h4 className="font-medium mb-3 flex items-center gap-2">
                <Sun className="h-4 w-4" />
                Weather Considerations
              </h4>
              <div className="grid sm:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Thermometer className="h-4 w-4 text-orange-500" />
                  <span>Apply treatments during cooler hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <Droplets className="h-4 w-4 text-blue-500" />
                  <span>Avoid spraying before rain</span>
                </div>
                <div className="flex items-center gap-2">
                  <Wind className="h-4 w-4 text-gray-500" />
                  <span>Consider wind direction for spraying</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
