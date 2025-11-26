# 🚀 Setup Guide

## Prerequisites

⚠️ **Important**: This project requires Node.js >= 20.9.0

Check your Node version:
```bash
node --version
```

If you need to upgrade Node.js:

### Option 1: Using nvm (Recommended)
```bash
# Install nvm if you don't have it
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Install Node 20
nvm install 20
nvm use 20
```

### Option 2: Download from nodejs.org
Visit https://nodejs.org and download Node.js 20 LTS

---

## Installation Steps

### 1. Install Dependencies
```bash
cd creative-intelligence
npm install
```

### 2. Set Up Supabase

#### Create a Supabase Project
1. Go to https://supabase.com
2. Create a new project
3. Wait for it to initialize

#### Enable pgvector Extension
1. In your Supabase dashboard, go to **Database** → **Extensions**
2. Search for `vector` and enable it

#### Run the Schema
1. Go to **SQL Editor** in your Supabase dashboard
2. Copy the contents of `supabase-schema.sql`
3. Paste and run it

#### Get Your Credentials
1. Go to **Settings** → **API**
2. Copy:
   - Project URL
   - `anon` public key
   - `service_role` secret key

### 3. Set Up OpenAI

1. Go to https://platform.openai.com
2. Create an account or sign in
3. Go to **API Keys**
4. Create a new API key
5. Copy it (you won't see it again!)

### 4. Configure Environment Variables

Edit `.env.local` and add your credentials:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# OpenAI
OPENAI_API_KEY=sk-your_openai_key_here

# TikTok API (optional - for future use)
TIKTOK_API_KEY=your_tiktok_api_key_here
```

### 5. Run the Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser 🎉

---

## Troubleshooting

### "Module not found" errors
```bash
npm install
```

### Port 3000 already in use
```bash
# Kill the process using port 3000
lsof -ti:3000 | xargs kill -9

# Or run on a different port
npm run dev -- -p 3001
```

### Supabase connection errors
- Double-check your `.env.local` credentials
- Make sure you ran the SQL schema
- Verify pgvector extension is enabled

### OpenAI API errors
- Check your API key is valid
- Verify you have credits in your OpenAI account
- Check the API key has the correct permissions

---

## Testing the System

### 1. Test Idea Vault
1. Go to **Idea Vault** tab
2. Enter: "Luis Diaz edit with emotional build-up and fast cuts on beat drops"
3. Emotion: "energetic"
4. Tags: "football, edit, viral"
5. Click "Store Idea"
6. You should see it appear in the list below

### 2. Test Trend Analyzer
1. Go to **Trend Analyzer** tab
2. Title: "Fah Fah beat drop trend"
3. Description: "Fast cuts synced to beat drops with emotional build-up"
4. Audio: "Fah Fah - Lil Tjay"
5. Click "Analyze Trend"
6. You should see the analysis results

### 3. Test Blueprint Generator
1. Go to **Blueprint Generator** tab
2. Subject: "Luis Diaz"
3. Audio: "Fah Fah - Lil Tjay"
4. Emotion: "⚡ Energetic/Hype"
5. Click "Generate Blueprint"
6. You should see detailed edit instructions
7. Click "Copy" to copy to clipboard

---

## Next Steps

### Connect Real APIs

#### OpenAI Integration
Replace the mock functions in `lib/openai.ts` with real API calls:

```typescript
async generateEmbedding(text: string): Promise<number[]> {
  const response = await fetch('https://api.openai.com/v1/embeddings', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${this.apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'text-embedding-3-small',
      input: text
    })
  })
  
  const data = await response.json()
  return data.data[0].embedding
}
```

#### Supabase Integration
Uncomment the Supabase queries in the API routes:
- `app/api/ideas/route.ts`
- `app/api/trends/analyze/route.ts`
- `app/api/blueprint/generate/route.ts`

#### TikTok Scraping
Use Apify or unofficial TikTok API:
- https://apify.com/clockworks/tiktok-scraper
- Or build your own scraper

---

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to https://vercel.com
3. Import your repository
4. Add environment variables in Vercel dashboard
5. Deploy!

Your app will be live at `https://your-app.vercel.app`

---

## Support

If you run into issues:
1. Check the console for errors
2. Verify all environment variables are set
3. Make sure Supabase schema is properly set up
4. Check OpenAI API key is valid

---

Built with 🔥 by a creator for creators

