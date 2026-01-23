"use client"

import { useState } from "react"
import { Hash, FileText, X } from "lucide-react"

interface ConnectionModalProps {
  mode?: "connect" | "create"
  onConnect: (hash: string, hierarchyContext?: string) => void
  onCreateNew: (type: string, title: string, description: string, hierarchyHandler?: string) => void
  onClose?: () => void
}

export function ConnectionModal({ mode, onConnect, onCreateNew, onClose }: ConnectionModalProps) {
  const [hash, setHash] = useState("")
  const [hierarchyContext, setHierarchyContext] = useState("")
  const [textType, setTextType] = useState("requirement")
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [hierarchyHandler, setHierarchyHandler] = useState("")

  const handleConnect = () => {
    if (hash.trim()) {
      onConnect(hash, hierarchyContext || undefined)
    }
  }

  const handleCreate = () => {
    if (title.trim() && description.trim()) {
      onCreateNew(textType, title, description, hierarchyHandler || undefined)
    }
  }

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="bg-background border border-border rounded-2xl shadow-2xl max-w-2xl w-full p-8 relative">
        {onClose && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {mode === "connect" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Fetch requirement</h2>
              <p className="text-muted-foreground">
                Provide a Requirement Handler or URL (ex: <code>0x32ABC123</code>)
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Requirement Handler 
                </label>
                <input
                  type="text"
                  value={hash}
                  onChange={(e) => setHash(e.target.value)}
                  placeholder="#ABC123"
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Select PSI Context (Optional)
                </label>
                <select
                  value={hierarchyContext}
                  onChange={(e) => setHierarchyContext(e.target.value)}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/50"
                >
                  <option value="">None selected</option>
                  <option value="product-a/module-b">Product A &gt; Module B</option>
                  <option value="product-a/module-c">Product A &gt; Module C</option>
                  <option value="product-b/feature-x">Product B &gt; Feature X</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleConnect}
              disabled={!hash.trim()}
              className="w-full px-6 py-3 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Connect
            </button>
          </div>
        )}

        {mode === "create" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Create New Text</h2>
              <p className="text-muted-foreground">
                Start with a new technical document.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Text Type *
                </label>
                <select
                  value={textType}
                  onChange={(e) => setTextType(e.target.value)}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/50"
                >
                  <option value="requirement">Requirement</option>
                  <option value="description">Description</option>
                  <option value="specification">Technical Specification</option>
                  <option value="documentation">Documentation</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Title *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., System Scalability Requirements"
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Content *
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Paste or write your technical content here..."
                  rows={8}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/50 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Hierarchy Context (Optional)
                </label>
                <input
                  type="text"
                  value={hierarchyHandler}
                  onChange={(e) => setHierarchyHandler(e.target.value)}
                  placeholder="e.g., product-a/module-b"
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/50"
                />
                <p className="text-xs text-muted-foreground mt-1.5">
                  Optionally specify where this text belongs in your Product Structure
                </p>
              </div>
            </div>

            <button
              onClick={handleCreate}
              disabled={!title.trim() || !description.trim()}
              className="w-full px-6 py-3 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Create & Continue
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
