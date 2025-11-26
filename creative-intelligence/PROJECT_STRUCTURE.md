# 📁 Project Structure

```
creative-intelligence/
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   ├── ideas/
│   │   │   └── route.ts         # Idea Vault API (GET, POST)
│   │   ├── trends/
│   │   │   └── analyze/
│   │   │       └── route.ts     # Trend Analyzer API (POST)
│   │   └── blueprint/
│   │       └── generate/
│   │           └── route.ts     # Blueprint Generator API (POST)
│   ├── page.tsx                 # Main dashboard page
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Global styles
│
├── components/                   # React Components
│   ├── IdeaVault.tsx            # Idea storage & management UI
│   ├── TrendAnalyzer.tsx        # Trend analysis UI
│   └── BlueprintGenerator.tsx   # Edit blueprint generator UI
│
├── lib/                          # Utility libraries
│   ├── supabase.ts              # Supabase client & types
│   └── openai.ts                # OpenAI client & AI functions
│
├── public/                       # Static assets
│
├── .env.local                    # Environment variables (DO NOT COMMIT)
├── supabase-schema.sql          # Database schema for Supabase
├── README.md                     # Main documentation
├── SETUP.md                      # Setup instructions
├── PROJECT_STRUCTURE.md         # This file
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
├── tailwind.config.ts           # Tailwind CSS config
└── next.config.ts               # Next.js config
```

---

## 🔑 Key Files Explained

### API Routes

#### `app/api/ideas/route.ts`
- **GET**: Fetch all ideas or search by semantic similarity
- **POST**: Store new idea with vector embedding
- Auto-links similar ideas using cosine similarity

#### `app/api/trends/analyze/route.ts`
- **POST**: Analyze a viral trend
- Extracts emotion, key elements, timing patterns
- Calculates engagement score and virality potential

#### `app/api/blueprint/generate/route.ts`
- **POST**: Generate detailed edit blueprint
- Takes subject, audio, emotion as input
- Returns exact editing instructions with timestamps

---

### Components

#### `components/IdeaVault.tsx`
- Form to input creative ideas
- Displays stored ideas with tags and emotions
- Shows auto-linked similar ideas

#### `components/TrendAnalyzer.tsx`
- Form to input trend data (URL, title, description, audio)
- Displays AI analysis results
- Shows engagement metrics and success factors

#### `components/BlueprintGenerator.tsx`
- Form to input edit parameters
- Generates detailed edit blueprint
- Copy-to-clipboard functionality
- Formatted instructions with timestamps

---

### Libraries

#### `lib/supabase.ts`
- Supabase client configuration
- TypeScript interfaces for database tables:
  - `Idea`: Creative ideas with embeddings
  - `Trend`: Viral trends data
  - `EditBlueprint`: Generated edit instructions

#### `lib/openai.ts`
- OpenAI client wrapper
- Functions:
  - `generateEmbedding()`: Convert text to vector
  - `findSimilarIdeas()`: Semantic search
  - `analyzeTrend()`: AI trend analysis
  - `generateEditBlueprint()`: AI blueprint generation

---

## 🗄️ Database Schema

### Tables

#### `ideas`
- `id`: UUID (primary key)
- `content`: TEXT (the idea)
- `embedding`: vector(1536) (OpenAI embedding)
- `emotion`: TEXT (optional)
- `tags`: TEXT[] (array of tags)
- `parent_id`: UUID (for branching ideas)
- `related_ideas`: UUID[] (auto-linked similar ideas)
- `created_at`, `updated_at`: TIMESTAMP

#### `trends`
- `id`: UUID (primary key)
- `platform`: TEXT (tiktok, instagram, etc.)
- `url`: TEXT (link to trend)
- `title`: TEXT (trend name)
- `description`: TEXT
- `audio_name`: TEXT
- `views`, `likes`: BIGINT
- `engagement_rate`: DECIMAL
- `effects`: TEXT[] (visual effects used)
- `transitions`: TEXT[]
- `timing_breakdown`: JSONB
- `emotion`: TEXT
- `created_at`: TIMESTAMP

#### `edit_blueprints`
- `id`: UUID (primary key)
- `idea_id`: UUID (foreign key to ideas)
- `trend_id`: UUID (foreign key to trends)
- `subject`: TEXT (e.g., "Luis Diaz")
- `audio`: TEXT (e.g., "Fah Fah - Lil Tjay")
- `emotion`: TEXT (e.g., "energetic")
- `intro`: JSONB (intro clips and effects)
- `main_sequence`: JSONB (beat drops, timings, transitions)
- `outro`: JSONB (outro effects)
- `color_grading`: TEXT
- `overall_vibe`: TEXT
- `created_at`: TIMESTAMP

---

## 🔄 Data Flow

### Storing an Idea
```
User Input → IdeaVault Component
           ↓
POST /api/ideas
           ↓
OpenAI: Generate Embedding
           ↓
Supabase: Find Similar Ideas (pgvector)
           ↓
Supabase: Store Idea + Related Ideas
           ↓
Return to UI with Similar Ideas
```

### Analyzing a Trend
```
User Input → TrendAnalyzer Component
           ↓
POST /api/trends/analyze
           ↓
OpenAI GPT-4: Analyze Trend
           ↓
Extract: Emotion, Elements, Timing, Success Factors
           ↓
Supabase: Store Trend Data
           ↓
Return Analysis to UI
```

### Generating Blueprint
```
User Input → BlueprintGenerator Component
           ↓
POST /api/blueprint/generate
           ↓
(Optional) Fetch Trend Data from Supabase
           ↓
OpenAI GPT-4: Generate Detailed Blueprint
           ↓
Format Instructions with Timestamps
           ↓
Supabase: Store Blueprint
           ↓
Return Formatted Blueprint to UI
```

---

## 🎨 Styling

- **Framework**: Tailwind CSS
- **Theme**: Dark mode with purple/pink gradients
- **Components**: Custom styled with Tailwind utilities
- **Responsive**: Mobile-first design

---

## 🔐 Environment Variables

Required in `.env.local`:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL          # Public Supabase URL
NEXT_PUBLIC_SUPABASE_ANON_KEY     # Public anon key (safe for client)
SUPABASE_SERVICE_ROLE_KEY         # Secret service role key (server only)

# OpenAI
OPENAI_API_KEY                    # OpenAI API key

# TikTok (Optional)
TIKTOK_API_KEY                    # For future trend scraping
```

---

## 🚀 Extending the System

### Add New Features

1. **Real-time Collaboration**
   - Add Supabase Realtime subscriptions
   - Share ideas with team members

2. **Export to Editing Software**
   - Generate XML for Premiere Pro
   - Generate project files for CapCut

3. **Trend Prediction**
   - Train ML model on historical trends
   - Predict next viral trends

4. **Audio Library**
   - Integrate with Spotify/Apple Music APIs
   - Auto-download trending sounds

5. **Mobile App**
   - React Native version
   - On-the-go idea capture

---

Built with 🔥 for creators who want to dominate

