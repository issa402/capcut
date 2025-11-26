'use client'

import { useState } from 'react'

interface TrendAnalysis {
  trend: any
  analysis: {
    emotion: string
    key_elements: string[]
    timing_pattern: string
    success_factors: string[]
    engagement_score: number
    virality_potential: string
  }
}

export default function TrendAnalyzer() {
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [audio, setAudio] = useState('')
  const [loading, setLoading] = useState(false)
  const [analysis, setAnalysis] = useState<TrendAnalysis | null>(null)

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/trends/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: url || undefined,
          title,
          description: description || undefined,
          audio: audio || undefined
        })
      })

      const data = await response.json()
      
      if (data.success) {
        setAnalysis(data)
      }
    } catch (error) {
      console.error('Error analyzing trend:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold mb-2">📈 Trend Analyzer</h2>
        <p className="text-gray-400">Analyze viral trends and extract what makes them work</p>
      </div>

      {/* Input Form */}
      <form onSubmit={handleAnalyze} className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 border border-blue-500/30 rounded-xl p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">TikTok/Instagram URL (optional)</label>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://tiktok.com/@user/video/..."
            className="w-full bg-black/50 border border-blue-500/30 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Trend Title/Name</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., 'Fah Fah beat drop trend'"
            className="w-full bg-black/50 border border-blue-500/30 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Description (optional)</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe what happens in the trend..."
            className="w-full bg-black/50 border border-blue-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 min-h-[100px]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Audio/Sound Name (optional)</label>
          <input
            type="text"
            value={audio}
            onChange={(e) => setAudio(e.target.value)}
            placeholder="e.g., 'Fah Fah - Lil Tjay'"
            className="w-full bg-black/50 border border-blue-500/30 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 rounded-lg transition-all disabled:opacity-50"
        >
          {loading ? '🔄 Analyzing...' : '🔍 Analyze Trend'}
        </button>
      </form>

      {/* Analysis Results */}
      {analysis && (
        <div className="bg-gradient-to-br from-green-900/30 to-blue-900/30 border border-green-500/30 rounded-xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold">Analysis Results</h3>
            <span className={`px-4 py-2 rounded-full font-semibold ${
              analysis.analysis.virality_potential === 'HIGH' 
                ? 'bg-green-600 text-white' 
                : 'bg-yellow-600 text-white'
            }`}>
              {analysis.analysis.virality_potential} POTENTIAL
            </span>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-medium text-gray-400 mb-2">Emotion/Vibe</h4>
              <p className="text-xl font-semibold text-purple-300">😊 {analysis.analysis.emotion}</p>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-400 mb-2">Engagement Score</h4>
              <p className="text-xl font-semibold text-green-300">📊 {analysis.analysis.engagement_score.toFixed(2)}%</p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-400 mb-2">Key Elements</h4>
            <div className="flex flex-wrap gap-2">
              {analysis.analysis.key_elements.map((element, i) => (
                <span key={i} className="bg-purple-600/50 px-3 py-1 rounded-full text-sm">
                  ✨ {element}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-400 mb-2">Timing Pattern</h4>
            <p className="text-white">⏱️ {analysis.analysis.timing_pattern}</p>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-400 mb-2">Success Factors</h4>
            <ul className="space-y-2">
              {analysis.analysis.success_factors.map((factor, i) => (
                <li key={i} className="flex items-start gap-2 text-white">
                  <span className="text-green-400">✓</span>
                  {factor}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

