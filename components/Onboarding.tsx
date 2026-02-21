"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const GOALS = [
  'News and articles',
  'TV and movies',
  'Academic / professional setting',
  'Travel and daily life',
  'Slang and casual speech'
]

const LANGUAGES = [
  'English', 'Spanish', 'French', 'German', 'Chinese', 'Japanese', 'Portuguese', 'Italian', 'Russian', 'Arabic'
]

const PROFICIENCIES = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']

export default function Onboarding() {
  const router = useRouter()
  const [targetLanguage, setTargetLanguage] = useState('English')
  const [nativeLanguage, setNativeLanguage] = useState('English')
  const [proficiency, setProficiency] = useState('B1')
  const [goals, setGoals] = useState<string[]>([])
  const [firstWord, setFirstWord] = useState('')

  useEffect(() => {
    try {
      const raw = localStorage.getItem('onboarding')
      if (raw) {
        const data = JSON.parse(raw)
        setTargetLanguage(data.targetLanguage || 'English')
        setNativeLanguage(data.nativeLanguage || 'English')
        setProficiency(data.proficiency || 'B1')
        setGoals(data.goals || [])
      }
    } catch (e) {
      // ignore
    }
  }, [])

  const toggleGoal = (g: string) => {
    setGoals(prev => prev.includes(g) ? prev.filter(x => x !== g) : [...prev, g])
  }

  const handleSave = () => {
    const payload = {
      targetLanguage,
      nativeLanguage,
      proficiency,
      goals,
      createdAt: new Date().toISOString()
    }
    localStorage.setItem('onboarding', JSON.stringify(payload))

    if (firstWord.trim()) {
      localStorage.setItem('first_word_example', firstWord.trim())
      const q = encodeURIComponent(firstWord.trim())
      router.push(`/?q=${q}`)
      return
    }

    // simple success moment before redirecting
    router.push('/')
  }

  return (
    <div className="max-w-3xl mx-auto mt-32 bg-white rounded-3xl p-8 shadow-custom-lg">
      <h2 className="font-serif text-3xl font-bold text-ink mb-2">Welcome — let's personalize your experience</h2>
      <p className="text-sage mb-6">Just a few quick preferences to suggest useful words for you.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <label className="space-y-2">
          <div className="font-medium text-sm text-ink">Target language</div>
          <select value={targetLanguage} onChange={(e) => setTargetLanguage(e.target.value)} className="input-field w-full">
            {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </label>

        <label className="space-y-2">
          <div className="font-medium text-sm text-ink">Native language</div>
          <select value={nativeLanguage} onChange={(e) => setNativeLanguage(e.target.value)} className="input-field w-full">
            {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </label>
      </div>

      <div className="mb-6">
        <div className="font-medium text-sm text-ink mb-2">Self-rated proficiency</div>
        <div className="flex gap-2 flex-wrap">
          {PROFICIENCIES.map(p => (
            <button
              key={p}
              onClick={() => setProficiency(p)}
              className={`px-4 py-2 rounded-full font-medium ${proficiency === p ? 'bg-ink text-cream' : 'bg-sand hover:bg-sage'}`}>
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <div className="font-medium text-sm text-ink mb-2">Learning goals (select all that apply)</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {GOALS.map(g => (
            <label key={g} className="flex items-center gap-3 p-3 rounded-xl border hover:shadow-sm cursor-pointer">
              <input type="checkbox" checked={goals.includes(g)} onChange={() => toggleGoal(g)} />
              <span className="text-ink">{g}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <div className="font-medium text-sm text-ink mb-2">First success moment</div>
        <p className="text-sage text-sm mb-2">Type a word you recently saw but weren't 100% sure about — we'll show you how to lookup and save it.</p>
        <div className="flex gap-3">
          <input
            value={firstWord}
            onChange={(e) => setFirstWord(e.target.value)}
            placeholder="e.g., ubiquitous"
            className="input-field flex-1"
          />
          <button onClick={handleSave} className="btn-primary">Get started</button>
        </div>
      </div>

      <div className="text-sage text-sm">You can update these preferences anytime in settings.</div>
    </div>
  )
}
