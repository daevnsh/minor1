import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, Clock, Shield, BarChart3, Globe, Users, Smartphone, Database, AlertTriangle } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "AI-Powered Detection",
    description:
      "Advanced machine learning models trained on thousands of crop images for accurate disease identification.",
  },
  {
    icon: Clock,
    title: "Real-time Analysis",
    description: "Get instant results within seconds of uploading your crop images.",
  },
  {
    icon: Shield,
    title: "Early Prevention",
    description: "Detect diseases in early stages to prevent widespread crop damage and yield loss.",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Track disease trends, monitor crop health, and generate detailed reports.",
  },
  {
    icon: Globe,
    title: "Multi-language Support",
    description: "Available in multiple languages including English, Hindi, and regional languages.",
  },
  {
    icon: Users,
    title: "Expert Network",
    description: "Connect with agricultural experts and extension officers for additional support.",
  },
  {
    icon: Smartphone,
    title: "Mobile Friendly",
    description: "Works seamlessly on smartphones and tablets for field use.",
  },
  {
    icon: Database,
    title: "Comprehensive Database",
    description: "Extensive knowledge base of crop diseases, treatments, and best practices.",
  },
  {
    icon: AlertTriangle,
    title: "Risk Assessment",
    description: "Evaluate disease severity and get prioritized treatment recommendations.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Comprehensive Crop Protection Features</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to protect your crops and maximize your harvest with cutting-edge AI technology
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="h-full hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
