import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, Zap, Users } from "lucide-react"
import { i18n } from "@/lib/i18n"

export function HeroSection() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
            <Shield className="h-4 w-4 mr-2" />
            Protecting Crops with AI Technology
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-balance mb-6">
            {i18n.t("hero.title")}
            <span className="text-primary block">{i18n.t("hero.subtitle")}</span>
          </h1>

          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto mb-10">
            {i18n.t("hero.description")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button size="lg" className="text-lg px-8 py-6">
              {i18n.t("hero.startDetection")}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
              {i18n.t("hero.viewDashboard")}
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="font-semibold mb-2">{i18n.t("hero.instantAnalysis")}</h3>
              <p className="text-sm text-muted-foreground">{i18n.t("hero.instantAnalysisDesc")}</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="font-semibold mb-2">{i18n.t("hero.accuracy")}</h3>
              <p className="text-sm text-muted-foreground">{i18n.t("hero.accuracyDesc")}</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="font-semibold mb-2">{i18n.t("hero.expertApproved")}</h3>
              <p className="text-sm text-muted-foreground">{i18n.t("hero.expertApprovedDesc")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
