export type BadgeTone = 'success' | 'warning' | 'error' | 'info' | 'neutral'

const KEYWORD_TONES: Array<{ tone: BadgeTone; keywords: string[] }> = [
  { tone: 'success', keywords: ['production', 'healthy', 'ready', 'active', 'stable', 'allow', 'passed', 'completed'] },
  { tone: 'error', keywords: ['failed', 'error', 'unhealthy', 'blocked', 'critical'] },
  { tone: 'warning', keywords: ['staging', 'warning', 'degraded', 'queued', 'pending', 'review'] },
  { tone: 'neutral', keywords: ['development', 'draft', 'archived'] },
]

export function toneForStatusWord(word: string): BadgeTone {
  const normalized = word.toLowerCase()
  for (const entry of KEYWORD_TONES) {
    if (entry.keywords.some((keyword) => normalized.includes(keyword))) {
      return entry.tone
    }
  }
  return 'info'
}
