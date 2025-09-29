import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Download, ExternalLink, FileText, Video, ImageIcon } from "lucide-react"

const resources = [
  {
    id: 1,
    title: "Integrated Disease Management Guide",
    type: "PDF Guide",
    category: "Best Practices",
    description: "Comprehensive guide on integrated approaches to crop disease management",
    size: "2.5 MB",
    downloads: 1250,
    icon: FileText,
  },
  {
    id: 2,
    title: "Fungicide Application Techniques",
    type: "Video Tutorial",
    category: "Training",
    description: "Step-by-step video on proper fungicide application methods",
    duration: "15 min",
    views: 3400,
    icon: Video,
  },
  {
    id: 3,
    title: "Disease Identification Chart",
    type: "Visual Guide",
    category: "Reference",
    description: "Visual identification chart for common crop diseases",
    size: "5.2 MB",
    downloads: 890,
    icon: ImageIcon,
  },
  {
    id: 4,
    title: "Organic Treatment Methods",
    type: "Research Paper",
    category: "Research",
    description: "Latest research on organic and biological disease control methods",
    pages: 24,
    citations: 156,
    icon: FileText,
  },
  {
    id: 5,
    title: "Weather-Based Disease Forecasting",
    type: "Technical Report",
    category: "Technology",
    description: "Using weather data to predict disease outbreaks",
    size: "1.8 MB",
    downloads: 567,
    icon: FileText,
  },
]

export function ResourceLibrary() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookOpen className="h-5 w-5" />
          Resource Library
        </CardTitle>
        <CardDescription>Access guides, research papers, and educational materials</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {resources.map((resource) => (
            <div key={resource.id} className="p-4 rounded-lg border">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <resource.icon className="h-5 w-5 text-primary" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-sm">{resource.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{resource.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="outline" className="text-xs">
                      {resource.type}
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      {resource.category}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="text-xs text-muted-foreground">
                      {resource.size && `${resource.size} • `}
                      {resource.duration && `${resource.duration} • `}
                      {resource.pages && `${resource.pages} pages • `}
                      {resource.downloads && `${resource.downloads} downloads`}
                      {resource.views && `${resource.views} views`}
                      {resource.citations && `${resource.citations} citations`}
                    </div>

                    <div className="flex gap-1">
                      <Button size="sm" variant="ghost" className="h-8 px-2">
                        <Download className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="ghost" className="h-8 px-2">
                        <ExternalLink className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Button variant="outline" className="w-full mt-4 bg-transparent">
          Browse All Resources
        </Button>
      </CardContent>
    </Card>
  )
}
