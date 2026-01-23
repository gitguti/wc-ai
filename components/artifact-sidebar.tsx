"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Save, ChevronDown, Search, Calendar, User, Sparkles } from "lucide-react"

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

interface HierarchyContext {
  path: string
  level: string
}

interface ArtifactSidebarProps {
  content: string
  metadata: Metadata
  hierarchy?: HierarchyContext
  versions: Version[]
  currentVersion: number
  isCollapsed: boolean
  onToggleCollapse: () => void
  onSave: (content: string) => void
  onVersionChange: (versionNumber: number) => void
  onContentChange: (content: string) => void
}

export function ArtifactSidebar({
  content,
  metadata,
  hierarchy,
  versions,
  currentVersion,
  isCollapsed,
  onToggleCollapse,
  onSave,
  onVersionChange,
  onContentChange
}: ArtifactSidebarProps) {
  const [activeTab, setActiveTab] = useState<"preview" | "metadata" | "hierarchy">("preview")
  const [isEditing, setIsEditing] = useState(false)
  const [editedContent, setEditedContent] = useState(content)
  const [showVersions, setShowVersions] = useState(false)
  const [versionSearch, setVersionSearch] = useState("")

  // Sync editedContent with content prop when it changes (e.g., version change)
  useEffect(() => {
    setEditedContent(content)
  }, [content])

  const handleSave = () => {
    onSave(editedContent)
    onContentChange(editedContent)
    setIsEditing(false)
  }

  const handleVersionSelect = (versionNumber: number) => {
    onVersionChange(versionNumber)
    setShowVersions(false)
    setIsEditing(false)
  }

  const filteredVersions = versions.filter(v =>
    v.number.toString().includes(versionSearch) ||
    v.timestamp.toLowerCase().includes(versionSearch.toLowerCase())
  )

  if (isCollapsed) {
    return (
      <div className="h-full bg-background border-r border-border flex flex-col items-center justify-start pt-4 gap-3">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
                <button
          onClick={onToggleCollapse}
          className="hover:bg-accent rounded-lg p-1.5 transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    )
  }

  return (
    <div className="h-full bg-background flex flex-col">
      {/* Logo Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-semibold text-lg">WC AI</span>
        </div>
        <button
          onClick={onToggleCollapse}
          className="hover:bg-accent rounded-lg p-1.5 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>

      {/* Content Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3 flex-1">

          {/* Version Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowVersions(!showVersions)}
              className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded-lg hover:bg-muted/80 transition-colors text-sm font-medium"
            >
              Version {currentVersion}
              <ChevronDown className="w-4 h-4" />
            </button>

            {showVersions && (
              <div className="absolute top-full left-0 mt-2 w-80 bg-background border border-border rounded-xl shadow-2xl overflow-hidden z-50">
                <div className="p-3 border-b border-border">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="text"
                      value={versionSearch}
                      onChange={(e) => setVersionSearch(e.target.value)}
                      placeholder="Search versions..."
                      className="w-full pl-10 pr-3 py-2 bg-muted border-none rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/50"
                    />
                  </div>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {filteredVersions.map((version) => (
                    <button
                      key={version.id}
                      onClick={() => handleVersionSelect(version.number)}
                      className={`w-full text-left px-4 py-3 hover:bg-accent transition-colors border-b border-border/50 last:border-none ${
                        version.number === currentVersion ? "bg-accent" : ""
                      }`}
                    >
                      <div className="font-medium text-sm">Version {version.number}</div>
                      <div className="text-xs text-muted-foreground mt-1">{version.timestamp}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={isEditing ? handleSave : () => setIsEditing(true)}
          className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm font-medium"
        >
          {isEditing ? (
            <>
              <Save className="w-4 h-4" />
              Save
            </>
          ) : (
            "Edit"
          )}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border">
        <button
          onClick={() => setActiveTab("preview")}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === "preview"
              ? "text-orange-500 border-b-2 border-orange-500"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Preview
        </button>
        <button
          onClick={() => setActiveTab("metadata")}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === "metadata"
              ? "text-orange-500 border-b-2 border-orange-500"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Metadata
        </button>
        <button
          onClick={() => setActiveTab("hierarchy")}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === "hierarchy"
              ? "text-orange-500 border-b-2 border-orange-500"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Hierarchy
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === "preview" && (
          <div>
            {isEditing ? (
              <textarea
                value={editedContent}
                onChange={(e) => setEditedContent(e.target.value)}
                className="w-full h-full min-h-[500px] p-4 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/50 resize-none text-sm leading-relaxed"
              />
            ) : (
              <div className="prose prose-sm max-w-none">
                <p className="text-sm leading-relaxed text-foreground whitespace-pre-wrap">
                  {content}
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === "metadata" && (
          <div className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <User className="w-4 h-4 text-muted-foreground mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                    Creator
                  </div>
                  <div className="text-sm text-foreground">{metadata.creator}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-muted-foreground mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                    Created Date
                  </div>
                  <div className="text-sm text-foreground">{metadata.createdDate}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-muted-foreground mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                    Last Modified
                  </div>
                  <div className="text-sm text-foreground">{metadata.lastModified}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FileText className="w-4 h-4 text-muted-foreground mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                    Type
                  </div>
                  <div className="text-sm text-foreground capitalize">{metadata.type}</div>
                </div>
              </div>

              {metadata.hash && (
                <div className="flex items-start gap-3">
                  <Hash className="w-4 h-4 text-muted-foreground mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                      Hash
                    </div>
                    <div className="text-sm text-foreground font-mono">{metadata.hash}</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "hierarchy" && (
          <div className="space-y-4">
            {hierarchy ? (
              <div>
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                  Context Path
                </div>
                <div className="text-sm text-foreground mb-4">{hierarchy.path}</div>

                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                  Level
                </div>
                <div className="text-sm text-foreground">{hierarchy.level}</div>
              </div>
            ) : (
              <div className="text-sm text-muted-foreground italic">
                No hierarchy context available
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function FileText({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
      />
    </svg>
  )
}

function Hash({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"
      />
    </svg>
  )
}
