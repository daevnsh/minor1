import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { RecentAnalyses } from "@/components/dashboard/recent-analyses"
import { DiseaseMap } from "@/components/dashboard/disease-map"
import { TrendChart } from "@/components/dashboard/trend-chart"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          <StatsCards />

          <div className="grid lg:grid-cols-2 gap-8">
            <TrendChart />
            <DiseaseMap />
          </div>

          <RecentAnalyses />
        </div>
      </main>
    </div>
  )
}
