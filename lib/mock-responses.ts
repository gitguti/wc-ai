/**
 * Mock data for testing different response types
 * These examples show how to structure data for each message type
 */

interface Correction {
  original: string
  corrected: string
  reason: string
}

interface Source {
  title: string
  url?: string
}

interface Requirement {
  title: string
  description: string
  handle: string
  similarity?: number
}

interface RequirementItem {
  title: string
  handle: string
  description: string
  similarity?: number
}

interface Message {
  id: string
  role: "user" | "assistant"
  type?: "thinking" | "conversation" | "output" | "align-requirements" | "fetch-requirements" | "ask-wiki"
  content: string
  corrections?: Correction[]
  sources?: Source[]
  requirements?: Requirement[]
  items?: RequirementItem[]
  isComplete?: boolean
}

// Example: IMPROVE response (existing type: "output")
export const improveResponse: Message = {
  id: "msg-improve-1",
  role: "assistant",
  type: "output",
  content: "The system is architected for horizontal scalability, supporting up to 50,000 concurrent WebSocket connections per node. By implementing a distributed Redis backplane, latency for cross-node messaging remains sub-10ms at the 99th percentile. Auto-scaling policies trigger at 70% CPU utilization, provisioning new instances within 45 seconds.",
  corrections: [
    {
      original: "scales horizontally",
      corrected: "supporting up to 50,000 concurrent WebSocket connections per node",
      reason: "Added specific metrics for concrete scalability numbers"
    },
    {
      original: "minimal latency",
      corrected: "latency for cross-node messaging remains sub-10ms at the 99th percentile",
      reason: "Replaced vague language with measurable performance metrics"
    },
    {
      original: "Quick auto-scaling",
      corrected: "Auto-scaling policies trigger at 70% CPU utilization, provisioning new instances within 45 seconds",
      reason: "Specified conditions and timeframes for clarity"
    }
  ],
  sources: [
    { title: "AWS Architecture Best Practices", url: "https://docs.aws.amazon.com/whitepapers/" },
    { title: "System Design Interview", url: "https://example.com/system-design" }
  ]
}

// Example: ALIGN WITH REQUIREMENTS response
export const alignRequirementsResponse: Message = {
  id: "msg-align-1",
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
}

// Example: FETCH SIMILAR REQUIREMENTS response
export const fetchSimilarResponse: Message = {
  id: "msg-fetch-1",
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
}

// Example: ASK WIKI response
export const askWikiResponse: Message = {
  id: "msg-wiki-1",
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
}
