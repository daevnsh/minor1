import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Leaf, Users } from "lucide-react"

const stats = [
  {
    title: "Total Analyses",
    value: "1,247",
    change: "+12%",
    trend: "up",
    icon: Leaf,
    description: "This month",
  },
  {
    title: "Healthy Crops",
    value: "892",
    change: "+8%",
    trend: "up",
    icon: CheckCircle,
    description: "Detected healthy",
  },
  {
    title: "Diseases Found",
    value: "355",
    change: "-5%",
    trend: "down",
    icon: AlertTriangle,
    description: "Early detection",
  },
  {
    title: "Active Farmers",
    value: "2,341",
    change: "+18%",
    trend: "up",
    icon: Users,
    description: "Using platform",
  },
]

export function StatsCards() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
              <div className={`flex items-center ${stat.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                {stat.trend === "up" ? (
                  <TrendingUp className="h-3 w-3 mr-1" />
                ) : (
                  <TrendingDown className="h-3 w-3 mr-1" />
                )}
                {stat.change}
              </div>
              <span>{stat.description}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
