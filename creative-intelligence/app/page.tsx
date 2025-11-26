'use client'

import { useState } from 'react'
import IdeaVault from '@/components/IdeaVault'
import TrendAnalyzer from '@/components/TrendAnalyzer'
import BlueprintGenerator from '@/components/BlueprintGenerator'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'ideas' | 'trends' | 'blueprint'>('ideas')

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white">
      {/* Header */}
      <header className="border-b border-purple-500/30 backdrop-blur-sm bg-black/30">
        <div className="container mx-auto px-6 py-6">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
            Creative Intelligence System
          </h1>
          <p className="text-gray-400 mt-2">AI-Powered Edit Blueprint Generator</p>
        </div>
      </header>

      {/* Navigation */}
      <nav className="border-b border-purple-500/20 backdrop-blur-sm bg-black/20">
        <div className="container mx-auto px-6">
          <div className="flex gap-1">
            <button
              onClick={() => setActiveTab('ideas')}
              className={`px-6 py-4 font-semibold transition-all ${
                activeTab === 'ideas'
                  ? 'bg-purple-600 text-white border-b-2 border-purple-400'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              💡 Idea Vault
            </button>
            <button
              onClick={() => setActiveTab('trends')}
              className={`px-6 py-4 font-semibold transition-all ${
                activeTab === 'trends'
                  ? 'bg-purple-600 text-white border-b-2 border-purple-400'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              📈 Trend Analyzer
            </button>
            <button
              onClick={() => setActiveTab('blueprint')}
              className={`px-6 py-4 font-semibold transition-all ${
                activeTab === 'blueprint'
                  ? 'bg-purple-600 text-white border-b-2 border-purple-400'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              🎬 Blueprint Generator
            </button>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="container mx-auto px-6 py-8">
        {activeTab === 'ideas' && <IdeaVault />}
        {activeTab === 'trends' && <TrendAnalyzer />}
        {activeTab === 'blueprint' && <BlueprintGenerator />}
      </div>

      {/* Footer */}
      <footer className="border-t border-purple-500/20 mt-20 py-6 text-center text-gray-500">
        <p>Built for creators who want to dominate 🔥</p>
      </footer>
    </main>
  )
}
