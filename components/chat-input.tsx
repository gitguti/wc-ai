"use client"

import React from "react"

import { useState, useRef, useEffect } from "react"
import { Send, Mic, Plus, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ChatInputProps {
  onSend: (message: string) => void
  placeholder?: string
  disabled?: boolean
}

export function ChatInput({ onSend, placeholder = "Ask or search for anything...", disabled }: ChatInputProps) {
  const [value, setValue] = useState("")
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`
    }
  }, [value])

  const handleSubmit = () => {
    if (value.trim() && !disabled) {
      onSend(value.trim())
      setValue("")
    }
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
          
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={!value.trim() || disabled}
            size="icon"
            className="h-9 w-9 rounded-full shrink-0"
          >
            <Send className="h-4 w-4" />
            <span className="sr-only">Send message</span>
          </Button>
        </div>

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
