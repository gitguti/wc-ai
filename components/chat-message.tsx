"use client"

import { cn } from "@/lib/utils"
import { ChevronDown, ChevronUp, ChevronRight, ExternalLink, Loader2 } from "lucide-react"
import { useState } from "react"

export type MessageType = "thinking" | "conversation" | "output" | "align-requirements" | "fetch-requirements" | "ask-wiki"

interface Source {
  title: string
  url?: string
}

interface Correction {
  original: string
  corrected: string
  reason: string
}

interface Requirement {
  title: string
  description: string
  handle: string
  similarity?: number // For ordering (highest to lowest)
}

interface RequirementItem {
  title: string
  handle: string
  description: string
  similarity?: number // For ordering (highest to lowest)
}

interface ChatMessageProps {
  type: MessageType
  content: string
  originalText?: string
  corrections?: Correction[]
  sources?: Source[]
  requirements?: Requirement[]
  items?: RequirementItem[]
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

// Align Requirements Message - numbered list of requirements
function AlignRequirementsMessage({
  content,
  requirements,
  sources,
  timestamp
}: {
  content: string
  requirements?: Requirement[]
  sources?: Source[]
  timestamp?: string
}) {
  const sortedRequirements = requirements?.sort((a, b) => (b.similarity || 0) - (a.similarity || 0)) || []

  return (
    <div className="py-4">
      <div className="bg-muted/40 border border-border/60 rounded-2xl p-6 shadow-md">
        {/* Header label */}
        <p className="text-[11px] font-bold text-blue-500 uppercase tracking-[0.1em] mb-4 select-none">
          Aligned Requirements
        </p>

        {/* Introduction text */}
        {content && (
          <div className="text-[15px] leading-[1.7] text-foreground font-normal mb-5">
            {content}
          </div>
        )}

        {/* Numbered list of requirements */}
        {sortedRequirements.length > 0 && (
          <div className="space-y-4">
            {sortedRequirements.map((req, index) => (
              <div key={index} className="border-l-2 border-blue-500/40 pl-5 py-2">
                <div className="flex items-start gap-3 mb-2">
                  <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-bold text-blue-500">{index + 1}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-[14px] text-foreground">{req.title}</h4>
                    <p className="text-xs text-muted-foreground/70 mt-0.5 font-mono">{req.handle}</p>
                  </div>
                  {req.similarity !== undefined && (
                    <div className="text-xs text-muted-foreground/60 font-medium ml-2">
                      {Math.round(req.similarity * 100)}%
                    </div>
                  )}
                </div>
                <p className="text-[14px] text-muted-foreground leading-relaxed ml-9">
                  {req.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Sources */}
        {sources && sources.length > 0 && (
          <div className="mt-5 pt-5 border-t border-border/50">
            <div className="flex flex-wrap items-center gap-2">
              {sources.slice(0, 3).map((source, index) => (
                <a
                  key={index}
                  href={source.url || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[12px] text-muted-foreground hover:text-foreground bg-background/50 border border-border/60 rounded-md hover:border-blue-500/40 hover:shadow-sm transition-all duration-200"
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
            </div>
          </div>
        )}
      </div>

      {timestamp && (
        <span className="text-[11px] text-muted-foreground/70 mt-2.5 block">{timestamp}</span>
      )}
    </div>
  )
}

// Fetch Requirements Message - items with title, handle, and description
function FetchRequirementsMessage({
  content,
  items,
  sources,
  timestamp
}: {
  content: string
  items?: RequirementItem[]
  sources?: Source[]
  timestamp?: string
}) {
  return (
    <div className="py-4">
      <div className="bg-muted/40 border border-border/60 rounded-2xl p-6 shadow-md">
        {/* Header label */}
        <p className="text-[11px] font-bold text-purple-500 uppercase tracking-[0.1em] mb-4 select-none">
          Similar Requirements
        </p>

        {/* Introduction text */}
        {content && (
          <div className="text-[15px] leading-[1.7] text-foreground font-normal mb-5">
            {content}
          </div>
        )}

        {/* Items grid/list */}
        {items && items.length > 0 && (
          <div className="space-y-4">
            {items.map((item, index) => (
              <div key={index} className="border-l-2 border-purple-500/40 pl-5 py-2">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex-1">
                    <h4 className="font-medium text-[14px] text-foreground">{item.title}</h4>
                    <p className="text-xs text-muted-foreground/70 mt-0.5 font-mono">{item.handle}</p>
                  </div>
                  {item.similarity !== undefined && (
                    <div className="text-xs text-muted-foreground/60 font-medium whitespace-nowrap ml-2">
                      {Math.round(item.similarity * 100)}% match
                    </div>
                  )}
                </div>
                <p className="text-[14px] text-muted-foreground leading-relaxed ml-0">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Sources */}
        {sources && sources.length > 0 && (
          <div className="mt-5 pt-5 border-t border-border/50">
            <div className="flex flex-wrap items-center gap-2">
              {sources.slice(0, 3).map((source, index) => (
                <a
                  key={index}
                  href={source.url || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[12px] text-muted-foreground hover:text-foreground bg-background/50 border border-border/60 rounded-md hover:border-purple-500/40 hover:shadow-sm transition-all duration-200"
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
            </div>
          </div>
        )}
      </div>

      {timestamp && (
        <span className="text-[11px] text-muted-foreground/70 mt-2.5 block">{timestamp}</span>
      )}
    </div>
  )
}

// Ask Wiki Message - wiki content with embedded links and sources
function AskWikiMessage({
  content,
  sources,
  timestamp
}: {
  content: string
  sources?: Source[]
  timestamp?: string
}) {
  // Simple regex to parse markdown-style links [text](url)
  const parseWikiContent = (text: string) => {
    const parts: (string | { type: 'link'; text: string; url: string })[] = []
    const regex = /\[([^\]]+)\]\(([^)]+)\)/g
    let lastIndex = 0
    let match

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(text.slice(lastIndex, match.index))
      }
      parts.push({
        type: 'link',
        text: match[1],
        url: match[2]
      })
      lastIndex = match.index + match[0].length
    }

    if (lastIndex < text.length) {
      parts.push(text.slice(lastIndex))
    }

    return parts
  }

  const contentParts = parseWikiContent(content)

  return (
    <div className="py-4">
      <div className="bg-muted/40 border border-border/60 rounded-2xl p-6 shadow-md">
        {/* Header label */}
        <p className="text-[11px] font-bold text-green-500 uppercase tracking-[0.1em] mb-4 select-none">
          Wiki Reference
        </p>

        {/* Wiki content with embedded links */}
        <div className="text-[15px] leading-[1.7] text-foreground font-normal mb-5">
          {contentParts.map((part, index) => {
            if (typeof part === 'string') {
              return <span key={index}>{part}</span>
            } else {
              return (
                <a
                  key={index}
                  href={part.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-green-600 hover:text-green-700 font-medium underline hover:underline decoration-green-500/40 hover:decoration-green-500 transition-colors"
                >
                  {part.text}
                  <ExternalLink className="w-3 h-3" />
                </a>
              )
            }
          })}
        </div>

        {/* Sources section */}
        {sources && sources.length > 0 && (
          <div className="mt-6 pt-5 border-t border-border/50">
            <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-[0.1em] mb-3 select-none">
              Sources
            </p>
            <div className="space-y-2">
              {sources.map((source, index) => (
                <a
                  key={index}
                  href={source.url || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2 bg-background/40 border border-border/50 rounded-lg hover:border-green-500/40 hover:bg-background/60 transition-all duration-200 group"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-green-500 transition-colors flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate group-hover:text-green-600 transition-colors">
                      {source.title}
                    </p>
                    {source.url && (
                      <p className="text-xs text-muted-foreground/60 truncate">{source.url}</p>
                    )}
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {timestamp && (
        <span className="text-[11px] text-muted-foreground/70 mt-2.5 block">{timestamp}</span>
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
  requirements,
  items,
  timestamp,
  isComplete
}: ChatMessageProps) {
  if (type === "thinking") {
    return <ThinkingMessage content={content} isComplete={isComplete} />
  }
  
  if (type === "conversation") {
    return <ConversationMessage content={content} timestamp={timestamp} />
  }

  if (type === "align-requirements") {
    return <AlignRequirementsMessage content={content} requirements={requirements} sources={sources} timestamp={timestamp} />
  }

  if (type === "fetch-requirements") {
    return <FetchRequirementsMessage content={content} items={items} sources={sources} timestamp={timestamp} />
  }

  if (type === "ask-wiki") {
    return <AskWikiMessage content={content} sources={sources} timestamp={timestamp} />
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
