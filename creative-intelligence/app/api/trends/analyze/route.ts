import { NextRequest, NextResponse } from 'next/server'
import { openai } from '@/lib/openai'
import { supabaseAdmin } from '@/lib/supabase'

// POST - Analyze a trend
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { url, title, description, audio, platform = 'tiktok' } = body

    if (!title && !url) {
      return NextResponse.json(
        { success: false, error: 'Title or URL is required' },
        { status: 400 }
      )
    }

    // In production, scrape TikTok data here
    // For now, use provided data or mock it
    const trendData = {
      title: title || 'Extracted from URL',
      description: description || 'Auto-extracted description',
      audio: audio || 'Unknown audio',
      views: 1500000,
      likes: 250000
    }

    // Analyze with AI
    const analysis = await openai.analyzeTrend(trendData)

    const engagementRate = (trendData.likes / trendData.views) * 100

    // Store trend in database
    const { data, error } = await supabaseAdmin
      .from('trends')
      .insert({
        platform,
        url: url || null,
        title: trendData.title,
        description: trendData.description,
        audio_name: trendData.audio,
        views: trendData.views,
        likes: trendData.likes,
        engagement_rate: engagementRate,
        emotion: analysis.emotion,
        effects: analysis.key_elements,
        transitions: [],
        timing_breakdown: { pattern: analysis.timing_pattern }
      })
      .select()
      .single()

    if (error) {
      console.error('Error storing trend:', error)
      return NextResponse.json(
        { success: false, error: 'Failed to store trend' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      trend: data,
      analysis: {
        ...analysis,
        engagement_score: engagementRate,
        virality_potential: engagementRate > 15 ? 'HIGH' : engagementRate > 10 ? 'MEDIUM' : 'LOW'
      },
      message: 'Trend analyzed successfully'
    })
  } catch (error) {
    console.error('Error analyzing trend:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to analyze trend' },
      { status: 500 }
    )
  }
}

