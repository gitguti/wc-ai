"use client"

import { cn } from "@/lib/utils"
import { ChevronDown, ChevronUp, ChevronRight, ExternalLink, Loader2 } from "lucide-react"
import { useState } from "react"

export type MessageType = "thinking" | "conversation" | "output"

interface Source {
  title: string
  url?: string
}

interface Correction {
  original: string
  corrected: string
  reason: string
}

interface ChatMessageProps {
  type: MessageType
  content: string
  originalText?: string
  corrections?: Correction[]
  sources?: Source[]
  timestamp?: string
  isComplete?: boolean
}

// Thinking Message - subtle gray text, collapsible style like "Done >"
function ThinkingMessage({ content, isComplete = false }: { content: string; isComplete?: boolean }) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className="py-2">
      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
      >
        {isComplete ? (
          <>
            <span className="text-sm">Done</span>
            <ChevronRight className={cn("w-4 h-4 transition-transform", isExpanded && "rotate-90")} />
          </>
        ) : (
          <>
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            <span className="text-sm">{content}</span>
          </>
        )}
      </button>
      {isExpanded && isComplete && (
        <p className="text-xs text-muted-foreground mt-1 ml-5">{content}</p>
      )}
    </div>
  )
}

// Conversation Message - plain text, no bubble, no avatar/name
function ConversationMessage({ content, timestamp }: { content: string; timestamp?: string }) {
  return (
    <div className="py-3">
      <p className="text-sm leading-relaxed text-foreground">{content}</p>
      {timestamp && (
        <span className="text-xs text-muted-foreground mt-2 block">{timestamp}</span>
      )}
    </div>
  )
}

// Output Message - highlighted card that stands out
function OutputMessage({ 
  content, 
  corrections, 
  sources, 
  timestamp,
  title = "Revised Section"
}: { 
  content: string
  corrections?: Correction[]
  sources?: Source[]
  timestamp?: string
  title?: string
}) {
  const [showDetails, setShowDetails] = useState(false)

  return (
    <div className="py-4">
      {/* Output Card - stands out with background */}
      <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
        {/* Header label */}
        <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-3">
          {title}
        </p>

        {/* Main content */}
        <p className="text-sm leading-relaxed text-foreground">
          {content}
        </p>

        {/* Toggle for details */}
        {(corrections || sources) && (
          <div className="mt-4 pt-4 border-t border-border">
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {showDetails ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              {showDetails ? "Hide details" : "View corrections & sources"}
            </button>

            {showDetails && (
              <div className="mt-4 space-y-5">
                {/* Corrections */}
                {corrections && corrections.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Corrections
                    </h4>
                    <div className="space-y-2">
                      {corrections.map((correction, index) => (
                        <div key={index} className="text-sm border-l-2 border-border pl-3 py-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="line-through text-muted-foreground">{correction.original}</span>
                            <span className="text-muted-foreground/50">→</span>
                            <span className="font-medium text-foreground">{correction.corrected}</span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">{correction.reason}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Sources */}
                {sources && sources.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Sources
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {sources.map((source, index) => (
                        <a
                          key={index}
                          href={source.url || "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground border border-border rounded-md hover:border-primary/30 transition-colors"
                        >
                          <ExternalLink className="w-3 h-3" />
                          {source.title}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {timestamp && (
        <span className="text-xs text-muted-foreground mt-2 block">{timestamp}</span>
      )}
    </div>
  )
}

export function ChatMessage({ 
  type, 
  content, 
  corrections, 
  sources,
  timestamp,
  isComplete
}: ChatMessageProps) {
  if (type === "thinking") {
    return <ThinkingMessage content={content} isComplete={isComplete} />
  }
  
  if (type === "conversation") {
    return <ConversationMessage content={content} timestamp={timestamp} />
  }
  
  return (
    <OutputMessage 
      content={content} 
      corrections={corrections} 
      sources={sources} 
      timestamp={timestamp} 
    />
  )
}

export function UserMessage({ content }: { content: string }) {
  return (
    <div className="flex items-start gap-3 py-4">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center text-xs font-semibold">
        J
      </div>
      <div className="flex-1 pt-1">
        <p className="text-xs font-medium text-foreground mb-2">John</p>
        <div className="bg-muted rounded-xl rounded-tl-sm px-4 py-3 inline-block max-w-[90%]">
          <p className="text-sm">{content}</p>
        </div>
      </div>
    </div>
  )
}
