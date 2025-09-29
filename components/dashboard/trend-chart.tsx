"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { month: "Jan", healthy: 120, diseased: 45 },
  { month: "Feb", healthy: 135, diseased: 38 },
  { month: "Mar", healthy: 148, diseased: 52 },
  { month: "Apr", healthy: 162, diseased: 41 },
  { month: "May", healthy: 178, diseased: 35 },
  { month: "Jun", healthy: 195, diseased: 48 },
]

export function TrendChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Disease Detection Trends</CardTitle>
        <CardDescription>Monthly comparison of healthy vs diseased crop detections</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="healthy" stroke="hsl(var(--primary))" strokeWidth={2} name="Healthy Crops" />
            <Line
              type="monotone"
              dataKey="diseased"
              stroke="hsl(var(--destructive))"
              strokeWidth={2}
              name="Diseased Crops"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
