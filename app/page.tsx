"use client"

import { useState } from "react"
import { Download, Pencil, Search, Sparkles } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { ActionCard } from "@/components/action-card"
import { ChatMessage, UserMessage } from "@/components/chat-message"
import { ChatInput } from "@/components/chat-input"

type ActionType = "fetch" | "write" | "review" | null

interface Message {
  id: string
  role: "user" | "assistant"
  type?: "thinking" | "conversation" | "output"
  content: string
  corrections?: { original: string; corrected: string; reason: string }[]
  sources?: { title: string; url?: string }[]
  isComplete?: boolean
}

export default function HomePage() {
  const [activeAction, setActiveAction] = useState<ActionType>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [hasStartedConversation, setHasStartedConversation] = useState(false)

  const handleActionClick = (action: ActionType) => {
    setActiveAction(action)
    setHasStartedConversation(true)
    
    // Create initial message based on action
    const actionMessages: Record<NonNullable<ActionType>, string> = {
      fetch: "I need to fetch requirements from a technical document.",
      write: "Help me write a professional description.",
      review: "Please review my text for grammar and technical accuracy.",
    }
    
    if (action) {
      const userMessage: Message = {
        id: Date.now().toString(),
        role: "user",
        content: actionMessages[action],
      }
      setMessages([userMessage])
      simulateAIResponse()
    }
  }

  const simulateAIResponse = () => {
    setIsProcessing(true)

    setTimeout(() => {
      const thinkingMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        type: "thinking",
        content: "Processing your request...",
      }
      setMessages((prev) => [...prev, thinkingMessage])

      setTimeout(() => {
        setMessages((prev) =>
          prev.map((m) =>
            m.type === "thinking" && !m.isComplete
              ? { ...m, isComplete: true, content: "Analyzed document structure" }
              : m
          )
        )
        const responseMessage: Message = {
          id: (Date.now() + 2).toString(),
          role: "assistant",
          type: "conversation",
          content: "I've analyzed your System Scalability section and identified several areas for improvement. The current version is verbose and missing concrete metrics that stakeholders need. Here's a revised version with specific performance data and clearer technical language.",
        }
        setMessages((prev) => [...prev, responseMessage])

        // Add output message after conversation
        setTimeout(() => {
          const outputMessage: Message = {
            id: (Date.now() + 3).toString(),
            role: "assistant",
            type: "output",
            content: "The system is architected for horizontal scalability, supporting up to 50,000 concurrent WebSocket connections per node. By implementing a distributed Redis backplane, latency for cross-node messaging remains sub-10ms at the 99th percentile. Auto-scaling policies trigger at 70% CPU utilization, provisioning new instances within 45 seconds. Database read replicas handle up to 100,000 queries per second, with automatic failover completing in under 30 seconds. Load balancing uses consistent hashing to ensure session affinity while maintaining even distribution across the cluster.",
            corrections: [
              {
                original: "scales horizontally",
                corrected: "supporting up to 50,000 concurrent WebSocket connections per node",
                reason: "Added specific metrics for concrete scalability numbers"
              },
              {
                original: "minimal latency",
                corrected: "sub-10ms at the 99th percentile",
                reason: "Replaced vague term with precise performance metric"
              },
              {
                original: "quick auto-scaling",
                corrected: "provisioning new instances within 45 seconds",
                reason: "Specified exact timing for auto-scaling response"
              }
            ],
            sources: [
              {
                title: "Redis Performance Best Practices",
                url: "https://redis.io/docs/management/optimization/"
              },
              {
                title: "WebSocket Scalability Patterns",
                url: "https://socket.io/docs/v4/performance-tuning/"
              }
            ]
          }
          setMessages((prev) => [...prev, outputMessage])
          setIsProcessing(false)
        }, 1000)
      }, 2000)
    }, 500)
  }

  const handleSendMessage = (content: string) => {
    setHasStartedConversation(true)

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
    }
    setMessages((prev) => [...prev, userMessage])
    setIsProcessing(true)

    // Simulate AI response
    setTimeout(() => {
      const thinkingMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        type: "thinking",
        content: "Processing your request...",
      }
      setMessages((prev) => [...prev, thinkingMessage])

      setTimeout(() => {
        // Mark thinking as complete
        setMessages((prev) =>
          prev.map((m) =>
            m.type === "thinking" && m.id === thinkingMessage.id
              ? { ...m, isComplete: true, content: "Analyzed text and grammar" }
              : m
          )
        )
        const responseMessage: Message = {
          id: (Date.now() + 2).toString(),
          role: "assistant",
          type: "conversation",
          content: "I've reviewed your text and made several improvements for clarity and technical precision. Here's the enhanced version:",
        }
        setMessages((prev) => [...prev, responseMessage])

        // Add output message
        setTimeout(() => {
          const outputMessage: Message = {
            id: (Date.now() + 3).toString(),
            role: "assistant",
            type: "output",
            content: content.replace(/\./g, ". ").trim(), // Simple demo transformation
            corrections: [
              {
                original: "Example text",
                corrected: "Enhanced text",
                reason: "Improved clarity and readability"
              }
            ],
            sources: [
              {
                title: "Technical Writing Guide",
                url: "https://developers.google.com/tech-writing"
              }
            ]
          }
          setMessages((prev) => [...prev, outputMessage])
          setIsProcessing(false)
        }, 1000)
      }, 2000)
    }, 500)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg">WriteFlow AI</span>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <div className="h-8 w-8 rounded-full bg-foreground text-background flex items-center justify-center text-xs font-semibold">
              J
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Initial State: Greeting + Action Cards */}
        {!hasStartedConversation && (
          <>
            {/* Greeting */}
            <div className="mb-10">
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Hello John,
              </h1>
              <p className="text-lg text-muted-foreground">
                How can I help you today?
              </p>
            </div>

            {/* Action Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              <ActionCard
                icon={Download}
                title="Fetch Requirement"
                description="Extract key requirements from your technical documentation."
                onClick={() => handleActionClick("fetch")}
                isActive={activeAction === "fetch"}
                iconColor="blue"
              />
              <ActionCard
                icon={Pencil}
                title="Write Description"
                description="Generate clear, professional descriptions for your projects."
                onClick={() => handleActionClick("write")}
                isActive={activeAction === "write"}
                iconColor="orange"
              />
              <ActionCard
                icon={Search}
                title="Review Text"
                description="Check grammar, spelling and technical accuracy."
                onClick={() => handleActionClick("review")}
                isActive={activeAction === "review"}
                iconColor="purple"
              />
            </div>

            {/* Chat Input - Below action cards in initial state */}
            <ChatInput
              onSend={handleSendMessage}
              placeholder="Ask or search for anything..."
              disabled={isProcessing}
            />
          </>
        )}

        {/* Conversation State: Messages */}
        {hasStartedConversation && (
          <>
            <div className="space-y-1 mb-28">
              {messages.map((message) =>
                message.role === "user" ? (
                  <UserMessage key={message.id} content={message.content} />
                ) : (
                  <ChatMessage
                    key={message.id}
                    type={message.type || "conversation"}
                    content={message.content}
                    corrections={message.corrections}
                    sources={message.sources}
                    isComplete={message.isComplete}
                  />
                )
              )}
            </div>

            {/* Chat Input - Fixed at bottom during conversation */}
            <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t border-border/50 py-4">
              <div className="container mx-auto px-4 max-w-4xl">
                <ChatInput
                  onSend={handleSendMessage}
                  placeholder="Ask or search for anything..."
                  disabled={isProcessing}
                />
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  )
}
