"use client"

import { useState } from "react"
import { BookOpen, GitBranch, Lightbulb, MessageSquare, Sparkles, RefreshCw, Search, Hash, FileText, ChevronRight } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { ActionCard } from "@/components/action-card"
import { ChatMessage, UserMessage } from "@/components/chat-message"
import { ChatInput } from "@/components/chat-input"
import { ConnectionModal } from "@/components/connection-modal"
import { ArtifactSidebar } from "@/components/artifact-sidebar"
import { FloatingActions } from "@/components/floating-actions"

type ActionType = "improve" | "align" | "fetch-similar" | "ask-wiki" | null

interface Message {
  id: string
  role: "user" | "assistant"
  type?: "thinking" | "conversation" | "output" | "align-requirements" | "fetch-requirements" | "ask-wiki"
  content: string
  corrections?: { original: string; corrected: string; reason: string }[]
  sources?: { title: string; url?: string }[]
  requirements?: { title: string; description: string; handle: string; similarity?: number }[]
  items?: { title: string; handle: string; description: string; similarity?: number }[]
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
  title?: string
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
  const [hasTextLoaded, setHasTextLoaded] = useState(false)
  const [mode, setMode] = useState< "connect" | "create">("connect")

  // UI Configuration - Choose which quick action option to display
  const [quickActionStyle, setQuickActionStyle] = useState<"input-buttons" | "fab-menu" | "command-bar">("input-buttons") // Opción 5 por defecto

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
        hash: hash,
        title: "System Scalability"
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
    setShowLanding(false)
    setMode("connect")
  }

  // Handle create new document
  const handleCreateNew = (type: string, title: string, description: string, hierarchyHandler?: string) => {
    const mockDocument: TextDocument = {
      content: description,
      metadata: {
        creator: "John Doe",
        createdDate: new Date().toISOString().split('T')[0],
        lastModified: new Date().toISOString().split('T')[0],
        type: type,
        title: title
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
    setShowLanding(false)
    setMode("create")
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

  // Response generators for each action type
  const generateImproveResponse = (): Message => ({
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
  })

  const generateAlignResponse = (): Message => ({
    id: (Date.now() + 3).toString(),
    role: "assistant",
    type: "align-requirements",
    content: "I found 5 requirements in the system that align with your scalability statement. They're sorted by similarity, from most to least similar.",
    requirements: [
      {
        title: "High Availability Infrastructure",
        description: "The system must support automatic failover and maintain 99.99% uptime across distributed nodes.",
        handle: "REQ-INFRA-HA-001",
        similarity: 0.95
      },
      {
        title: "Concurrent Connection Management",
        description: "Must handle at least 50,000 simultaneous WebSocket connections per node with proper resource pooling.",
        handle: "REQ-CONN-WSS-002",
        similarity: 0.88
      },
      {
        title: "Auto-scaling Policies",
        description: "Implement automatic resource provisioning based on CPU utilization thresholds and response time metrics.",
        handle: "REQ-AUTO-SCALE-003",
        similarity: 0.82
      },
      {
        title: "Database Query Performance",
        description: "Read replicas must handle 100,000+ queries per second with sub-100ms latency.",
        handle: "REQ-DB-PERF-004",
        similarity: 0.75
      },
      {
        title: "Load Balancing Strategy",
        description: "Implement consistent hashing for session affinity while maintaining even load distribution.",
        handle: "REQ-LB-SESSION-005",
        similarity: 0.68
      }
    ],
    sources: [
      { title: "Architecture Requirements Document", url: "https://example.com/arch-doc" }
    ]
  })

  const generateFetchResponse = (): Message => ({
    id: (Date.now() + 3).toString(),
    role: "assistant",
    type: "fetch-requirements",
    content: "Found 4 similar requirements in the requirements database. Here are the closest matches based on semantic similarity:",
    items: [
      {
        title: "Distributed System Scalability",
        handle: "SYS-DIST-SCALE-001",
        description: "A system must be able to scale horizontally across multiple servers, handling increased load without degradation in performance. Each server node should be able to independently process requests and share state through a distributed cache.",
        similarity: 0.93
      },
      {
        title: "Real-time Data Processing Pipeline",
        handle: "DATA-PIPE-RT-002",
        description: "Process incoming data streams in real-time with latency under 100ms. Support parallel processing across multiple worker nodes and automatic rebalancing when nodes fail.",
        similarity: 0.87
      },
      {
        title: "API Gateway Concurrent Connections",
        handle: "API-GW-CONN-003",
        description: "The API gateway must support handling 10,000+ concurrent HTTP/2 connections with automatic load balancing across backend services.",
        similarity: 0.81
      },
      {
        title: "Database Replication and Failover",
        handle: "DB-REPL-FAIL-004",
        description: "Implement master-replica database replication with automatic failover, ensuring zero data loss and minimal downtime during node failures.",
        similarity: 0.76
      }
    ],
    sources: [
      { title: "Requirements Database", url: "https://example.com/requirements-db" }
    ]
  })

  const generateWikiResponse = (): Message => ({
    id: (Date.now() + 3).toString(),
    role: "assistant",
    type: "ask-wiki",
    content: "According to CarWeaver best practices, [horizontal scaling](https://wiki.carweaver.com/scalability) is the preferred approach for handling increased load. The wiki recommends using [Redis distributed caching](https://wiki.carweaver.com/redis-patterns) to ensure [sub-10ms latency](https://wiki.carweaver.com/performance-targets) across nodes. For database scaling, implement [read replicas](https://wiki.carweaver.com/db-replication) with [automatic failover](https://wiki.carweaver.com/db-failover) mechanisms. The standard approach uses [consistent hashing](https://wiki.carweaver.com/load-balancing) for load distribution while maintaining [session affinity](https://wiki.carweaver.com/session-management).",
    sources: [
      {
        title: "Scalability Patterns",
        url: "https://wiki.carweaver.com/scalability"
      },
      {
        title: "Redis Caching Best Practices",
        url: "https://wiki.carweaver.com/redis-patterns"
      },
      {
        title: "Performance Targets and SLAs",
        url: "https://wiki.carweaver.com/performance-targets"
      },
      {
        title: "Database Replication Strategy",
        url: "https://wiki.carweaver.com/db-replication"
      },
      {
        title: "Failover Mechanisms",
        url: "https://wiki.carweaver.com/db-failover"
      }
    ]
  })

  // Handle new session
  const handleNewSession = () => {
    setShowConnectionModal(false)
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
      simulateAIResponse(action)
    }
  }

  // New handler for quick actions from input or FAB
  const handleQuickActionClick = (actionId: string) => {
    const actionMap: Record<string, ActionType> = {
      improve: "improve",
      align: "align",
      "fetch-similar": "fetch-similar",
      "ask-wiki": "ask-wiki",
    }
    handleActionClick(actionMap[actionId] as ActionType)
  }

  const simulateAIResponse = (actionType: ActionType = activeAction) => {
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

        // Determine conversation message based on action
        const conversationContent: Record<NonNullable<ActionType>, string> = {
          improve: "I've analyzed your System Scalability section and identified several areas for improvement. The current version is verbose and missing concrete metrics that stakeholders need. Here's a revised version with specific performance data and clearer technical language.",
          align: "I'm comparing your text against existing requirements in the system. I found several requirements that align with your statement about scalability.",
          "fetch-similar": "I'm searching the requirements database for similar items. Found several entries that match the scalability concepts in your text.",
          "ask-wiki": "Let me fetch relevant information from the CarWeaver Wiki about best practices for system scalability and related patterns."
        }

        const responseMessage: Message = {
          id: (Date.now() + 2).toString(),
          role: "assistant",
          type: "conversation",
          content: conversationContent[actionType || "improve"],
        }
        setMessages((prev) => [...prev, responseMessage])

        // Add the appropriate response type after conversation
        setTimeout(() => {
          let resultMessage: Message

          switch (actionType) {
            case "improve":
              resultMessage = generateImproveResponse()
              // AUTO-SYNC: Automatically create a new version when improve is executed
              handleAutoSaveImprovement(resultMessage.content)
              break
            case "align":
              resultMessage = generateAlignResponse()
              break
            case "fetch-similar":
              resultMessage = generateFetchResponse()
              break
            case "ask-wiki":
              resultMessage = generateWikiResponse()
              break
            default:
              resultMessage = generateImproveResponse()
          }

          setMessages((prev) => [...prev, resultMessage])
          setIsProcessing(false)
        }, 1000)
      }, 2000)
    }, 500)
  }

  // Auto-save improvement to versions (only for "improve" action)
  const handleAutoSaveImprovement = (improvedContent: string) => {
    const newVersionNumber = versions.length + 1
    const newVersion: Version = {
      id: `v${newVersionNumber}`,
      number: newVersionNumber,
      timestamp: "Just now",
      content: improvedContent
    }
    setVersions((prev) => [...prev, newVersion])
    setCurrentVersion(newVersionNumber)

    if (currentDocument) {
      setCurrentDocument({
        ...currentDocument,
        content: improvedContent,
        metadata: {
          ...currentDocument.metadata,
          lastModified: new Date().toISOString().split('T')[0]
        }
      })
    }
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
    <div className="flex h-screen bg-background">
      {/* Landing Page */}
      {showLanding && !hasTextLoaded && (
        <div className="flex-1 flex items-center justify-center">
          <div className="container mx-auto px-4 py-16 max-w-5xl">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Work smarter with your requirements
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Improve, validate and explore requirements using your existing system and knowledge base.
              </p>
            </div>

            <div className="flex justify-center mx-auto">
              <p className="text-lg mb-6">
                To get started, choose how you'd like to begin:
              </p>
            </div>

            <div className="flex justify-center gap-4">
              {/* Primary Button - Fetch Existing */}
              <button
                onClick={() => {
                  setMode("connect")
                  setShowLanding(false)
                  setShowConnectionModal(true)
                }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary transition-colors shadow-md hover:shadow-lg"
              >
                Fetch existing
              </button>

              {/* Outlined Button - Create from Scratch */}
              <button
                onClick={() => {
                  setMode("create")
                  setShowLanding(false)
                  setShowConnectionModal(true)
                }}
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-border text-foreground font-semibold rounded-lg hover:border-primary transition-colors"
              >
                Create from Scratch
              </button>
            </div>

            <div className="text-center mt-8">
              <p className="text-sm text-muted-foreground">
                No setup required • Start improving immediately
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Connection Modal with Overlay */}
      {showConnectionModal && !hasTextLoaded && (
        <>
          {/* Blurred Overlay */}
          <div className="fixed inset-0 bg-background/60 backdrop-blur-md z-[100]" />

          {/* Modal */}
          <ConnectionModal
            mode={mode}
            onConnect={handleConnect}
            onCreateNew={handleCreateNew}
            onClose={() => {
              setShowConnectionModal(false)
              setShowLanding(true)
            }}
          />
        </>
      )}

      {/* App Layout - Sidebar, Header, and Main Content */}
      {!showLanding && (
        <>
          {/* Artifact Sidebar - Full Height */}
          {hasTextLoaded && currentDocument && (
            <div className={`shrink-0 border-r border-border/50 overflow-hidden transition-all duration-300 flex flex-col ${!isSidebarCollapsed ? 'w-[480px]' : 'w-[80px]'}`}>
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
            </div>
          )}

          {/* Right Section - Header and Main Content */}
          <div className="flex flex-col flex-1 overflow-hidden">
            {/* Header */}
            <header className="shrink-0 border-b border-border/50 bg-background/95 backdrop-blur-sm">
              <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-2.5">
                  {/* Quick Action Style Selector - For Testing */}
                  {hasTextLoaded && messages.length > 0 && (
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-muted-foreground">Quick Actions:</span>
                      <select
                        value={quickActionStyle}
                        onChange={(e) => setQuickActionStyle(e.target.value as any)}
                        className="px-2 py-1 rounded bg-muted border border-border/50 text-foreground text-xs hover:border-border cursor-pointer"
                      >
                        <option value="input-buttons">📍 Input Buttons (Opción 5)</option>
                        <option value="fab-menu">⭐ FAB Menu (Opción 3)</option>
                        <option value="command-bar">⚡ Command Bar (Opción 4)</option>
                      </select>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  {hasTextLoaded && (
                    <button
                      onClick={handleNewSession}
                      className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground bg-card hover:bg-opacity/80 rounded-lg transition-colors"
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

            {/* Main Content Area */}
            <div className="flex flex-col flex-1 overflow-hidden">
              {/* Content Scroll Area */}
              <main className="flex-1 overflow-y-auto">
                {!hasTextLoaded && (
                  /* Empty state while modal is open */
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center text-muted-foreground/40">
                      <p className="text-lg">Loading workspace...</p>
                    </div>
                  </div>
                )}

                {hasTextLoaded && (
                  <div className="w-full max-w-4xl mx-auto px-4 py-8">
                    {/* Greeting - Only show when no messages */}
                    {messages.length === 0 && (
                      <div className="mb-8">
                        <h1 className="text-2xl font-bold text-foreground mb-2">
                          You might find these prompts useful
                        </h1>
                        <p className="text-sm text-muted-foreground">
                          Select a prompt to get started, or type your own message below.
                        </p>
                      </div>
                    )}

                    {/* Action Prompt Cards - Only show when no messages */}
                    {messages.length === 0 && (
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
                    )}

                    {/* Messages */}
                    {messages.length > 0 && (
                      <div className="space-y-1 pb-8">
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
                              requirements={message.requirements}
                              items={message.items}
                              isComplete={message.isComplete}
                            />
                          )
                        )}
                      </div>
                    )}
                  </div>
                )}
              </main>

              {/* Chat Input - Fixed at bottom */}
              {hasTextLoaded && (
                <div className="shrink-0 border-t border-border/50 bg-background/95 backdrop-blur-sm py-4">
                  <div className="w-full max-w-4xl mx-auto px-4">
                    <ChatInput
                      onSend={handleSendMessage}
                      onActionClick={handleQuickActionClick}
                      placeholder="Ask or search for anything..."
                      disabled={isProcessing}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* OPCIÓN 3: Floating Action Button Menu - Uncomment to use */}
          {hasTextLoaded && messages.length > 0 && quickActionStyle === "fab-menu" && (
            <FloatingActions onActionClick={handleQuickActionClick} disabled={isProcessing} />
          )}
        </>
      )}
    </div>
  )
}
