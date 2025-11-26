# 🎬 Creative Intelligence System

**AI-Powered Edit Blueprint Generator for Content Creators**

This is a high-value system that helps you:
- 💡 **Store ideas** with vector embeddings that auto-link similar concepts
- 📈 **Analyze viral trends** from TikTok/Instagram
- 🎬 **Generate exact edit blueprints** with timestamps, effects, and transitions

---

## 🔥 Features

### 1. Idea Vault
- Store your creative ideas with semantic search
- Auto-link related ideas using AI embeddings
- Branch ideas over time as they evolve
- Tag and categorize by emotion/vibe

### 2. Trend Analyzer
- Input TikTok/Instagram trends
- AI analyzes what makes them viral
- Extract key elements: timing, effects, emotions
- Get engagement scores and virality potential

### 3. Edit Blueprint Generator
- Input: Subject (e.g., "Luis Diaz"), Audio, Emotion
- Output: **Exact editing instructions**
  - Intro clips and effects
  - Beat drop timings
  - Clip-by-clip breakdown with timestamps
  - Transitions and effects
  - Color grading suggestions
  - Overall vibe/style

---

## 🚀 Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Supabase
1. Create a Supabase project at https://supabase.com
2. Run the SQL schema in `supabase-schema.sql` in your Supabase SQL editor
3. Enable the `pgvector` extension in your project

### 3. Set Up OpenAI
1. Get an API key from https://platform.openai.com
2. Add it to your `.env.local` file

### 4. Configure Environment Variables
Copy `.env.local` and fill in your credentials:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# OpenAI
OPENAI_API_KEY=your_openai_api_key

# TikTok API (optional)
TIKTOK_API_KEY=your_tiktok_api_key
```

### 5. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🚀

---

## 📖 How to Use

### Store an Idea
1. Go to **Idea Vault** tab
2. Type your creative idea
3. Add emotion/vibe and tags (optional)
4. Click "Store Idea"
5. System will auto-link similar ideas!

### Analyze a Trend
1. Go to **Trend Analyzer** tab
2. Input TikTok URL or trend name
3. Add description and audio name
4. Click "Analyze Trend"
5. Get detailed breakdown of what makes it viral

### Generate Edit Blueprint
1. Go to **Blueprint Generator** tab
2. Input:
   - Subject (e.g., "Luis Diaz")
   - Audio (e.g., "Fah Fah - Lil Tjay")
   - Emotion (sad, energetic, etc.)
3. Click "Generate Blueprint"
4. Get **exact editing instructions** with:
   - Intro clips and duration
   - Beat drop timings
   - Clip-by-clip breakdown
   - Transitions and effects
   - Color grading
5. Copy to clipboard and start editing!

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL + pgvector)
- **AI**: OpenAI (GPT-4 + Embeddings)
- **Trend Scraping**: TikTok API / Apify (placeholder)

---

## 🎯 Example Use Case

**Input:**
- Subject: Luis Diaz
- Audio: Fah Fah - Lil Tjay
- Emotion: Energetic

**Output:**
```
🎬 EDIT BLUEPRINT: Luis Diaz
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎵 AUDIO: Fah Fah - Lil Tjay
😊 EMOTION: energetic
🎨 VIBE: energetic and dynamic

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📍 INTRO (0:00 - 2.5s)
  1. Close-up of Luis Diaz looking focused
  2. Wide shot establishing scene

Effects: Slow motion 0.5x, Slight zoom in, Vignette

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

⚡ MAIN SEQUENCE
Beat Drops: 3.2s, 6.8s, 10.4s

  1. 0s - 2.5s
     Intro - slow build

  2. 2.5s - 3.2s
     Tension build before drop

  3. 3.2s - 6.8s
     First drop - fast action clips

Transitions: Hard cut on beat → Zoom transition → Spin transition
Effects: Speed ramp, Motion blur, RGB split, Shake

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎭 OUTRO (Last 2s)
Effects: Slow fade, Text overlay with CTA

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎨 COLOR GRADING
High contrast, crushed blacks, vibrant colors, teal/orange look
```

---

## 🔮 Future Enhancements

- [ ] Real TikTok scraping integration
- [ ] Auto-download trending audios
- [ ] Export blueprints to CapCut/Premiere Pro
- [ ] Collaborative idea boards
- [ ] Trend prediction AI
- [ ] Mobile app

---

## 📝 License

MIT - Build something amazing! 🚀
