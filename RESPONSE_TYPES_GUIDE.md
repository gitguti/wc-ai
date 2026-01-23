# Response Types Guide

Este documento describe los cuatro tipos de respuestas AI implementados en WC AI y cómo estructurar los datos para cada uno.

## 1. IMPROVE (Output Message)

**Tipo:** `"output"`

**Propósito:** Mostrar una versión mejorada/revisada del contenido original.

**Estructura de datos:**

```typescript
{
  id: string
  role: "assistant"
  type: "output"
  content: string // El texto mejorado
  corrections?: Correction[] // Cambios realizados
  sources?: Source[] // Referencias
  timestamp?: string
}

interface Correction {
  original: string // Texto original
  corrected: string // Texto corregido
  reason: string // Por qué se cambió
}

interface Source {
  title: string
  url?: string
}
```

**Características visuales:**
- Card con fondo muted/40 y borde
- Label naranja "REVISED SECTION"
- Botón "View corrections" (expandible)
- Enlaces a sources en la parte inferior
- Acepto naranja (#ff6b35)

**Ejemplo:**
```typescript
{
  type: "output",
  content: "The system is architected for horizontal scalability...",
  corrections: [
    {
      original: "scales horizontally",
      corrected: "supporting up to 50,000 concurrent WebSocket connections",
      reason: "Added specific metrics"
    }
  ],
  sources: [
    { title: "AWS Docs", url: "https://..." }
  ]
}
```

---

## 2. ALIGN WITH REQUIREMENTS

**Tipo:** `"align-requirements"`

**Propósito:** Mostrar una lista numerada de requirements del sistema que se alinean con el texto del usuario.

**Estructura de datos:**

```typescript
{
  id: string
  role: "assistant"
  type: "align-requirements"
  content: string // Texto introductorio
  requirements: Requirement[]
  sources?: Source[]
  timestamp?: string
}

interface Requirement {
  title: string // Nombre del requirement
  description: string // Descripción detallada
  handle: string // ID único (ej: REQ-INFRA-HA-001)
  similarity?: number // 0-1, para ordenamiento (mayor primero)
}
```

**Características visuales:**
- Card con fondo muted/40
- Label azul "ALIGNED REQUIREMENTS"
- Lista numerada (1, 2, 3, ...) con círculos azules
- Borde izquierdo azul para cada item
- Muestra similarity como porcentaje (ej: "95%")
- Acepto azul (#3b82f6)

**Comportamiento:**
- Auto-ordena por similarity (mayor a menor)

**Ejemplo:**
```typescript
{
  type: "align-requirements",
  content: "Found 5 requirements that align with your statement...",
  requirements: [
    {
      title: "High Availability Infrastructure",
      handle: "REQ-INFRA-HA-001",
      description: "Must support automatic failover...",
      similarity: 0.95
    },
    // ...
  ]
}
```

---

## 3. FETCH SIMILAR REQUIREMENTS

**Tipo:** `"fetch-requirements"`

**Propósito:** Mostrar items similares encontrados en la base de datos de requirements.

**Estructura de datos:**

```typescript
{
  id: string
  role: "assistant"
  type: "fetch-requirements"
  content: string // Texto introductorio
  items: RequirementItem[]
  sources?: Source[]
  timestamp?: string
}

interface RequirementItem {
  title: string // Nombre del requirement
  handle: string // ID único
  description: string // Descripción detallada
  similarity?: number // 0-1, para ordenamiento
}
```

**Características visuales:**
- Card con fondo muted/40
- Label púrpura "SIMILAR REQUIREMENTS"
- Borde izquierdo púrpura para cada item
- Muestra similarity como porcentaje (ej: "93% match")
- Acepto púrpura (#a855f7)

**Diferencia con ALIGN:**
- ALIGN: Requierements del MISMO sistema que se alinean
- FETCH: Items SIMILARES de la base de datos

**Ejemplo:**
```typescript
{
  type: "fetch-requirements",
  content: "Found similar requirements in the database...",
  items: [
    {
      title: "Distributed System Scalability",
      handle: "SYS-DIST-SCALE-001",
      description: "System must scale horizontally...",
      similarity: 0.93
    }
  ]
}
```

---

## 4. ASK WIKI

**Tipo:** `"ask-wiki"`

**Propósito:** Mostrar contenido extraído de la wiki con hipervínculos incrustados y una sección de sources.

**Estructura de datos:**

```typescript
{
  id: string
  role: "assistant"
  type: "ask-wiki"
  content: string // Contenido con markdown-style links: [text](url)
  sources: Source[]
  timestamp?: string
}

interface Source {
  title: string
  url?: string
}
```

**Características visuales:**
- Card con fondo muted/40
- Label verde "WIKI REFERENCE"
- Links incrustados en el contenido (color verde, con icono externo)
- Sección "SOURCES" separada al final con lista de links
- Cada source es clickeable y abre en nueva pestaña
- Acepto verde (#16a34a)

**Formato de contenido:**
```
Use markdown-style links: [link text](url)
Example: "The wiki recommends using [Redis caching](https://wiki.com/redis) for performance."
```

**Ejemplo:**
```typescript
{
  type: "ask-wiki",
  content: "According to CarWeaver wiki, [horizontal scaling](https://wiki.carweaver.com/scalability) is preferred. For database, use [read replicas](https://wiki.carweaver.com/db-replication).",
  sources: [
    { title: "Scalability Patterns", url: "https://wiki.carweaver.com/scalability" },
    { title: "Database Replication", url: "https://wiki.carweaver.com/db-replication" }
  ]
}
```

---

## Colores por tipo

| Tipo | Color | Hex | Uso |
|------|-------|-----|-----|
| improve | Orange | #ff6b35 | Labels, borders, highlights |
| align-requirements | Blue | #3b82f6 | Labels, borders, numbers |
| fetch-requirements | Purple | #a855f7 | Labels, borders |
| ask-wiki | Green | #16a34a | Labels, links, borders |

---

## Implementación en page.tsx

Para usar estos tipos en `simulateAIResponse()`:

```typescript
const simulateAIResponse = () => {
  // ... existing code ...
  
  // En lugar de crear un solo OutputMessage, puedes crear diferentes tipos:
  
  // Opción 1: Improve response
  const improveMsg: Message = {
    id: Date.now().toString(),
    role: "assistant",
    type: "output",
    content: "...",
    corrections: [...]
  }
  
  // Opción 2: Align requirements
  const alignMsg: Message = {
    id: Date.now().toString(),
    role: "assistant",
    type: "align-requirements",
    content: "...",
    requirements: [...]
  }
  
  // Opción 3: Fetch similar
  const fetchMsg: Message = {
    id: Date.now().toString(),
    role: "assistant",
    type: "fetch-requirements",
    content: "...",
    items: [...]
  }
  
  // Opción 4: Wiki response
  const wikiMsg: Message = {
    id: Date.now().toString(),
    role: "assistant",
    type: "ask-wiki",
    content: "...",
    sources: [...]
  }
}
```

---

## Notas para el prototipo

1. **Adaptación futura:** Los estilos pueden cambiar según feedback del usuario.

2. **Ordenamiento:** ALIGN y FETCH ambos soportan `similarity`, pero es automático (no manual).

3. **Sources:** Todos los tipos excepto IMPROVE pueden tener sources. El IMPROVE usa el patrón de links inline.

4. **Markdown en content:** Solo ASK-WIKI parsea markdown para links. Los otros tipos muestran content como texto plano.

5. **Componentes separados:** Cada tipo tiene su propio componente (`AlignRequirementsMessage`, `FetchRequirementsMessage`, `AskWikiMessage`, `OutputMessage`) para máxima flexibilidad.
