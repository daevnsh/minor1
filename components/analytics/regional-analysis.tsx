import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, TrendingUp, TrendingDown } from "lucide-react"

const regionalData = [
  {
    region: "Punjab",
    totalCases: 1247,
    change: "+12%",
    trend: "up",
    topDisease: "Late Blight",
    riskLevel: "High",
  },
  {
    region: "Maharashtra",
    totalCases: 892,
    change: "-5%",
    trend: "down",
    topDisease: "Powdery Mildew",
    riskLevel: "Medium",
  },
  {
    region: "Karnataka",
    totalCases: 634,
    change: "+8%",
    trend: "up",
    topDisease: "Leaf Spot",
    riskLevel: "Medium",
  },
  {
    region: "Uttar Pradesh",
    totalCases: 567,
    change: "+15%",
    trend: "up",
    topDisease: "Rust",
    riskLevel: "Low",
  },
  {
    region: "Gujarat",
    totalCases: 423,
    change: "-3%",
    trend: "down",
    topDisease: "Early Blight",
    riskLevel: "Low",
  },
  {
    region: "Rajasthan",
    totalCases: 298,
    change: "+22%",
    trend: "up",
    topDisease: "Bacterial Wilt",
    riskLevel: "Medium",
  },
]

export function RegionalAnalysis() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5" />
          Regional Analysis
        </CardTitle>
        <CardDescription>Disease patterns and trends across different regions</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {regionalData.map((region, index) => (
            <div key={index} className="p-4 rounded-lg border">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold">{region.region}</h3>
                <Badge
                  variant={
                    region.riskLevel === "High"
                      ? "destructive"
                      : region.riskLevel === "Medium"
                        ? "secondary"
                        : "outline"
                  }
                >
                  {region.riskLevel} Risk
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Total Cases:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{region.totalCases}</span>
                    <div
                      className={`flex items-center text-xs ${
                        region.trend === "up" ? "text-red-600" : "text-green-600"
                      }`}
                    >
                      {region.trend === "up" ? (
                        <TrendingUp className="h-3 w-3 mr-1" />
                      ) : (
                        <TrendingDown className="h-3 w-3 mr-1" />
                      )}
                      {region.change}
                    </div>
                  </div>
                </div>

                <div>
                  <span className="text-muted-foreground">Top Disease:</span>
                  <div className="font-medium">{region.topDisease}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
