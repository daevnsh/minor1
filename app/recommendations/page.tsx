import { RecommendationsHeader } from "@/components/recommendations/recommendations-header"
import { TreatmentPlanner } from "@/components/recommendations/treatment-planner"
import { ExpertNetwork } from "@/components/recommendations/expert-network"
import { ResourceLibrary } from "@/components/recommendations/resource-library"

export default function RecommendationsPage() {
  return (
    <div className="min-h-screen bg-background">
      <RecommendationsHeader />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          <TreatmentPlanner />

          <div className="grid lg:grid-cols-2 gap-8">
            <ExpertNetwork />
            <ResourceLibrary />
          </div>
        </div>
      </main>
    </div>
  )
}
