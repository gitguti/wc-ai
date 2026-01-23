"use client"

/**
 * ResponseTypesDemo Component
 * 
 * Shows all 4 response types side by side for visual reference and testing
 * Import and use this in a test page to see all formats at once
 */

import { ChatMessage } from "@/components/chat-message"
import {
  improveResponse,
  alignRequirementsResponse,
  fetchSimilarResponse,
  askWikiResponse
} from "@/lib/mock-responses"

export function ResponseTypesDemo() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-foreground mb-2">Response Types Demo</h1>
          <p className="text-muted-foreground">
            Visual reference for all AI response types in WC AI
          </p>
        </div>

        {/* Grid of response types */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 1. IMPROVE (Output) */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <h2 className="text-lg font-semibold text-foreground">
                1. IMPROVE (Output)
              </h2>
            </div>
            <div className="bg-card rounded-lg border border-border p-4 max-h-[600px] overflow-y-auto">
              <ChatMessage
                type="output"
                content={improveResponse.content}
                corrections={improveResponse.corrections}
                sources={improveResponse.sources}
              />
            </div>
            <div className="text-xs text-muted-foreground space-y-1">
              <p><strong>Type:</strong> "output"</p>
              <p><strong>Use:</strong> Show improved/revised content</p>
              <p><strong>Color:</strong> Orange (#ff6b35)</p>
              <p><strong>Features:</strong> Corrections expandible, inline sources</p>
            </div>
          </div>

          {/* 2. ALIGN REQUIREMENTS */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <h2 className="text-lg font-semibold text-foreground">
                2. ALIGN REQUIREMENTS
              </h2>
            </div>
            <div className="bg-card rounded-lg border border-border p-4 max-h-[600px] overflow-y-auto">
              <ChatMessage
                type="align-requirements"
                content={alignRequirementsResponse.content}
                requirements={alignRequirementsResponse.requirements}
                sources={alignRequirementsResponse.sources}
              />
            </div>
            <div className="text-xs text-muted-foreground space-y-1">
              <p><strong>Type:</strong> "align-requirements"</p>
              <p><strong>Use:</strong> Show requirements that align with user text</p>
              <p><strong>Color:</strong> Blue (#3b82f6)</p>
              <p><strong>Features:</strong> Numbered list, sorted by similarity</p>
            </div>
          </div>

          {/* 3. FETCH SIMILAR */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-purple-500"></div>
              <h2 className="text-lg font-semibold text-foreground">
                3. FETCH SIMILAR REQUIREMENTS
              </h2>
            </div>
            <div className="bg-card rounded-lg border border-border p-4 max-h-[600px] overflow-y-auto">
              <ChatMessage
                type="fetch-requirements"
                content={fetchSimilarResponse.content}
                items={fetchSimilarResponse.items}
                sources={fetchSimilarResponse.sources}
              />
            </div>
            <div className="text-xs text-muted-foreground space-y-1">
              <p><strong>Type:</strong> "fetch-requirements"</p>
              <p><strong>Use:</strong> Show similar items from database</p>
              <p><strong>Color:</strong> Purple (#a855f7)</p>
              <p><strong>Features:</strong> Item list with similarity scores</p>
            </div>
          </div>

          {/* 4. ASK WIKI */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <h2 className="text-lg font-semibold text-foreground">
                4. ASK WIKI
              </h2>
            </div>
            <div className="bg-card rounded-lg border border-border p-4 max-h-[600px] overflow-y-auto">
              <ChatMessage
                type="ask-wiki"
                content={askWikiResponse.content}
                sources={askWikiResponse.sources}
              />
            </div>
            <div className="text-xs text-muted-foreground space-y-1">
              <p><strong>Type:</strong> "ask-wiki"</p>
              <p><strong>Use:</strong> Show wiki content with embedded links</p>
              <p><strong>Color:</strong> Green (#16a34a)</p>
              <p><strong>Features:</strong> Inline links, sources section</p>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-12 p-6 bg-muted/40 border border-border rounded-xl">
          <h3 className="font-semibold text-foreground mb-4">Quick Reference</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div>
              <p className="font-medium text-orange-500 mb-1">IMPROVE</p>
              <p className="text-muted-foreground">Revised content with corrections</p>
            </div>
            <div>
              <p className="font-medium text-blue-500 mb-1">ALIGN</p>
              <p className="text-muted-foreground">System requirements matching</p>
            </div>
            <div>
              <p className="font-medium text-purple-500 mb-1">FETCH</p>
              <p className="text-muted-foreground">Similar items from database</p>
            </div>
            <div>
              <p className="font-medium text-green-500 mb-1">WIKI</p>
              <p className="text-muted-foreground">Wiki references with links</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
