import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { openai } from '@/lib/openai'

// GET - Fetch all ideas or search
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const query = searchParams.get('query')
    const parentId = searchParams.get('parent_id')

    // If searching by semantic similarity
    if (query) {
      const embedding = await openai.generateEmbedding(query)
      const similarIdeas = await openai.findSimilarIdeas(embedding, 0.8)

      return NextResponse.json({
        success: true,
        ideas: similarIdeas,
        message: 'Similar ideas found'
      })
    }

    // If filtering by parent (branched ideas)
    if (parentId) {
      const { data, error } = await supabaseAdmin
        .from('ideas')
        .select('*')
        .eq('parent_id', parentId)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error fetching child ideas:', error)
        return NextResponse.json(
          { success: false, error: 'Failed to fetch child ideas' },
          { status: 500 }
        )
      }

      return NextResponse.json({
        success: true,
        ideas: data || [],
        message: 'Child ideas fetched'
      })
    }

    // Fetch all ideas
    const { data, error } = await supabaseAdmin
      .from('ideas')
      .select('id, content, emotion, tags, created_at, updated_at, parent_id')
      .order('created_at', { ascending: false })
      .limit(100)

    if (error) {
      console.error('Error fetching ideas:', error)
      return NextResponse.json(
        { success: false, error: 'Failed to fetch ideas' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      ideas: data || [],
      message: 'All ideas fetched'
    })
  } catch (error) {
    console.error('Error fetching ideas:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch ideas' },
      { status: 500 }
    )
  }
}

// POST - Create new idea
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { content, emotion, tags, parent_id } = body

    if (!content) {
      return NextResponse.json(
        { success: false, error: 'Content is required' },
        { status: 400 }
      )
    }

    // Generate embedding
    const embedding = await openai.generateEmbedding(content)

    // Find similar ideas for auto-linking
    const similarIdeas = await openai.findSimilarIdeas(embedding, 0.85)
    const similarIdeaIds = similarIdeas.map((idea: any) => idea.id)

    // Store in Supabase
    const { data, error } = await supabaseAdmin
      .from('ideas')
      .insert({
        content,
        embedding: JSON.stringify(embedding), // Convert array to JSON string for storage
        emotion,
        tags,
        parent_id,
        related_ideas: similarIdeaIds
      })
      .select('id, content, emotion, tags, parent_id, related_ideas, created_at, updated_at')
      .single()

    if (error) {
      console.error('Error storing idea:', error)
      return NextResponse.json(
        { success: false, error: 'Failed to store idea' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      idea: data,
      similar_ideas: similarIdeas,
      message: 'Idea stored successfully'
    })
  } catch (error) {
    console.error('Error creating idea:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create idea' },
      { status: 500 }
    )
  }
}

