"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { FileText, Download, Mail, Calendar, BarChart3 } from "lucide-react"

export function ReportGenerator() {
  const [reportType, setReportType] = useState("")
  const [dateRange, setDateRange] = useState("")
  const [regions, setRegions] = useState<string[]>([])
  const [metrics, setMetrics] = useState<string[]>([])
  const [isGenerating, setIsGenerating] = useState(false)

  const availableRegions = ["Punjab", "Maharashtra", "Karnataka", "Uttar Pradesh", "Gujarat", "Rajasthan"]
  const availableMetrics = [
    "Disease Detection Accuracy",
    "Response Time Analysis",
    "Regional Distribution",
    "Seasonal Trends",
    "Crop-wise Analysis",
    "Severity Assessment",
  ]

  const handleRegionChange = (region: string, checked: boolean) => {
    if (checked) {
      setRegions([...regions, region])
    } else {
      setRegions(regions.filter((r) => r !== region))
    }
  }

  const handleMetricChange = (metric: string, checked: boolean) => {
    if (checked) {
      setMetrics([...metrics, metric])
    } else {
      setMetrics(metrics.filter((m) => m !== metric))
    }
  }

  const generateReport = () => {
    setIsGenerating(true)
    // Simulate report generation
    setTimeout(() => {
      setIsGenerating(false)
      // In a real app, this would trigger the actual report generation
      alert("Report generated successfully!")
    }, 3000)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Report Generator
        </CardTitle>
        <CardDescription>Generate custom reports for analysis and sharing</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Report Configuration */}
          <div className="space-y-6">
            <div>
              <Label htmlFor="report-type">Report Type</Label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger id="report-type">
                  <SelectValue placeholder="Select report type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="summary">Executive Summary</SelectItem>
                  <SelectItem value="detailed">Detailed Analysis</SelectItem>
                  <SelectItem value="regional">Regional Report</SelectItem>
                  <SelectItem value="performance">Performance Report</SelectItem>
                  <SelectItem value="trends">Trend Analysis</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="date-range">Date Range</Label>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger id="date-range">
                  <SelectValue placeholder="Select date range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7days">Last 7 days</SelectItem>
                  <SelectItem value="30days">Last 30 days</SelectItem>
                  <SelectItem value="90days">Last 3 months</SelectItem>
                  <SelectItem value="1year">Last year</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Regions to Include</Label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {availableRegions.map((region) => (
                  <div key={region} className="flex items-center space-x-2">
                    <Checkbox
                      id={`region-${region}`}
                      checked={regions.includes(region)}
                      onCheckedChange={(checked) => handleRegionChange(region, checked as boolean)}
                    />
                    <Label htmlFor={`region-${region}`} className="text-sm">
                      {region}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label>Metrics to Include</Label>
              <div className="space-y-2 mt-2">
                {availableMetrics.map((metric) => (
                  <div key={metric} className="flex items-center space-x-2">
                    <Checkbox
                      id={`metric-${metric}`}
                      checked={metrics.includes(metric)}
                      onCheckedChange={(checked) => handleMetricChange(metric, checked as boolean)}
                    />
                    <Label htmlFor={`metric-${metric}`} className="text-sm">
                      {metric}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Report Preview & Actions */}
          <div className="space-y-6">
            <div className="p-4 rounded-lg border bg-muted/30">
              <h4 className="font-medium mb-3 flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                Report Preview
              </h4>

              {reportType && dateRange ? (
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="font-medium">Type:</span> {reportType}
                  </div>
                  <div>
                    <span className="font-medium">Period:</span> {dateRange}
                  </div>
                  <div>
                    <span className="font-medium">Regions:</span>{" "}
                    {regions.length > 0 ? regions.join(", ") : "All regions"}
                  </div>
                  <div>
                    <span className="font-medium">Metrics:</span> {metrics.length} selected
                  </div>

                  <div className="pt-3 border-t">
                    <h5 className="font-medium mb-2">Estimated Content:</h5>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      <li>• Executive summary with key insights</li>
                      <li>• Statistical analysis and trends</li>
                      <li>• Visual charts and graphs</li>
                      <li>• Regional breakdown and comparisons</li>
                      <li>• Recommendations and action items</li>
                    </ul>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">Select report type and date range to see preview</p>
              )}
            </div>

            <div className="space-y-3">
              <div>
                <Label htmlFor="report-title">Report Title (Optional)</Label>
                <Input id="report-title" placeholder="e.g., Monthly Disease Analysis Report" />
              </div>

              <div>
                <Label htmlFor="recipient-email">Email Recipients (Optional)</Label>
                <Input id="recipient-email" placeholder="email1@example.com, email2@example.com" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Button onClick={generateReport} disabled={!reportType || !dateRange || isGenerating} className="w-full">
                {isGenerating ? (
                  <>Generating Report...</>
                ) : (
                  <>
                    <Download className="h-4 w-4 mr-2" />
                    Generate Report
                  </>
                )}
              </Button>

              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule
                </Button>
                <Button variant="outline" size="sm">
                  <Mail className="h-4 w-4 mr-2" />
                  Email
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
