export function ChatSkeleton() {
  return (
    <div className="flex h-screen">
      {/* Sidebar Skeleton */}
      <div className="w-[480px] border-r border-border bg-background p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center gap-3 pb-4 border-b border-border">
          <div className="w-8 h-8 bg-muted rounded-lg animate-pulse" />
          <div className="w-24 h-6 bg-muted rounded animate-pulse" />
          <div className="ml-auto w-16 h-8 bg-muted rounded-lg animate-pulse" />
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-border pb-4">
          <div className="w-20 h-8 bg-muted rounded animate-pulse" />
          <div className="w-20 h-8 bg-muted rounded animate-pulse" />
          <div className="w-20 h-8 bg-muted rounded animate-pulse" />
        </div>

        {/* Content */}
        <div className="space-y-3">
          <div className="w-full h-4 bg-muted rounded animate-pulse" />
          <div className="w-5/6 h-4 bg-muted rounded animate-pulse" />
          <div className="w-4/6 h-4 bg-muted rounded animate-pulse" />
          <div className="w-full h-4 bg-muted rounded animate-pulse" />
          <div className="w-3/4 h-4 bg-muted rounded animate-pulse" />
        </div>
      </div>

      {/* Main Chat Area Skeleton */}
      <div className="flex-1 flex flex-col">
        {/* Action Cards Skeleton */}
        <div className="p-8 space-y-6">
          <div className="space-y-2">
            <div className="w-64 h-8 bg-muted rounded animate-pulse" />
            <div className="w-96 h-4 bg-muted rounded animate-pulse" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="h-24 bg-muted rounded-xl animate-pulse" />
            <div className="h-24 bg-muted rounded-xl animate-pulse" />
            <div className="h-24 bg-muted rounded-xl animate-pulse" />
            <div className="h-24 bg-muted rounded-xl animate-pulse" />
          </div>
        </div>

        {/* Chat Input Skeleton */}
        <div className="mt-auto border-t border-border p-4">
          <div className="max-w-4xl mx-auto">
            <div className="w-full h-12 bg-muted rounded-xl animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  )
}
