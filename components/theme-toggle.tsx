"use client"

import { useState, useEffect } from "react"
import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useSettingsStore } from "@/lib/store"

export function ThemeToggle() {
  const { settings, updateSettings } = useSettingsStore()
  const [mounted, setMounted] = useState(false)

  // Ensure component is mounted before accessing theme
  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted) {
      if (settings.themeDark) {
        document.documentElement.classList.add("dark")
      } else {
        document.documentElement.classList.remove("dark")
      }
    }
  }, [settings.themeDark, mounted])

  if (!mounted) {
    return null
  }

  const toggleTheme = () => {
    updateSettings({ themeDark: !settings.themeDark })
  }

  return (
    <Button variant="ghost" size="icon" onClick={toggleTheme} className="relative" aria-label="Toggle theme">
      {settings.themeDark ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-neutral-700" />}
    </Button>
  )
}
