import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, AlertTriangle } from "lucide-react"

const hotspots = [
  { location: "Punjab Region", cases: 45, severity: "High", disease: "Late Blight" },
  { location: "Maharashtra", cases: 32, severity: "Medium", disease: "Leaf Spot" },
  { location: "Karnataka", cases: 28, severity: "Medium", disease: "Powdery Mildew" },
  { location: "Uttar Pradesh", cases: 19, severity: "Low", disease: "Rust" },
  { location: "Gujarat", cases: 15, severity: "Low", disease: "Bacterial Wilt" },
]

export function DiseaseMap() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5" />
          Disease Hotspots
        </CardTitle>
        <CardDescription>Regional disease outbreak monitoring</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {hotspots.map((hotspot, index) => (
            <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
              <div className="flex items-center gap-3">
                <AlertTriangle
                  className={`h-4 w-4 ${
                    hotspot.severity === "High"
                      ? "text-red-500"
                      : hotspot.severity === "Medium"
                        ? "text-orange-500"
                        : "text-yellow-500"
                  }`}
                />
                <div>
                  <div className="font-medium">{hotspot.location}</div>
                  <div className="text-sm text-muted-foreground">{hotspot.disease}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium">{hotspot.cases} cases</div>
                <Badge
                  variant={
                    hotspot.severity === "High"
                      ? "destructive"
                      : hotspot.severity === "Medium"
                        ? "secondary"
                        : "outline"
                  }
                >
                  {hotspot.severity}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
