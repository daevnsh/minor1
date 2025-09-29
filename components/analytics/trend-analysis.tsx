"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
} from "recharts"

const monthlyData = [
  { month: "Jan", healthy: 1200, diseased: 450, total: 1650 },
  { month: "Feb", healthy: 1350, diseased: 380, total: 1730 },
  { month: "Mar", healthy: 1480, diseased: 520, total: 2000 },
  { month: "Apr", healthy: 1620, diseased: 410, total: 2030 },
  { month: "May", healthy: 1780, diseased: 350, total: 2130 },
  { month: "Jun", healthy: 1950, diseased: 480, total: 2430 },
  { month: "Jul", healthy: 2100, diseased: 520, total: 2620 },
  { month: "Aug", healthy: 2250, diseased: 490, total: 2740 },
  { month: "Sep", healthy: 2180, diseased: 460, total: 2640 },
  { month: "Oct", healthy: 2050, diseased: 420, total: 2470 },
  { month: "Nov", healthy: 1920, diseased: 380, total: 2300 },
  { month: "Dec", healthy: 1850, diseased: 340, total: 2190 },
]

const weeklyData = [
  { week: "Week 1", accuracy: 92.5, responseTime: 2.8 },
  { week: "Week 2", accuracy: 93.2, responseTime: 2.6 },
  { week: "Week 3", accuracy: 94.1, responseTime: 2.4 },
  { week: "Week 4", accuracy: 94.8, responseTime: 2.3 },
]

const cropData = [
  { crop: "Tomato", cases: 3200, percentage: 35 },
  { crop: "Wheat", cases: 2400, percentage: 26 },
  { crop: "Rice", cases: 1800, percentage: 20 },
  { crop: "Cotton", cases: 1100, percentage: 12 },
  { crop: "Maize", cases: 650, percentage: 7 },
]

export function TrendAnalysis() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Trend Analysis</CardTitle>
        <CardDescription>
          Detailed analysis of disease patterns, performance metrics, and crop distribution
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="monthly" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="monthly">Monthly Trends</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="crops">Crop Analysis</TabsTrigger>
            <TabsTrigger value="seasonal">Seasonal</TabsTrigger>
          </TabsList>

          <TabsContent value="monthly" className="space-y-4">
            <div>
              <h4 className="font-medium mb-4">Disease Detection Trends (Monthly)</h4>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="healthy"
                    stackId="1"
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                    fillOpacity={0.6}
                    name="Healthy Crops"
                  />
                  <Area
                    type="monotone"
                    dataKey="diseased"
                    stackId="1"
                    stroke="hsl(var(--destructive))"
                    fill="hsl(var(--destructive))"
                    fillOpacity={0.6}
                    name="Diseased Crops"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>

          <TabsContent value="performance" className="space-y-4">
            <div>
              <h4 className="font-medium mb-4">AI Model Performance (Weekly)</h4>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="week" />
                  <YAxis yAxisId="left" domain={[90, 100]} />
                  <YAxis yAxisId="right" orientation="right" domain={[2, 3]} />
                  <Tooltip />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="accuracy"
                    stroke="hsl(var(--primary))"
                    strokeWidth={3}
                    name="Accuracy (%)"
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="responseTime"
                    stroke="hsl(var(--accent))"
                    strokeWidth={3}
                    name="Response Time (s)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>

          <TabsContent value="crops" className="space-y-4">
            <div>
              <h4 className="font-medium mb-4">Disease Cases by Crop Type</h4>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={cropData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="crop" type="category" width={80} />
                  <Tooltip />
                  <Bar dataKey="cases" fill="hsl(var(--primary))" name="Disease Cases" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>

          <TabsContent value="seasonal" className="space-y-4">
            <div>
              <h4 className="font-medium mb-4">Seasonal Disease Patterns</h4>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="total"
                    stroke="hsl(var(--primary))"
                    strokeWidth={3}
                    name="Total Analyses"
                  />
                </LineChart>
              </ResponsiveContainer>
              <div className="mt-4 p-4 rounded-lg bg-muted/50">
                <h5 className="font-medium mb-2">Seasonal Insights</h5>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Peak disease activity observed during monsoon months (Jun-Sep)</li>
                  <li>• Late blight cases increase significantly in humid conditions</li>
                  <li>• Winter months show lower disease incidence but higher accuracy</li>
                  <li>• Spring season optimal for preventive treatments</li>
                </ul>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
