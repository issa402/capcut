'use client'

import { useState } from 'react'

interface Blueprint {
  id: string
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
}

export default function BlueprintGenerator() {
  const [subject, setSubject] = useState('')
  const [audio, setAudio] = useState('')
  const [emotion, setEmotion] = useState('')
  const [ideaContent, setIdeaContent] = useState('')
  const [loading, setLoading] = useState(false)
  const [blueprint, setBlueprint] = useState<Blueprint | null>(null)
  const [instructions, setInstructions] = useState('')

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/blueprint/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject,
          audio,
          emotion,
          idea_content: ideaContent || undefined
        })
      })

      const data = await response.json()
      
      if (data.success) {
        setBlueprint(data.blueprint)
        setInstructions(data.instructions)
      }
    } catch (error) {
      console.error('Error generating blueprint:', error)
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(instructions)
    alert('Blueprint copied to clipboard! 📋')
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold mb-2">🎬 Edit Blueprint Generator</h2>
        <p className="text-gray-400">Get exact editing instructions for your next viral edit</p>
      </div>

      {/* Input Form */}
      <form onSubmit={handleGenerate} className="bg-gradient-to-br from-pink-900/30 to-red-900/30 border border-pink-500/30 rounded-xl p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Subject/Player</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g., Luis Diaz, Messi, Ronaldo"
            className="w-full bg-black/50 border border-pink-500/30 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-pink-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Audio/Sound</label>
          <input
            type="text"
            value={audio}
            onChange={(e) => setAudio(e.target.value)}
            placeholder="e.g., Fah Fah - Lil Tjay"
            className="w-full bg-black/50 border border-pink-500/30 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-pink-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Emotion/Vibe</label>
          <select
            value={emotion}
            onChange={(e) => setEmotion(e.target.value)}
            className="w-full bg-black/50 border border-pink-500/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-pink-500"
            required
          >
            <option value="">Select emotion...</option>
            <option value="sad">😢 Sad/Emotional</option>
            <option value="energetic">⚡ Energetic/Hype</option>
            <option value="motivational">💪 Motivational</option>
            <option value="aggressive">🔥 Aggressive/Intense</option>
            <option value="nostalgic">🌅 Nostalgic</option>
            <option value="triumphant">🏆 Triumphant</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Additional Idea/Context (optional)</label>
          <textarea
            value={ideaContent}
            onChange={(e) => setIdeaContent(e.target.value)}
            placeholder="Any specific ideas or references you want to include..."
            className="w-full bg-black/50 border border-pink-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 min-h-[100px]"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-700 hover:to-red-700 text-white font-semibold py-3 rounded-lg transition-all disabled:opacity-50"
        >
          {loading ? '🔄 Generating...' : '🎬 Generate Blueprint'}
        </button>
      </form>

      {/* Blueprint Results */}
      {blueprint && (
        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 border border-purple-500/30 rounded-lg p-4">
              <p className="text-sm text-gray-400">Subject</p>
              <p className="text-xl font-bold text-white">{blueprint.subject}</p>
            </div>
            <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 border border-purple-500/30 rounded-lg p-4">
              <p className="text-sm text-gray-400">Audio</p>
              <p className="text-xl font-bold text-white">{blueprint.audio}</p>
            </div>
            <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 border border-purple-500/30 rounded-lg p-4">
              <p className="text-sm text-gray-400">Vibe</p>
              <p className="text-xl font-bold text-white">{blueprint.emotion}</p>
            </div>
          </div>

          {/* Formatted Instructions */}
          <div className="bg-black/50 border border-green-500/30 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-green-400">📋 Your Edit Blueprint</h3>
              <button
                onClick={copyToClipboard}
                className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg font-medium transition-all"
              >
                📋 Copy
              </button>
            </div>
            
            <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono overflow-x-auto">
              {instructions}
            </pre>
          </div>
        </div>
      )}
    </div>
  )
}

