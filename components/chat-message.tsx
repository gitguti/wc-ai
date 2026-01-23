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
      {/* Output Card - prominent with elevated styling */}
      <div className="bg-muted/40 border border-border/60 rounded-2xl p-6 shadow-md">
        {/* Header label with better hierarchy - orange title */}
        <p className="text-[11px] font-bold text-orange-500 uppercase tracking-[0.1em] mb-4 select-none">
          {title}
        </p>

        {/* Main content with improved readability */}
        <div className="text-[15px] leading-[1.7] text-foreground font-normal">
          {content}
        </div>

        {/* Toggle for details and inline sources */}
        {(corrections || sources) && (
          <div className="mt-5 pt-5 border-t border-border/50">
            <div className="flex flex-wrap items-center gap-2">
              {/* Corrections toggle button */}
              {corrections && corrections.length > 0 && (
                <button
                  onClick={() => setShowDetails(!showDetails)}
                  className="flex items-center gap-2 text-[13px] font-medium text-muted-foreground/80 hover:text-foreground transition-colors group"
                >
                  {showDetails ? (
                    <ChevronUp className="w-4 h-4 group-hover:translate-y-[-1px] transition-transform" />
                  ) : (
                    <ChevronDown className="w-4 h-4 group-hover:translate-y-[1px] transition-transform" />
                  )}
                  {showDetails ? "Hide corrections" : "View corrections"}
                </button>
              )}

              {/* Inline sources (up to 3) */}
              {sources && sources.length > 0 && (
                <>
                  {sources.slice(0, 3).map((source, index) => (
                    <a
                      key={index}
                      href={source.url || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[12px] text-muted-foreground hover:text-foreground bg-background/50 border border-border/60 rounded-md hover:border-orange-500/40 hover:shadow-sm transition-all duration-200"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span className="font-medium">{source.title}</span>
                    </a>
                  ))}
                  {sources.length > 3 && (
                    <span className="text-[12px] text-muted-foreground/60 font-medium">
                      +{sources.length - 3} more
                    </span>
                  )}
                </>
              )}
            </div>

            {/* Corrections details (expandable) */}
            {showDetails && corrections && corrections.length > 0 && (
              <div className="mt-5 animate-in fade-in duration-200">
                <div className="space-y-3">
                  <h4 className="text-[11px] font-bold text-muted-foreground uppercase tracking-[0.1em]">
                    Corrections
                  </h4>
                  <div className="space-y-3">
                    {corrections.map((correction, index) => (
                      <div key={index} className="text-[14px] border-l-2 border-orange-500/40 pl-4 py-1.5">
                        <div className="flex flex-wrap items-center gap-2.5 mb-1">
                          <span className="line-through text-muted-foreground/70">{correction.original}</span>
                          <span className="text-muted-foreground/40 font-light">→</span>
                          <span className="font-medium text-foreground">{correction.corrected}</span>
                        </div>
                        <p className="text-[12px] text-muted-foreground/80 leading-relaxed">{correction.reason}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {timestamp && (
        <span className="text-[11px] text-muted-foreground/70 mt-2.5 block">{timestamp}</span>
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
