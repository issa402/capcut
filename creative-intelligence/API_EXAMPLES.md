# 🔌 API Examples

Complete examples for using the Creative Intelligence System APIs.

---

## 💡 Idea Vault API

### Store a New Idea

**Endpoint**: `POST /api/ideas`

**Request:**
```json
{
  "content": "Luis Diaz edit with emotional build-up and fast cuts on beat drops",
  "emotion": "energetic",
  "tags": ["football", "edit", "viral"]
}
```

**Response:**
```json
{
  "success": true,
  "idea": {
    "id": "idea_1234567890",
    "content": "Luis Diaz edit with emotional build-up and fast cuts on beat drops",
    "embedding": [0.123, 0.456, ...],
    "emotion": "energetic",
    "tags": ["football", "edit", "viral"],
    "parent_id": null,
    "related_ideas": ["idea_987654321"],
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T10:30:00Z"
  },
  "similar_ideas": ["idea_987654321"],
  "message": "Idea stored successfully"
}
```

### Fetch All Ideas

**Endpoint**: `GET /api/ideas`

**Response:**
```json
{
  "success": true,
  "ideas": [
    {
      "id": "idea_1234567890",
      "content": "Luis Diaz edit...",
      "emotion": "energetic",
      "tags": ["football", "edit", "viral"],
      "created_at": "2024-01-15T10:30:00Z"
    }
  ],
  "message": "All ideas fetched"
}
```

### Search Similar Ideas

**Endpoint**: `GET /api/ideas?query=football edit with fast cuts`

**Response:**
```json
{
  "success": true,
  "ideas": [
    {
      "id": "idea_1234567890",
      "content": "Luis Diaz edit with emotional build-up and fast cuts on beat drops",
      "similarity": 0.92
    }
  ],
  "message": "Similar ideas found"
}
```

---

## 📈 Trend Analyzer API

### Analyze a Trend

**Endpoint**: `POST /api/trends/analyze`

**Request:**
```json
{
  "url": "https://tiktok.com/@user/video/123456",
  "title": "Fah Fah beat drop trend",
  "description": "Fast cuts synced to beat drops with emotional build-up",
  "audio": "Fah Fah - Lil Tjay",
  "platform": "tiktok"
}
```

**Response:**
```json
{
  "success": true,
  "trend": {
    "id": "trend_1234567890",
    "platform": "tiktok",
    "url": "https://tiktok.com/@user/video/123456",
    "title": "Fah Fah beat drop trend",
    "description": "Fast cuts synced to beat drops with emotional build-up",
    "audio_name": "Fah Fah - Lil Tjay",
    "views": 1500000,
    "likes": 250000,
    "engagement_rate": 16.67,
    "emotion": "energetic",
    "effects": ["fast cuts", "beat sync", "color pop"],
    "transitions": [],
    "timing_breakdown": {
      "pattern": "build-up with drop"
    },
    "created_at": "2024-01-15T10:30:00Z"
  },
  "analysis": {
    "emotion": "energetic",
    "key_elements": ["fast cuts", "beat sync", "color pop"],
    "timing_pattern": "build-up with drop",
    "success_factors": [
      "perfect audio sync",
      "emotional hook",
      "relatable"
    ],
    "engagement_score": 16.67,
    "virality_potential": "HIGH"
  },
  "message": "Trend analyzed successfully"
}
```

---

## 🎬 Blueprint Generator API

### Generate Edit Blueprint

**Endpoint**: `POST /api/blueprint/generate`

**Request:**
```json
{
  "subject": "Luis Diaz",
  "audio": "Fah Fah - Lil Tjay",
  "emotion": "energetic",
  "idea_content": "Fast cuts with emotional build-up",
  "trend_id": "trend_1234567890"
}
```

**Response:**
```json
{
  "success": true,
  "blueprint": {
    "id": "blueprint_1234567890",
    "idea_id": null,
    "trend_id": "trend_1234567890",
    "subject": "Luis Diaz",
    "audio": "Fah Fah - Lil Tjay",
    "emotion": "energetic",
    "intro": {
      "duration": 2.5,
      "clips": [
        "Close-up of Luis Diaz looking focused",
        "Wide shot establishing scene"
      ],
      "effects": ["Slow motion 0.5x", "Slight zoom in", "Vignette"]
    },
    "main_sequence": {
      "beat_drops": [3.2, 6.8, 10.4],
      "clip_timings": [
        {
          "start": 0,
          "end": 2.5,
          "description": "Intro - slow build"
        },
        {
          "start": 2.5,
          "end": 3.2,
          "description": "Tension build before drop"
        },
        {
          "start": 3.2,
          "end": 6.8,
          "description": "First drop - fast action clips"
        }
      ],
      "transitions": ["Hard cut on beat", "Zoom transition", "Spin transition"],
      "effects": ["Speed ramp", "Motion blur", "RGB split", "Shake"]
    },
    "outro": {
      "duration": 2,
      "effects": ["Slow fade", "Text overlay with CTA"]
    },
    "color_grading": "High contrast, crushed blacks, vibrant colors, teal/orange look",
    "overall_vibe": "energetic and dynamic",
    "created_at": "2024-01-15T10:30:00Z"
  },
  "instructions": "🎬 EDIT BLUEPRINT: Luis Diaz\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n🎵 AUDIO: Fah Fah - Lil Tjay\n😊 EMOTION: energetic\n🎨 VIBE: energetic and dynamic\n\n...",
  "message": "Edit blueprint generated successfully"
}
```

---

## 🔥 Usage Examples (JavaScript/TypeScript)

### Store an Idea
```typescript
const storeIdea = async (content: string, emotion?: string, tags?: string[]) => {
  const response = await fetch('/api/ideas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content, emotion, tags })
  })
  
  const data = await response.json()
  console.log('Stored idea:', data.idea)
  console.log('Similar ideas found:', data.similar_ideas)
}

// Usage
await storeIdea(
  'Luis Diaz edit with emotional build-up',
  'energetic',
  ['football', 'edit']
)
```

### Analyze a Trend
```typescript
const analyzeTrend = async (title: string, audio: string) => {
  const response = await fetch('/api/trends/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, audio })
  })
  
  const data = await response.json()
  console.log('Trend analysis:', data.analysis)
  console.log('Virality potential:', data.analysis.virality_potential)
}

// Usage
await analyzeTrend('Fah Fah beat drop trend', 'Fah Fah - Lil Tjay')
```

### Generate Blueprint
```typescript
const generateBlueprint = async (
  subject: string,
  audio: string,
  emotion: string
) => {
  const response = await fetch('/api/blueprint/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ subject, audio, emotion })
  })
  
  const data = await response.json()
  console.log('Blueprint:', data.blueprint)
  console.log('Instructions:\n', data.instructions)
}

// Usage
await generateBlueprint('Luis Diaz', 'Fah Fah - Lil Tjay', 'energetic')
```

---

## 🐍 Python Examples

### Store an Idea
```python
import requests

def store_idea(content, emotion=None, tags=None):
    response = requests.post('http://localhost:3000/api/ideas', json={
        'content': content,
        'emotion': emotion,
        'tags': tags
    })
    data = response.json()
    print(f"Stored idea: {data['idea']['id']}")
    print(f"Similar ideas: {data['similar_ideas']}")

# Usage
store_idea(
    'Luis Diaz edit with emotional build-up',
    emotion='energetic',
    tags=['football', 'edit']
)
```

---

Built with 🔥 for creators

