import { supabaseAdmin } from './supabase'

// OpenAI client for embeddings and GPT-4
export class OpenAIClient {
  private apiKey: string
  private baseUrl = 'https://api.openai.com/v1'

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  // Generate embeddings for idea storage
  async generateEmbedding(text: string): Promise<number[]> {
    if (!this.apiKey || this.apiKey === 'your_openai_api_key_here') {
      console.warn('⚠️  No OpenAI API key - using mock embedding')
      return Array(1536).fill(0).map(() => Math.random())
    }

    try {
      const response = await fetch(`${this.baseUrl}/embeddings`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'text-embedding-3-small',
          input: text,
          encoding_format: 'float'
        })
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(`OpenAI API error: ${error.error?.message || response.statusText}`)
      }

      const data = await response.json()
      return data.data[0].embedding
    } catch (error) {
      console.error('Error generating embedding:', error)
      throw error
    }
  }

  // Find similar ideas using cosine similarity
  async findSimilarIdeas(embedding: number[], threshold: number = 0.8): Promise<any[]> {
    try {
      // Use Supabase RPC function for vector similarity search
      const { data, error } = await supabaseAdmin.rpc('match_ideas', {
        query_embedding: embedding,
        match_threshold: threshold,
        match_count: 10
      })

      if (error) {
        console.error('Error finding similar ideas:', error)
        return []
      }

      return data || []
    } catch (error) {
      console.error('Error in findSimilarIdeas:', error)
      return []
    }
  }

  // Analyze trend and extract key elements
  async analyzeTrend(trendData: {
    title: string
    description: string
    audio?: string
    views: number
    likes: number
  }): Promise<{
    emotion: string
    key_elements: string[]
    timing_pattern: string
    success_factors: string[]
  }> {
    if (!this.apiKey || this.apiKey === 'your_openai_api_key_here') {
      console.warn('⚠️  No OpenAI API key - using mock analysis')
      return {
        emotion: 'energetic',
        key_elements: ['fast cuts', 'beat sync', 'color pop'],
        timing_pattern: 'build-up with drop',
        success_factors: ['perfect audio sync', 'emotional hook', 'relatable']
      }
    }

    try {
      const prompt = `Analyze this viral TikTok trend and extract key information:

Title: ${trendData.title}
Description: ${trendData.description}
Audio: ${trendData.audio || 'Unknown'}
Engagement: ${trendData.views} views, ${trendData.likes} likes

Extract and return ONLY a JSON object with:
1. emotion: Primary emotion/vibe (one word: energetic, sad, motivational, etc.)
2. key_elements: Array of key visual elements (e.g., ["fast cuts", "beat sync", "color grading"])
3. timing_pattern: Timing pattern description (e.g., "build-up with drop", "instant impact", "slow burn")
4. success_factors: Array of 3-5 reasons why it went viral

Return ONLY valid JSON, no other text.`

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: 'You are a viral content analyst. Return only valid JSON.' },
            { role: 'user', content: prompt }
          ],
          temperature: 0.7,
          response_format: { type: 'json_object' }
        })
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(`OpenAI API error: ${error.error?.message || response.statusText}`)
      }

      const data = await response.json()
      const content = data.choices[0].message.content
      return JSON.parse(content)
    } catch (error) {
      console.error('Error analyzing trend:', error)
      // Return mock data as fallback
      return {
        emotion: 'energetic',
        key_elements: ['fast cuts', 'beat sync', 'color pop'],
        timing_pattern: 'build-up with drop',
        success_factors: ['perfect audio sync', 'emotional hook', 'relatable']
      }
    }
  }

  // Generate edit blueprint
  async generateEditBlueprint(params: {
    idea: string
    subject: string
    audio: string
    emotion: string
    trend?: any
  }): Promise<any> {
    if (!this.apiKey || this.apiKey === 'your_openai_api_key_here') {
      console.warn('⚠️  No OpenAI API key - using mock blueprint')
      return {
        intro: {
          duration: 2.5,
          clips: [`Close-up of ${params.subject} looking focused`, 'Wide shot establishing scene'],
          effects: ['Slow motion 0.5x', 'Slight zoom in', 'Vignette']
        },
        main_sequence: {
          beat_drops: [3.2, 6.8, 10.4],
          clip_timings: [
            { start: 0, end: 2.5, description: 'Intro - slow build' },
            { start: 2.5, end: 3.2, description: 'Tension build before drop' },
            { start: 3.2, end: 6.8, description: 'First drop - fast action clips' },
            { start: 6.8, end: 10.4, description: 'Second sequence - skill showcase' },
            { start: 10.4, end: 14, description: 'Final drop - climax moment' }
          ],
          transitions: ['Hard cut on beat', 'Zoom transition', 'Spin transition', 'Flash'],
          effects: ['Speed ramp', 'Motion blur', 'RGB split', 'Shake']
        },
        outro: {
          duration: 2,
          effects: ['Slow fade', 'Text overlay with CTA']
        },
        color_grading: 'High contrast, crushed blacks, vibrant colors, teal/orange look',
        overall_vibe: `${params.emotion} and dynamic`
      }
    }

    try {
      const prompt = `Create a detailed edit blueprint for a ${params.subject} video edit:

Idea: ${params.idea}
Audio: ${params.audio}
Desired Emotion: ${params.emotion}
${params.trend ? `Reference Trend Analysis: ${JSON.stringify(params.trend)}` : ''}

Generate a complete edit blueprint with EXACT specifications:

1. intro: {
  duration: number (in seconds),
  clips: array of specific clip descriptions,
  effects: array of specific effects with parameters
}

2. main_sequence: {
  beat_drops: array of timestamps in seconds where beat drops occur,
  clip_timings: array of {start: number, end: number, description: string},
  transitions: array of specific transition types,
  effects: array of specific effects
}

3. outro: {
  duration: number (in seconds),
  effects: array of specific effects
}

4. color_grading: string describing the color grading style
5. overall_vibe: string describing the overall vibe

Be EXTREMELY specific with:
- Exact timestamps (e.g., 3.2s, not "around 3 seconds")
- Specific effect parameters (e.g., "Slow motion 0.5x", not just "slow motion")
- Detailed clip descriptions
- Professional editing terminology

Return ONLY valid JSON matching the structure above.`

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: 'You are a professional video editor and content creator. Generate detailed, actionable edit blueprints. Return only valid JSON.'
            },
            { role: 'user', content: prompt }
          ],
          temperature: 0.8,
          response_format: { type: 'json_object' }
        })
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(`OpenAI API error: ${error.error?.message || response.statusText}`)
      }

      const data = await response.json()
      const content = data.choices[0].message.content
      return JSON.parse(content)
    } catch (error) {
      console.error('Error generating blueprint:', error)
      // Return mock data as fallback
      return {
        intro: {
          duration: 2.5,
          clips: [`Close-up of ${params.subject} looking focused`, 'Wide shot establishing scene'],
          effects: ['Slow motion 0.5x', 'Slight zoom in', 'Vignette']
        },
        main_sequence: {
          beat_drops: [3.2, 6.8, 10.4],
          clip_timings: [
            { start: 0, end: 2.5, description: 'Intro - slow build' },
            { start: 2.5, end: 3.2, description: 'Tension build before drop' },
            { start: 3.2, end: 6.8, description: 'First drop - fast action clips' },
            { start: 6.8, end: 10.4, description: 'Second sequence - skill showcase' },
            { start: 10.4, end: 14, description: 'Final drop - climax moment' }
          ],
          transitions: ['Hard cut on beat', 'Zoom transition', 'Spin transition', 'Flash'],
          effects: ['Speed ramp', 'Motion blur', 'RGB split', 'Shake']
        },
        outro: {
          duration: 2,
          effects: ['Slow fade', 'Text overlay with CTA']
        },
        color_grading: 'High contrast, crushed blacks, vibrant colors, teal/orange look',
        overall_vibe: `${params.emotion} and dynamic`
      }
    }
  }
}

export const openai = new OpenAIClient(process.env.OPENAI_API_KEY || '')

