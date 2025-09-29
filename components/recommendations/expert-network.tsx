import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Users, Phone, Mail, MapPin, Star, MessageCircle } from "lucide-react"

const experts = [
  {
    id: 1,
    name: "Dr. Rajesh Kumar",
    title: "Plant Pathologist",
    specialization: "Fungal Diseases",
    location: "Punjab Agricultural University",
    rating: 4.9,
    experience: "15+ years",
    languages: ["English", "Hindi", "Punjabi"],
    availability: "Available",
    contact: {
      phone: "+91-98765-43210",
      email: "rajesh.kumar@pau.edu",
    },
  },
  {
    id: 2,
    name: "Dr. Priya Sharma",
    title: "Agricultural Extension Officer",
    specialization: "Integrated Pest Management",
    location: "Maharashtra State Dept.",
    rating: 4.8,
    experience: "12+ years",
    languages: ["English", "Hindi", "Marathi"],
    availability: "Busy",
    contact: {
      phone: "+91-98765-43211",
      email: "priya.sharma@maharashtra.gov.in",
    },
  },
  {
    id: 3,
    name: "Dr. Amit Singh",
    title: "Crop Protection Specialist",
    specialization: "Bacterial & Viral Diseases",
    location: "IARI, New Delhi",
    rating: 4.7,
    experience: "10+ years",
    languages: ["English", "Hindi"],
    availability: "Available",
    contact: {
      phone: "+91-98765-43212",
      email: "amit.singh@iari.res.in",
    },
  },
]

export function ExpertNetwork() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          Expert Network
        </CardTitle>
        <CardDescription>
          Connect with agricultural experts and extension officers for personalized advice
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {experts.map((expert) => (
            <div key={expert.id} className="p-4 rounded-lg border">
              <div className="flex items-start gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage
                    src={`/placeholder-icon.png?height=48&width=48&text=${expert.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}`}
                  />
                  <AvatarFallback>
                    {expert.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold">{expert.name}</h3>
                      <p className="text-sm text-muted-foreground">{expert.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <MapPin className="h-3 w-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{expert.location}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{expert.rating}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-3">
                    <Badge variant="secondary">{expert.specialization}</Badge>
                    <Badge variant="outline">{expert.experience}</Badge>
                    <Badge variant={expert.availability === "Available" ? "default" : "secondary"}>
                      {expert.availability}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-1 mt-2">
                    {expert.languages.map((lang) => (
                      <span key={lang} className="text-xs px-2 py-1 bg-muted rounded">
                        {lang}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2 mt-4">
                    <Button size="sm" className="flex-1">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Chat
                    </Button>
                    <Button size="sm" variant="outline">
                      <Phone className="h-4 w-4 mr-2" />
                      Call
                    </Button>
                    <Button size="sm" variant="outline">
                      <Mail className="h-4 w-4 mr-2" />
                      Email
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Button variant="outline" className="w-full mt-4 bg-transparent">
          View All Experts
        </Button>
      </CardContent>
    </Card>
  )
}
