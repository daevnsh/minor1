"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"

const diseaseData = [
  { name: "Late Blight", value: 35, color: "#ef4444" },
  { name: "Early Blight", value: 25, color: "#f97316" },
  { name: "Powdery Mildew", value: 20, color: "#eab308" },
  { name: "Leaf Spot", value: 12, color: "#22c55e" },
  { name: "Rust", value: 8, color: "#3b82f6" },
]

const severityData = [
  { name: "Low", value: 45, color: "#22c55e" },
  { name: "Medium", value: 35, color: "#eab308" },
  { name: "High", value: 20, color: "#ef4444" },
]

export function DiseaseAnalytics() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Disease Distribution</CardTitle>
        <CardDescription>Breakdown of detected diseases and severity levels</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-8">
          {/* Disease Types */}
          <div>
            <h4 className="font-medium mb-4">Most Common Diseases</h4>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={diseaseData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {diseaseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, "Percentage"]} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Severity Levels */}
          <div>
            <h4 className="font-medium mb-4">Severity Distribution</h4>
            <div className="space-y-3">
              {severityData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm font-medium">{item.name} Severity</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${item.value}%`,
                          backgroundColor: item.color,
                        }}
                      />
                    </div>
                    <span className="text-sm text-muted-foreground w-8">{item.value}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
