"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { LanguageSelector } from "@/components/language-selector"
import { Menu, X, Leaf } from "lucide-react"
import { i18n } from "@/lib/i18n"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center space-x-2">
            <Leaf className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-foreground">{i18n.t("header.title")}</span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="#upload"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {i18n.t("header.diseaseDetection")}
            </Link>
            <Link
              href="#features"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {i18n.t("header.features")}
            </Link>
            <Link
              href="/dashboard"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {i18n.t("header.dashboard")}
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {i18n.t("header.about")}
            </Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <LanguageSelector />
            <Button variant="outline" size="sm">
              {i18n.t("header.signIn")}
            </Button>
            <Button size="sm">{i18n.t("header.getStarted")}</Button>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              <Link href="#upload" className="text-sm font-medium text-muted-foreground hover:text-foreground">
                {i18n.t("header.diseaseDetection")}
              </Link>
              <Link href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground">
                {i18n.t("header.features")}
              </Link>
              <Link href="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-foreground">
                {i18n.t("header.dashboard")}
              </Link>
              <Link href="/about" className="text-sm font-medium text-muted-foreground hover:text-foreground">
                {i18n.t("header.about")}
              </Link>
              <div className="flex flex-col space-y-2 pt-4">
                <LanguageSelector />
                <Button variant="outline" size="sm">
                  {i18n.t("header.signIn")}
                </Button>
                <Button size="sm">{i18n.t("header.getStarted")}</Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
