import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Activity, Users, AlertTriangle, CheckCircle, BarChart3, Target } from "lucide-react"

const overviewStats = [
  {
    title: "Total Analyses",
    value: "12,847",
    change: "+12.5%",
    trend: "up",
    icon: Activity,
    description: "Images analyzed this month",
  },
  {
    title: "Active Farmers",
    value: "3,241",
    change: "+18.2%",
    trend: "up",
    icon: Users,
    description: "Registered users",
  },
  {
    title: "Diseases Detected",
    value: "4,567",
    change: "-8.3%",
    trend: "down",
    icon: AlertTriangle,
    description: "Disease cases found",
  },
  {
    title: "Healthy Crops",
    value: "8,280",
    change: "+15.7%",
    trend: "up",
    icon: CheckCircle,
    description: "Healthy crop detections",
  },
  {
    title: "Accuracy Rate",
    value: "94.8%",
    change: "+2.1%",
    trend: "up",
    icon: Target,
    description: "AI model accuracy",
  },
  {
    title: "Response Time",
    value: "2.3s",
    change: "-12.5%",
    trend: "up",
    icon: BarChart3,
    description: "Average analysis time",
  },
]

export function OverviewCards() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
      {overviewStats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="flex items-center space-x-2 text-xs">
              <div className={`flex items-center ${stat.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                {stat.trend === "up" ? (
                  <TrendingUp className="h-3 w-3 mr-1" />
                ) : (
                  <TrendingDown className="h-3 w-3 mr-1" />
                )}
                {stat.change}
              </div>
              <span className="text-muted-foreground">vs last month</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
