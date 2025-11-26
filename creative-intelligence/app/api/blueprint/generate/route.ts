import { NextRequest, NextResponse } from 'next/server'
import { openai } from '@/lib/openai'
import { supabaseAdmin } from '@/lib/supabase'

// POST - Generate edit blueprint
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      idea_id,
      idea_content,
      subject, 
      audio, 
      emotion, 
      trend_id,
      reference_trends 
    } = body

    if (!subject || !audio || !emotion) {
      return NextResponse.json(
        { success: false, error: 'Subject, audio, and emotion are required' },
        { status: 400 }
      )
    }

    // Fetch trend data if trend_id provided
    let trendData = null
    if (trend_id) {
      const { data } = await supabaseAdmin
        .from('trends')
        .select('*')
        .eq('id', trend_id)
        .single()
      trendData = data
    }

    // Generate blueprint with AI
    const blueprint = await openai.generateEditBlueprint({
      idea: idea_content || 'Create an engaging edit',
      subject,
      audio,
      emotion,
      trend: trendData
    })

    // Store blueprint
    const { data, error } = await supabaseAdmin
      .from('edit_blueprints')
      .insert({
        idea_id: idea_id || null,
        trend_id: trend_id || null,
        subject,
        audio,
        emotion,
        intro: blueprint.intro,
        main_sequence: blueprint.main_sequence,
        outro: blueprint.outro,
        color_grading: blueprint.color_grading,
        overall_vibe: blueprint.overall_vibe
      })
      .select()
      .single()

    if (error) {
      console.error('Error storing blueprint:', error)
      return NextResponse.json(
        { success: false, error: 'Failed to store blueprint' },
        { status: 500 }
      )
    }

    // Format as actionable instructions
    const instructions = formatBlueprintInstructions(data)

    return NextResponse.json({
      success: true,
      blueprint: data,
      instructions,
      message: 'Edit blueprint generated successfully'
    })
  } catch (error) {
    console.error('Error generating blueprint:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to generate blueprint' },
      { status: 500 }
    )
  }
}

function formatBlueprintInstructions(blueprint: any): string {
  return `
🎬 EDIT BLUEPRINT: ${blueprint.subject}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎵 AUDIO: ${blueprint.audio}
😊 EMOTION: ${blueprint.emotion}
🎨 VIBE: ${blueprint.overall_vibe}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📍 INTRO (0:00 - ${blueprint.intro.duration}s)
${blueprint.intro.clips.map((clip: string, i: number) => `  ${i + 1}. ${clip}`).join('\n')}

Effects: ${blueprint.intro.effects.join(', ')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

⚡ MAIN SEQUENCE
Beat Drops: ${blueprint.main_sequence.beat_drops.map((t: number) => `${t}s`).join(', ')}

${blueprint.main_sequence.clip_timings.map((timing: any, i: number) => `
  ${i + 1}. ${timing.start}s - ${timing.end}s
     ${timing.description}
`).join('')}

Transitions: ${blueprint.main_sequence.transitions.join(' → ')}
Effects: ${blueprint.main_sequence.effects.join(', ')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎭 OUTRO (Last ${blueprint.outro.duration}s)
Effects: ${blueprint.outro.effects.join(', ')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎨 COLOR GRADING
${blueprint.color_grading}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`.trim()
}

