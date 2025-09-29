"use client"

import { useState, useEffect } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Globe } from "lucide-react"
import { i18n, languages, type Language } from "@/lib/i18n"

export function LanguageSelector() {
  const [currentLanguage, setCurrentLanguage] = useState<Language>("en")

  useEffect(() => {
    setCurrentLanguage(i18n.getLanguage())
  }, [])

  const handleLanguageChange = (language: Language) => {
    i18n.setLanguage(language)
    setCurrentLanguage(language)
    // Force re-render of the page
    window.location.reload()
  }

  return (
    <Select value={currentLanguage} onValueChange={handleLanguageChange}>
      <SelectTrigger className="w-32">
        <Globe className="h-4 w-4 mr-2" />
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(languages).map(([code, lang]) => (
          <SelectItem key={code} value={code}>
            <div className="flex items-center gap-2">
              <span className="text-sm">{lang.nativeName}</span>
              <span className="text-xs text-muted-foreground">({lang.name})</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
