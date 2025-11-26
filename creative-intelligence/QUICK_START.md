# ⚡ Quick Start Guide

Get up and running in 5 minutes!

---

## 🚀 Installation (2 minutes)

```bash
# 1. Navigate to project
cd creative-intelligence

# 2. Install dependencies
npm install

# 3. Copy environment file
cp .env.local .env.local.example

# 4. Edit .env.local with your credentials
# (See below for where to get them)
```

---

## 🔑 Get Your API Keys (3 minutes)

### Supabase (1 minute)
1. Go to https://supabase.com
2. Click "New Project"
3. Wait for initialization
4. Go to **Settings** → **API**
5. Copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` public → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` → `SUPABASE_SERVICE_ROLE_KEY`

### OpenAI (1 minute)
1. Go to https://platform.openai.com
2. Sign in or create account
3. Go to **API Keys**
4. Click "Create new secret key"
5. Copy → `OPENAI_API_KEY`

### Set Up Database (1 minute)
1. In Supabase dashboard: **Database** → **Extensions**
2. Enable `vector` extension
3. Go to **SQL Editor**
4. Copy contents of `supabase-schema.sql`
5. Paste and click "Run"

---

## ▶️ Run the App

```bash
npm run dev
```

Open http://localhost:3000 🎉

---

## 🎯 Try It Out (1 minute)

### 1. Store an Idea
- Click **💡 Idea Vault**
- Type: "Luis Diaz edit with fast cuts on beat drops"
- Emotion: "energetic"
- Tags: "football, edit"
- Click **Store Idea**

### 2. Analyze a Trend
- Click **📈 Trend Analyzer**
- Title: "Fah Fah beat drop trend"
- Audio: "Fah Fah - Lil Tjay"
- Click **Analyze Trend**

### 3. Generate Blueprint
- Click **🎬 Blueprint Generator**
- Subject: "Luis Diaz"
- Audio: "Fah Fah - Lil Tjay"
- Emotion: "⚡ Energetic/Hype"
- Click **Generate Blueprint**
- Click **📋 Copy** to copy instructions

---

## 🔥 What You Get

The blueprint will give you:
- ✅ Exact clip timings (e.g., "0:00 - 2.5s")
- ✅ Beat drop timestamps (e.g., "3.2s, 6.8s, 10.4s")
- ✅ Specific effects (e.g., "Speed ramp, Motion blur")
- ✅ Transition types (e.g., "Hard cut on beat")
- ✅ Color grading suggestions
- ✅ Overall vibe/style

---

## 📚 Next Steps

### Connect Real APIs
Right now the system uses mock data. To connect real APIs:

1. **OpenAI** - Edit `lib/openai.ts` and uncomment the real API calls
2. **Supabase** - Edit API routes and uncomment database queries
3. **TikTok** - Add Apify or unofficial TikTok API

See `SETUP.md` for detailed instructions.

---

## 🐛 Troubleshooting

### Node version error
```bash
# Install Node 20+
nvm install 20
nvm use 20
```

### Port already in use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Module not found
```bash
npm install
```

### Supabase errors
- Check `.env.local` has correct credentials
- Verify you ran `supabase-schema.sql`
- Make sure `vector` extension is enabled

---

## 💡 Pro Tips

1. **Save your ideas immediately** - The vector DB will auto-link them to future ideas
2. **Analyze trends regularly** - Build a library of what works
3. **Copy blueprints to notes** - Reference them while editing
4. **Tag everything** - Makes searching easier later
5. **Use specific emotions** - Better AI results

---

## 🎬 Example Workflow

```
1. See a viral TikTok
   ↓
2. Analyze it in Trend Analyzer
   ↓
3. Store the idea in Idea Vault
   ↓
4. Generate blueprint for your subject
   ↓
5. Copy instructions
   ↓
6. Open CapCut/Premiere Pro
   ↓
7. Follow the blueprint exactly
   ↓
8. Post and go viral 🔥
```

---

## 📖 More Resources

- **Full Setup**: See `SETUP.md`
- **API Docs**: See `API_EXAMPLES.md`
- **Project Structure**: See `PROJECT_STRUCTURE.md`
- **Main Docs**: See `README.md`

---

## 🚀 Deploy to Production

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Initial commit"
git push

# 2. Deploy to Vercel
# Go to vercel.com
# Import your repo
# Add environment variables
# Deploy!
```

Your app will be live at `https://your-app.vercel.app`

---

**Now go create something viral! 🔥**

