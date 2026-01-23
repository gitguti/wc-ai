"use client"

import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

type IconColor = "orange" | "blue" | "purple" | "green"

interface ActionCardProps {
  icon: LucideIcon
  title: string
  description?: string
  onClick?: () => void
  isActive?: boolean
  iconColor?: IconColor
}

const iconColorStyles: Record<IconColor, string> = {
  orange: "bg-primary/15 text-primary",
  blue: "bg-secondary/15 text-secondary",
  purple: "bg-purple-500/15 text-purple-600 dark:text-purple-400",
  green: "bg-green-500/15 text-green-600 dark:text-green-400",
}

export function ActionCard({ 
  icon: Icon, 
  title, 
  description, 
  onClick, 
  isActive,
  iconColor = "orange"
}: ActionCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "group flex flex-col items-start gap-4 p-5 rounded-xl border transition-all duration-200 text-left min-w-[200px] flex-1",
        "bg-card hover:border-border/80",
        isActive 
          ? "border-primary/50 shadow-sm" 
          : "border-border"
      )}
    >
      <div className={cn(
        "flex items-center justify-center w-10 h-10 rounded-lg transition-transform group-hover:scale-105",
        iconColorStyles[iconColor]
      )}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="space-y-1.5">
        <h3 className="font-semibold text-sm text-foreground">{title}</h3>
        {description && (
          <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
        )}
      </div>
    </button>
  )
}
