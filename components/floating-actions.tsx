"use client"

import { useState } from "react"
import { Lightbulb, GitBranch, Search, MessageSquare, Plus, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface FloatingActionsProps {
  onActionClick: (action: string) => void
  disabled?: boolean
}

const actions = [
  {
    id: "improve",
    icon: Lightbulb,
    label: "Improve",
    color: "bg-orange-500 hover:bg-orange-600"
  },
  {
    id: "align",
    icon: GitBranch,
    label: "Align",
    color: "bg-blue-500 hover:bg-blue-600"
  },
  {
    id: "fetch-similar",
    icon: Search,
    label: "Fetch Similar",
    color: "bg-purple-500 hover:bg-purple-600"
  },
  {
    id: "ask-wiki",
    icon: MessageSquare,
    label: "Ask Wiki",
    color: "bg-green-500 hover:bg-green-600"
  },
]

export function FloatingActions({ onActionClick, disabled }: FloatingActionsProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="fixed bottom-24 right-6 z-50">
      {/* OPCIÓN 3: FAB Menu */}
      
      {/* Floating action buttons - appear when menu is open */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 flex flex-col gap-3 mb-2 animate-in fade-in zoom-in-50 duration-200">
          {actions.map((action, index) => (
            <button
              key={action.id}
              onClick={() => {
                onActionClick(action.id)
                setIsOpen(false)
              }}
              disabled={disabled}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-full text-white font-medium shadow-lg transition-all hover:shadow-xl",
                action.color,
                disabled && "opacity-50 cursor-not-allowed"
              )}
              title={action.label}
            >
              <action.icon className="w-5 h-5" />
              <span className="text-sm whitespace-nowrap">{action.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Main FAB button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={disabled}
        className={cn(
          "flex items-center justify-center w-14 h-14 rounded-full text-white font-bold shadow-lg transition-all hover:shadow-xl",
          isOpen ? "bg-red-500 hover:bg-red-600" : "bg-primary hover:bg-primary/90",
          disabled && "opacity-50 cursor-not-allowed"
        )}
        title="Quick Actions"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <Plus className="w-6 h-6" />
        )}
      </button>
    </div>
  )
}
