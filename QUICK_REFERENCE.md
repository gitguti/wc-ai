# Quick Reference Card

## 4 Response Types at a Glance

### 🟠 IMPROVE (Existing - Enhanced Documentation)
**Type:** `"output"`  
**When to use:** Button "Improve" - Show revised content  
**Content structure:** Text + corrections + sources  
**Visual:** Orange label "REVISED SECTION", expandible corrections  

```typescript
{
  type: "output",
  content: "Improved text here...",
  corrections: [{ original, corrected, reason }],
  sources: [{ title, url }]
}
```

---

### 🔵 ALIGN WITH REQUIREMENTS (New)
**Type:** `"align-requirements"`  
**When to use:** Button "Align with relevant requirements"  
**Content structure:** Intro text + numbered list of matching requirements  
**Visual:** Blue label "ALIGNED REQUIREMENTS", numbered circles (1,2,3...)  

```typescript
{
  type: "align-requirements",
  content: "Found 5 requirements that align...",
  requirements: [
    {
      title: "High Availability Infrastructure",
      handle: "REQ-INFRA-HA-001",
      description: "Must support...",
      similarity: 0.95  // Auto-sorts: highest to lowest
    }
  ],
  sources: [{ title, url }]
}
```

**Key feature:** Auto-sorted by similarity (95%, 88%, 82%...)

---

### 🟣 FETCH SIMILAR REQUIREMENTS (New)
**Type:** `"fetch-requirements"`  
**When to use:** Button "Fetch similar requirements"  
**Content structure:** Intro text + list of similar items from database  
**Visual:** Purple label "SIMILAR REQUIREMENTS", left border accent  

```typescript
{
  type: "fetch-requirements",
  content: "Found similar requirements in database...",
  items: [
    {
      title: "Distributed System Scalability",
      handle: "SYS-DIST-SCALE-001",
      description: "System must scale horizontally...",
      similarity: 0.93  // Shows "93% match"
    }
  ],
  sources: [{ title, url }]
}
```

**Key feature:** Shows "% match" for each item

---

### 🟢 ASK WIKI (New)
**Type:** `"ask-wiki"`  
**When to use:** Button "Ask wiki"  
**Content structure:** Wiki text with embedded links + sources list  
**Visual:** Green label "WIKI REFERENCE", green links in content, sources section  

```typescript
{
  type: "ask-wiki",
  content: "According to wiki, [horizontal scaling](url) is recommended. Use [Redis caching](url) for performance.",
  sources: [
    { title: "Scalability Patterns", url: "https://..." },
    { title: "Redis Caching", url: "https://..." }
  ]
}
```

**Key feature:** Links in content use markdown format `[text](url)` and auto-parse  
**Sources section:** Shows all sources as list at bottom  

---

## File Locations

```
components/
├── chat-message.tsx          ← Main component (6 types now)
├── response-types-demo.tsx   ← Visual demo of all 4 types
└── ...

lib/
├── mock-responses.ts         ← Example data for each type

docs/
├── RESPONSE_TYPES_GUIDE.md   ← Full documentation
└── IMPLEMENTATION_SUMMARY.md ← Implementation details
```

---

## Styling

All components:
- ✅ Use same card format (bg-muted/40, rounded-2xl, border)
- ✅ Same typography styling
- ✅ Consistent spacing (p-6)
- ✅ Same source link styling (with hover states)

Different colors only:
- Label text color
- Border-left accent color
- Hover states on links

---

## Integration Checklist

To use in your action handlers:

```typescript
const handleActionClick = (action: ActionType) => {
  // ...
  
  if (action === "improve") {
    // Show OutputMessage (type: "output")
  } else if (action === "align") {
    // Show AlignRequirementsMessage (type: "align-requirements")
  } else if (action === "fetch-similar") {
    // Show FetchRequirementsMessage (type: "fetch-requirements")
  } else if (action === "ask-wiki") {
    // Show AskWikiMessage (type: "ask-wiki")
  }
}
```

---

## Quick Wins / Future Improvements

1. ✅ **Color-coded by type** - Easy to visually distinguish
2. ✅ **Consistent styling** - Feels cohesive as a suite
3. ⭐ **Auto-sorting** - Requirements/items automatically ordered by relevance
4. 📌 **Markdown links in wiki** - Simple, easy to maintain
5. 🎯 **Prototype ready** - Can be easily refined based on feedback

---

## Example: How to render

```typescript
<ChatMessage
  type="align-requirements"
  content="I found 5 matching requirements..."
  requirements={[
    {
      title: "HA Infrastructure",
      handle: "REQ-001",
      description: "Support failover...",
      similarity: 0.95
    }
  ]}
/>
```

Done! ✨
