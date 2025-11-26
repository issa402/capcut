'use client'

import { useState } from 'react'

interface Idea {
  id: string
  content: string
  emotion?: string
  tags?: string[]
  created_at: string
  related_ideas?: string[]
}

export default function IdeaVault() {
  const [ideas, setIdeas] = useState<Idea[]>([])
  const [newIdea, setNewIdea] = useState('')
  const [emotion, setEmotion] = useState('')
  const [tags, setTags] = useState('')
  const [loading, setLoading] = useState(false)
  const [similarIdeas, setSimilarIdeas] = useState<string[]>([])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/ideas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: newIdea,
          emotion: emotion || undefined,
          tags: tags ? tags.split(',').map(t => t.trim()) : undefined
        })
      })

      const data = await response.json()
      
      if (data.success) {
        setIdeas([data.idea, ...ideas])
        setSimilarIdeas(data.similar_ideas || [])
        setNewIdea('')
        setEmotion('')
        setTags('')
      }
    } catch (error) {
      console.error('Error saving idea:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold mb-2">💡 Idea Vault</h2>
        <p className="text-gray-400">Store your ideas and watch them branch automatically</p>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-purple-500/30 rounded-xl p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Your Idea</label>
          <textarea
            value={newIdea}
            onChange={(e) => setNewIdea(e.target.value)}
            placeholder="Type your creative idea here... (e.g., 'Luis Diaz edit with emotional build-up and fast cuts on beat drops')"
            className="w-full bg-black/50 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 min-h-[120px]"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Emotion/Vibe (optional)</label>
            <input
              type="text"
              value={emotion}
              onChange={(e) => setEmotion(e.target.value)}
              placeholder="e.g., sad, energetic, motivational"
              className="w-full bg-black/50 border border-purple-500/30 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Tags (optional, comma-separated)</label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="e.g., football, edit, viral"
              className="w-full bg-black/50 border border-purple-500/30 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 rounded-lg transition-all disabled:opacity-50"
        >
          {loading ? '🔄 Storing...' : '💾 Store Idea'}
        </button>
      </form>

      {/* Similar Ideas Alert */}
      {similarIdeas.length > 0 && (
        <div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-4">
          <p className="text-blue-300 font-medium">🔗 Found {similarIdeas.length} similar ideas! Auto-linked.</p>
        </div>
      )}

      {/* Ideas List */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Your Ideas ({ideas.length})</h3>
        
        {ideas.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p className="text-4xl mb-4">🧠</p>
            <p>No ideas yet. Start storing your creative thoughts!</p>
          </div>
        ) : (
          ideas.map((idea) => (
            <div key={idea.id} className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-lg p-5 hover:border-purple-500/50 transition-all">
              <p className="text-white mb-3">{idea.content}</p>
              
              <div className="flex items-center gap-4 text-sm text-gray-400">
                {idea.emotion && (
                  <span className="bg-purple-900/50 px-3 py-1 rounded-full">😊 {idea.emotion}</span>
                )}
                {idea.tags && idea.tags.length > 0 && (
                  <div className="flex gap-2">
                    {idea.tags.map((tag, i) => (
                      <span key={i} className="bg-gray-700/50 px-2 py-1 rounded">#{tag}</span>
                    ))}
                  </div>
                )}
                <span className="ml-auto">{new Date(idea.created_at).toLocaleDateString()}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

