import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

// Client for browser
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Admin client for server-side operations
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)

// Database types
export interface Idea {
  id: string
  content: string
  embedding: number[]
  emotion?: string
  tags?: string[]
  created_at: string
  updated_at: string
  parent_id?: string
  related_ideas?: string[]
}

export interface Trend {
  id: string
  platform: string
  url: string
  title: string
  description: string
  audio_name?: string
  views: number
  likes: number
  engagement_rate: number
  effects: string[]
  transitions: string[]
  timing_breakdown: any
  emotion: string
  created_at: string
}

export interface EditBlueprint {
  id: string
  idea_id: string
  trend_id?: string
  subject: string
  audio: string
  emotion: string
  intro: {
    duration: number
    clips: string[]
    effects: string[]
  }
  main_sequence: {
    beat_drops: number[]
    clip_timings: { start: number; end: number; description: string }[]
    transitions: string[]
    effects: string[]
  }
  outro: {
    duration: number
    effects: string[]
  }
  color_grading: string
  overall_vibe: string
  created_at: string
}

