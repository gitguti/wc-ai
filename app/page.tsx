"use client"

import { useState } from "react"
import { BookOpen, GitBranch, Lightbulb, MessageSquare, Sparkles, RefreshCw, Search, Hash, FileText, ChevronRight } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { ActionCard } from "@/components/action-card"
import { ChatMessage, UserMessage } from "@/components/chat-message"
import { ChatInput } from "@/components/chat-input"
import { ConnectionModal } from "@/components/connection-modal"
import { ArtifactSidebar } from "@/components/artifact-sidebar"
import { ChatSkeleton } from "@/components/chat-skeleton"

type ActionType = "improve" | "align" | "fetch-similar" | "ask-wiki" | null

interface Message {
  id: string
  role: "user" | "assistant"
  type?: "thinking" | "conversation" | "output"
  content: string
  corrections?: { original: string; corrected: string; reason: string }[]
  sources?: { title: string; url?: string }[]
  isComplete?: boolean
}

interface Version {
  id: string
  number: number
  timestamp: string
  content: string
}

interface Metadata {
  creator: string
  createdDate: string
  lastModified: string
  type: string
  hash?: string
}

interface TextDocument {
  content: string
  metadata: Metadata
  hierarchy?: {
    path: string
    level: string
  }
}

export default function HomePage() {
  // Connection state
  const [showConnectionModal, setShowConnectionModal] = useState(false)
  const [showLanding, setShowLanding] = useState(true)
  const [showSkeleton, setShowSkeleton] = useState(false)
  const [hasTextLoaded, setHasTextLoaded] = useState(false)

  // Document state
  const [currentDocument, setCurrentDocument] = useState<TextDocument | null>(null)
  const [versions, setVersions] = useState<Version[]>([])
  const [currentVersion, setCurrentVersion] = useState(1)

  // UI state
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [activeAction, setActiveAction] = useState<ActionType>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [isProcessing, setIsProcessing] = useState(false)

  // Handle connection by hash
  const handleConnect = (hash: string, hierarchyContext?: string) => {
    // Simulate fetching document
    const mockDocument: TextDocument = {
      content: "The system scales horizontally with minimal latency. Quick auto-scaling ensures efficient resource usage. Database replicas handle high query loads with automatic failover. Load balancing maintains session affinity across the cluster.",
      metadata: {
        creator: "John Doe",
        createdDate: "2024-01-15",
        lastModified: "2024-01-20",
        type: "requirement",
        hash: hash
      },
      hierarchy: hierarchyContext ? {
        path: hierarchyContext.replace(/-/g, " > "),
        level: "Module"
      } : undefined
    }

    setCurrentDocument(mockDocument)
    setVersions([{
      id: "v1",
      number: 1,
      timestamp: "2 hours ago",
      content: mockDocument.content
    }])
    setCurrentVersion(1)
    setHasTextLoaded(true)
    setShowConnectionModal(false)
    setShowSkeleton(false)
    setShowLanding(false)
  }

  // Handle create new document
  const handleCreateNew = (type: string, title: string, description: string, hierarchyHandler?: string) => {
    const mockDocument: TextDocument = {
      content: description,
      metadata: {
        creator: "John Doe",
        createdDate: new Date().toISOString().split('T')[0],
        lastModified: new Date().toISOString().split('T')[0],
        type: type
      },
      hierarchy: hierarchyHandler ? {
        path: hierarchyHandler.replace(/-/g, " > ").replace(/\//g, " > "),
        level: "Custom"
      } : undefined
    }

    setCurrentDocument(mockDocument)
    setVersions([{
      id: "v1",
      number: 1,
      timestamp: "Just now",
      content: description
    }])
    setCurrentVersion(1)
    setHasTextLoaded(true)
    setShowConnectionModal(false)
    setShowSkeleton(false)
    setShowLanding(false)
  }

  // Handle save new version
  const handleSave = (content: string) => {
    const newVersionNumber = versions.length + 1
    const newVersion: Version = {
      id: `v${newVersionNumber}`,
      number: newVersionNumber,
      timestamp: "Just now",
      content: content
    }
    setVersions([...versions, newVersion])
    setCurrentVersion(newVersionNumber)

    if (currentDocument) {
      setCurrentDocument({
        ...currentDocument,
        content: content,
        metadata: {
          ...currentDocument.metadata,
          lastModified: new Date().toISOString().split('T')[0]
        }
      })
    }
  }

  // Handle version change
  const handleVersionChange = (versionNumber: number) => {
    const version = versions.find(v => v.number === versionNumber)
    if (version && currentDocument) {
      setCurrentDocument({
        ...currentDocument,
        content: version.content
      })
      setCurrentVersion(versionNumber)
    }
  }

  // Handle content change
  const handleContentChange = (content: string) => {
    if (currentDocument) {
      setCurrentDocument({
        ...currentDocument,
        content: content
      })
    }
  }

  // Handle new session
  const handleNewSession = () => {
    setShowConnectionModal(false)
    setShowSkeleton(false)
    setShowLanding(true)
    setHasTextLoaded(false)
    setCurrentDocument(null)
    setVersions([])
    setCurrentVersion(1)
    setMessages([])
    setActiveAction(null)
    setIsProcessing(false)
  }

  const handleActionClick = (action: ActionType) => {
    setActiveAction(action)

    // Create initial message based on action
    const actionMessages: Record<NonNullable<ActionType>, string> = {
      improve: "Improve this requirement with more specific metrics and clearer language.",
      align: "Align this text with relevant requirements in the system.",
      "fetch-similar": "Fetch similar requirements from the database.",
      "ask-wiki": "Ask CarWeaver Wiki about best practices for this type of requirement.",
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
      {/* Landing Page */}
      {showLanding && !hasTextLoaded && (
        <div className="container mx-auto px-4 py-16 max-w-5xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
              <Sparkles className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Hello! How can I help you today?
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              I can help you improve requirements, align them with your system, fetch similar examples, and query best practices from your knowledge base.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {/* Capability Cards */}
            <div className="p-6 rounded-xl border border-border bg-card">
              <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center mb-3">
                <Lightbulb className="w-5 h-5 text-orange-500" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Improve Requirements</h3>
              <p className="text-sm text-muted-foreground">
                Enhance with specific metrics and clearer technical language.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-border bg-card">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center mb-3">
                <GitBranch className="w-5 h-5 text-blue-500" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Align Requirements</h3>
              <p className="text-sm text-muted-foreground">
                Check consistency with related requirements in your system.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-border bg-card">
              <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center mb-3">
                <Search className="w-5 h-5 text-purple-500" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Fetch Similar</h3>
              <p className="text-sm text-muted-foreground">
                Find similar requirements from your database.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-border bg-card">
              <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center mb-3">
                <MessageSquare className="w-5 h-5 text-green-500" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Ask Wiki</h3>
              <p className="text-sm text-muted-foreground">
                Query best practices from CarWeaver Wiki.
              </p>
            </div>
          </div>

          <div className="text-center mb-8">
            <p className="text-lg font-medium text-foreground mb-6">
              To get started, choose how you'd like to begin:
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-12">
            {/* Primary Button - Fetch Existing */}
            <button
              onClick={() => {
                setShowLanding(false)
                setShowSkeleton(true)
                setShowConnectionModal(true)
              }}
              className="group p-8 rounded-2xl bg-orange-500 hover:bg-orange-600 transition-all text-left shadow-lg hover:shadow-xl"
            >
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-4 group-hover:bg-white/30 transition-colors">
                <Hash className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Fetch Existing Text</h3>
              <p className="text-white/80 text-sm">
                Connect to a text from your Product Structure using its hash identifier.
              </p>
            </button>

            {/* Outlined Button - Create from Scratch */}
            <button
              onClick={() => {
                setShowLanding(false)
                setShowSkeleton(true)
                setShowConnectionModal(true)
              }}
              className="group p-8 rounded-2xl border-2 border-border bg-transparent hover:border-orange-500/50 hover:bg-accent/30 transition-all text-left"
            >
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-4 group-hover:bg-orange-500/20 transition-colors">
                <FileText className="w-6 h-6 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Create from Scratch</h3>
              <p className="text-muted-foreground text-sm">
                Start with new content and get AI-powered improvement suggestions.
              </p>
            </button>
          </div>

          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              No setup required • Start improving immediately
            </p>
          </div>
        </div>
      )}

      {/* Chat Skeleton */}
      {showSkeleton && !hasTextLoaded && <ChatSkeleton />}

      {/* Connection Modal */}
      {showConnectionModal && !hasTextLoaded && (
        <ConnectionModal
          onConnect={handleConnect}
          onCreateNew={handleCreateNew}
          onClose={() => {
            setShowConnectionModal(false)
            setShowSkeleton(false)
            setShowLanding(true)
          }}
        />
      )}

      {/* Artifact Sidebar */}
      {hasTextLoaded && currentDocument && (
        <ArtifactSidebar
          content={currentDocument.content}
          metadata={currentDocument.metadata}
          hierarchy={currentDocument.hierarchy}
          versions={versions}
          currentVersion={currentVersion}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          onSave={handleSave}
          onVersionChange={handleVersionChange}
          onContentChange={handleContentChange}
        />
      )}

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg">WriteFlow AI</span>
          </div>
          <div className="flex items-center gap-3">
            {hasTextLoaded && (
              <button
                onClick={handleNewSession}
                className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                New Session
              </button>
            )}
            <ThemeToggle />
            <div className="h-8 w-8 rounded-full bg-foreground text-background flex items-center justify-center text-xs font-semibold">
              J
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`container mx-auto px-4 py-8 transition-all duration-300 ${
          hasTextLoaded && !isSidebarCollapsed ? "ml-[480px]" : ""
        } max-w-4xl`}
      >
        {hasTextLoaded && (
          <>
            {/* Greeting */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-foreground mb-2">
                You might find these prompts useful
              </h1>
              <p className="text-sm text-muted-foreground">
                Select a prompt to get started, or type your own message below.
              </p>
            </div>

            {/* Action Prompt Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              <ActionCard
                icon={Lightbulb}
                title="Improve Requirement"
                description="Enhance with specific metrics and clearer language."
                onClick={() => handleActionClick("improve")}
                isActive={activeAction === "improve"}
                iconColor="orange"
              />
              <ActionCard
                icon={GitBranch}
                title="Align with Relevant Requirements"
                description="Check consistency with related requirements."
                onClick={() => handleActionClick("align")}
                isActive={activeAction === "align"}
                iconColor="blue"
              />
              <ActionCard
                icon={Search}
                title="Fetch Similar Requirements"
                description="Find similar requirements in the database."
                onClick={() => handleActionClick("fetch-similar")}
                isActive={activeAction === "fetch-similar"}
                iconColor="purple"
              />
              <ActionCard
                icon={MessageSquare}
                title="Ask CarWeaver Wiki"
                description="Query best practices from the wiki."
                onClick={() => handleActionClick("ask-wiki")}
                isActive={activeAction === "ask-wiki"}
                iconColor="green"
              />
            </div>

            {/* Messages */}
            {messages.length > 0 && (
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
            )}

            {/* Chat Input - Fixed at bottom */}
            <div
              className={`fixed bottom-0 right-0 bg-background/95 backdrop-blur-sm border-t border-border/50 py-4 transition-all duration-300 ${
                hasTextLoaded && !isSidebarCollapsed ? "left-[480px]" : "left-0"
              }`}
            >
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
