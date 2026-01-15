## 1. Architecture Design

```mermaid
graph TD
  A[User Browser] --> B[React Frontend Application]
  B --> C[Gemini API Service]
  C --> D[gemini-3-pro-preview]
  C --> E[gemini-2.5-flash-image]
  C --> F[Google Search API]

  subgraph "Frontend Layer"
    B
  end

  subgraph "AI Service Layer"
    C
    D
    E
    F
  end
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + TailwindCSS@3 + Vite
- Initialization Tool: vite-init
- Backend: None (direct Gemini API integration from frontend)
- AI Models: gemini-3-pro-preview (text analysis), gemini-2.5-flash-image (image generation)
- External Services: Google Search API (for market research), Google Fonts API (dynamic typography loading)

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Single-page application with dynamic content rendering based on workflow state |

## 4. API Definitions

### 4.1 Core API - Gemini Orchestration Service

**Phase 1: Diagnosis**
```
POST https://generativelanguage.googleapis.com/v1beta/models/gemini-3-pro-preview:generateContent
```

Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| brandName | string | true | Company/product name |
| context | string | true | Company description, mission, or website URL |
| systemPrompt | string | true | Senior Brand Analyst role prompt |

**Phase 2: Market Research**
```
POST https://generativelanguage.googleapis.com/v1beta/models/gemini-3-pro-preview:generateContent
```

Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| diagnosisOutput | string | true | Output from Phase 1 |
| systemPrompt | string | true | Market Researcher role prompt with googleSearch tool |

**Phase 3: Strategy Development**
```
POST https://generativelanguage.googleapis.com/v1beta/models/gemini-3-pro-preview:generateContent
```

Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| combinedPhases1And2 | string | true | Concatenated outputs from Phases 1 and 2 |
| systemPrompt | string | true | Chief Strategy Officer role prompt |

**Phase 4: Creative Direction & BrandDNA Generation**
```
POST https://generativelanguage.googleapis.com/v1beta/models/gemini-3-pro-preview:generateContent
```

Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| allPreviousOutputs | string | true | All previous phase outputs combined |
| systemPrompt | string | true | Chief Creative Officer role prompt with JSON schema |
| responseMimeType | string | true | "application/json" (enforces JSON output) |

Response: BrandDNA JSON Object
```json
{
  "identity": {
    "name": "string",
    "tagline": "string", 
    "description": "string"
  },
  "visuals": {
    "palette": {
      "primary_hex": "string",
      "secondary_hex": "string",
      "accent_hex": "string"
    },
    "typography": {
      "header_font_name": "string",
      "body_font_name": "string"
    },
    "style_keywords": ["string"]
  },
  "assets_prompts": {
    "moodboard_prompt": "string",
    "logo_concept": "string",
    "typography_specimen_prompt": "string"
  },
  "content": [
    {
      "title": "string",
      "markdown_body": "string",
      "layout_type": "string"
    }
  ]
}
```

**Asset Generation API**
```
POST https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent
```

Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| imagePrompt | string | true | Generated prompt from BrandDNA.assets_prompts |

Response: base64 encoded image data

**Google Fonts Dynamic Loading**
```
GET https://fonts.googleapis.com/css2?family={fontName}:wght@400;700&display=swap
```

## 5. Server Architecture Diagram
Not applicable - this is a client-side only application with direct API integrations.

## 6. Data Model
Not applicable - no persistent database storage. All data is managed in React component state and temporary API responses.