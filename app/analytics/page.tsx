import { AnalyticsHeader } from "@/components/analytics/analytics-header"
import { OverviewCards } from "@/components/analytics/overview-cards"
import { DiseaseAnalytics } from "@/components/analytics/disease-analytics"
import { RegionalAnalysis } from "@/components/analytics/regional-analysis"
import { TrendAnalysis } from "@/components/analytics/trend-analysis"
import { ReportGenerator } from "@/components/analytics/report-generator"

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-background">
      <AnalyticsHeader />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          <OverviewCards />

          <div className="grid lg:grid-cols-2 gap-8">
            <DiseaseAnalytics />
            <RegionalAnalysis />
          </div>

          <TrendAnalysis />

          <ReportGenerator />
        </div>
      </main>
    </div>
  )
}
