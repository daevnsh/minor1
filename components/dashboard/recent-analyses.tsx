import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, AlertTriangle, Clock, Eye } from "lucide-react"

const analyses = [
  {
    id: "1",
    crop: "Tomato",
    result: "Late Blight",
    confidence: 94,
    severity: "High",
    status: "diseased",
    timestamp: "2 hours ago",
    farmer: "Rajesh Kumar",
  },
  {
    id: "2",
    crop: "Wheat",
    result: "Healthy",
    confidence: 98,
    severity: "None",
    status: "healthy",
    timestamp: "4 hours ago",
    farmer: "Priya Sharma",
  },
  {
    id: "3",
    crop: "Rice",
    result: "Leaf Spot",
    confidence: 87,
    severity: "Medium",
    status: "diseased",
    timestamp: "6 hours ago",
    farmer: "Amit Singh",
  },
  {
    id: "4",
    crop: "Cotton",
    result: "Healthy",
    confidence: 96,
    severity: "None",
    status: "healthy",
    timestamp: "8 hours ago",
    farmer: "Sunita Patel",
  },
  {
    id: "5",
    crop: "Maize",
    result: "Rust",
    confidence: 91,
    severity: "Low",
    status: "diseased",
    timestamp: "1 day ago",
    farmer: "Vikram Reddy",
  },
]

export function RecentAnalyses() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Recent Analyses
        </CardTitle>
        <CardDescription>Latest crop disease detection results</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {analyses.map((analysis) => (
            <div key={analysis.id} className="flex items-center justify-between p-4 rounded-lg border">
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-muted">
                  {analysis.status === "healthy" ? (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-orange-500" />
                  )}
                </div>
                <div>
                  <div className="font-medium">
                    {analysis.crop} - {analysis.result}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    By {analysis.farmer} • {analysis.timestamp}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-sm font-medium">{analysis.confidence}% confidence</div>
                  {analysis.status === "diseased" && (
                    <Badge
                      variant={
                        analysis.severity === "High"
                          ? "destructive"
                          : analysis.severity === "Medium"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {analysis.severity} severity
                    </Badge>
                  )}
                </div>
                <Button variant="ghost" size="sm">
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
