"use client"

import React from "react"

import { useState, useRef, useEffect } from "react"
import { Send, Mic, Plus, BookOpen, Lightbulb, GitBranch, Search, MessageSquare, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ActionOption {
  id: string
  icon: React.ComponentType<{ className?: string }>
  label: string
  shortcut: string
}

interface ChatInputProps {
  onSend: (message: string) => void
  onActionClick?: (action: string) => void
  placeholder?: string
  disabled?: boolean
}

export function ChatInput({ onSend, onActionClick, placeholder = "Ask or search for anything...", disabled }: ChatInputProps) {
  const [value, setValue] = useState("")
  const [showQuickActions, setShowQuickActions] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const quickActions: ActionOption[] = [
    { id: "improve", icon: Lightbulb, label: "Improve", shortcut: "/improve" },
    { id: "align", icon: GitBranch, label: "Align", shortcut: "/align" },
    { id: "fetch-similar", icon: Search, label: "Fetch Similar", shortcut: "/fetch" },
    { id: "ask-wiki", icon: MessageSquare, label: "Ask Wiki", shortcut: "/wiki" },
  ]

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`
    }
  }, [value])

  // Detect slash commands (Opción 4)
  useEffect(() => {
    if (value.startsWith("/")) {
      setShowQuickActions(true)
    } else {
      setShowQuickActions(false)
    }
  }, [value])

  const handleSubmit = () => {
    if (value.trim() && !disabled) {
      onSend(value.trim())
      setValue("")
      setShowQuickActions(false)
    }
  }

  const handleActionClick = (actionId: string) => {
    onActionClick?.(actionId)
    setValue("")
    setShowQuickActions(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <div className="relative">
      <div className={cn(
        "flex flex-col rounded-2xl border bg-card shadow-sm transition-all",
        "focus-within:border-primary/50"
      )}>
        {/* Input row */}
        <div className="flex items-center gap-2 p-3">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground shrink-0"
          >
            <Plus className="h-4 w-4" />
            <span className="sr-only">Add attachment</span>
          </Button>
          
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            rows={1}
            className={cn(
              "flex-1 resize-none bg-transparent text-sm",
              "placeholder:text-muted-foreground focus:outline-none",
              "min-h-[24px] max-h-[200px] py-1"
            )}
          />
          
          {/* OPCIÓN 5: Quick action buttons in input row */}
          <div className="flex items-center gap-1">
            {quickActions.map((action) => (
              <button
                key={action.id}
                onClick={() => handleActionClick(action.id)}
                className="h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors flex items-center justify-center"
                title={action.label}
              >
                <action.icon className="h-4 w-4" />
              </button>
            ))}
          </div>
          
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={!value.trim() || disabled}
            size="icon"
            className="h-9 w-9 rounded-full shrink-0 "
          >
            <Send className="h-4 w-4" />
            <span className="sr-only">Send message</span>
          </Button>
        </div>

        {/* OPCIÓN 4: Quick command suggestions when typing "/" */}
        {showQuickActions && value.startsWith("/") && (
          <div className="px-3 pb-3 pt-0 border-t border-border/50">
            <p className="text-xs text-muted-foreground mb-2">Quick commands:</p>
            <div className="grid grid-cols-2 gap-2">
              {quickActions.map((action) => (
                <button
                  key={action.id}
                  onClick={() => handleActionClick(action.id)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors text-left"
                >
                  <action.icon className="h-4 w-4 flex-shrink-0" />
                  <div>
                    <div className="font-medium">{action.label}</div>
                    <div className="text-xs opacity-60">{action.shortcut}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Bottom row with action buttons */}
        <div className="flex items-center gap-2 px-3 pb-3 pt-0">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-7 rounded-md text-xs gap-1.5 bg-muted/50 border-0 hover:bg-muted"
          >
            <BookOpen className="h-3 w-3" />
            RULES
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-7 rounded-md text-xs gap-1.5 bg-muted/50 border-0 hover:bg-muted"
          >
            <Mic className="h-3 w-3" />
            VOICE
          </Button>
        </div>
      </div>
      
      <p className="text-xs text-muted-foreground text-right mt-2">
        This AI assistant may provide technical inaccuracies. Verify critical data.
      </p>
    </div>
  )
}
