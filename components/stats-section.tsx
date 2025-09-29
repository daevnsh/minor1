import { Card, CardContent } from "@/components/ui/card"

const stats = [
  {
    value: "95%",
    label: "Detection Accuracy",
    description: "Validated against expert diagnoses",
  },
  {
    value: "40%",
    label: "Yield Loss Prevention",
    description: "Average crop loss reduction",
  },
  {
    value: "50+",
    label: "Crop Diseases",
    description: "Supported disease types",
  },
  {
    value: "10K+",
    label: "Farmers Helped",
    description: "Active users worldwide",
  },
]

export function StatsSection() {
  return (
    <section className="py-20 bg-primary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Proven Results in Agriculture</h2>
          <p className="text-lg text-muted-foreground">Trusted by farmers and agricultural experts worldwide</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center">
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="font-semibold mb-1">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.description}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
