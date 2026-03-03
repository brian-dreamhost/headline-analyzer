import { useState, useRef, useCallback } from 'react'
import { analyzeHeadline } from './analyzer.js'
import ScoreGauge from './ScoreGauge.jsx'
import WordBalanceCard from './WordBalanceCard.jsx'
import LengthCard from './LengthCard.jsx'
import HeadlineTypeCard from './HeadlineTypeCard.jsx'
import SentimentCard from './SentimentCard.jsx'
import SuggestionsPanel from './SuggestionsPanel.jsx'
import HistoryPanel from './HistoryPanel.jsx'

function App() {
  const [headline, setHeadline] = useState('')
  const [result, setResult] = useState(null)
  const [history, setHistory] = useState([])
  const inputRef = useRef(null)

  const handleAnalyze = () => {
    const trimmed = headline.trim()
    if (!trimmed) return

    const analysis = analyzeHeadline(trimmed)
    if (analysis) {
      setResult(analysis)
      setHistory(prev => {
        const next = [{ headline: trimmed, score: analysis.score, interpretation: analysis.interpretation }, ...prev]
        return next.slice(0, 5)
      })
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleAnalyze()
    }
  }

  const handleHistoryClick = useCallback((h) => {
    setHeadline(h)
    const analysis = analyzeHeadline(h)
    if (analysis) {
      setResult(analysis)
    }
  }, [])

  const fillTestData = () => {
    setHeadline('7 Proven Ways to Double Your Website Traffic in 30 Days')
  }

  return (
    <div className="bg-glow bg-grid min-h-screen">
      <div className="relative z-10 max-w-[1600px] mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-galactic">
          <a href="https://seo-tools-tau.vercel.app/" className="text-azure hover:text-white transition-colors">Free Tools</a>
          <span className="mx-2 text-metal">/</span>
          <a href="https://seo-tools-tau.vercel.app/copywriting/" className="text-azure hover:text-white transition-colors">Copywriting Tools</a>
          <span className="mx-2 text-metal">/</span>
          <span className="text-cloudy">Headline Analyzer</span>
        </nav>

        {/* Header */}
        <header className="mb-10 animate-fadeIn">
          <div className="inline-block border border-turtle text-turtle rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            Free Tool
          </div>
          <h1 className="text-[2.7rem] sm:text-[3.6rem] font-bold text-white mb-3">
            Headline Analyzer
          </h1>
          <p className="text-cloudy text-lg max-w-2xl">
            Score your headline on word balance, length, sentiment, and structure. Get specific, actionable tips to write headlines that grab attention and drive clicks.
          </p>
        </header>

        <div className="flex justify-end mb-4">
          <button
            type="button"
            onClick={fillTestData}
            className="px-3 py-1.5 text-xs font-mono bg-prince/20 text-prince border border-prince/30 rounded hover:bg-prince/30 transition-colors focus:outline-none focus:ring-2 focus:ring-prince focus:ring-offset-2 focus:ring-offset-abyss"
          >
            Fill Test Data
          </button>
        </div>

        {/* Input Area */}
        <div className="card-gradient border border-metal/20 rounded-2xl p-6 sm:p-8 mb-8 animate-fadeIn">
          <label htmlFor="headline-input" className="block text-sm font-medium text-cloudy mb-2">
            Enter your headline
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <input
                ref={inputRef}
                id="headline-input"
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="e.g., 7 Proven Ways to Double Your Website Traffic in 30 Days"
                className="w-full bg-abyss border border-metal/30 rounded-lg px-4 py-3 text-white placeholder-galactic focus:outline-none focus:ring-2 focus:ring-azure focus:ring-offset-2 focus:ring-offset-abyss transition-colors text-base"
                autoComplete="off"
              />
            </div>
            <button
              onClick={handleAnalyze}
              disabled={!headline.trim()}
              className="bg-azure text-white font-semibold rounded-lg px-6 py-3 hover:bg-azure-hover focus:outline-none focus:ring-2 focus:ring-azure focus:ring-offset-2 focus:ring-offset-abyss transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 shrink-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0 1 12 15a9.065 9.065 0 0 0-6.23.693L5 14.5m14.8.8 1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0 1 12 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
              </svg>
              Analyze
            </button>
          </div>
          <div className="flex justify-between mt-2">
            <p className="text-xs text-galactic">
              Press Enter or click Analyze to score your headline
            </p>
            <p className="text-xs text-galactic">
              {headline.length} characters
            </p>
          </div>
        </div>

        {/* Results */}
        {result && (
          <div className="animate-fadeIn">
            {/* Score Display */}
            <div className="card-gradient border border-metal/20 rounded-2xl p-6 sm:p-8 mb-8 flex flex-col items-center text-center">
              <ScoreGauge score={result.score} color={result.interpretation.color} />
              <h2 className={`text-2xl font-bold mt-4 ${
                result.interpretation.color === 'turtle' ? 'text-turtle' :
                result.interpretation.color === 'azure' ? 'text-azure' :
                result.interpretation.color === 'tangerine' ? 'text-tangerine' :
                'text-coral'
              }`}>
                {result.interpretation.label}
              </h2>
              <p className="text-cloudy mt-1 max-w-md">
                {result.interpretation.description}
              </p>
              <p className="text-galactic text-sm mt-2">
                {result.interpretation.benchmark}
              </p>
            </div>

            {/* Score Breakdown Mini Bar */}
            <div className="card-gradient border border-metal/20 rounded-2xl p-6 mb-8">
              <h3 className="text-sm font-semibold text-galactic uppercase tracking-wider mb-4">Score Breakdown</h3>
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                <BreakdownItem label="Word Balance" value={result.breakdown.balance} max={30} />
                <BreakdownItem label="Length" value={result.breakdown.length} max={25} />
                <BreakdownItem label="Power Words" value={result.breakdown.powerEmotional} max={20} />
                <BreakdownItem label="Format" value={result.breakdown.typeBonus} max={15} />
                <BreakdownItem label="Sentiment" value={result.breakdown.sentiment} max={10} />
              </div>
            </div>

            {/* Breakdown Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="animate-slideUp" style={{ animationDelay: '0s' }}><WordBalanceCard data={result.wordBalance} /></div>
              <div className="animate-slideUp" style={{ animationDelay: '0.08s' }}><LengthCard data={result.length} /></div>
              <div className="animate-slideUp" style={{ animationDelay: '0.16s' }}><HeadlineTypeCard data={result.headlineType} /></div>
              <div className="animate-slideUp" style={{ animationDelay: '0.24s' }}><SentimentCard data={result.sentiment} /></div>
            </div>

            {/* Suggestions */}
            <SuggestionsPanel suggestions={result.suggestions} />
          </div>
        )}

        {/* History */}
        {history.length > 0 && (
          <HistoryPanel history={history} onSelect={handleHistoryClick} />
        )}

        {/* Footer */}
        <footer className="border-t border-metal/30 mt-16 py-8 text-center text-sm text-galactic">
          Free marketing tools by{' '}
          <a href="https://www.dreamhost.com" target="_blank" rel="noopener noreferrer" className="text-azure hover:text-white transition-colors">
            DreamHost
          </a>
        </footer>
      </div>
    </div>
  )
}

function BreakdownItem({ label, value, max }) {
  const pct = Math.round((value / max) * 100)
  const barColor = pct >= 80 ? 'bg-turtle' : pct >= 50 ? 'bg-azure' : pct >= 30 ? 'bg-tangerine' : 'bg-coral'

  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-cloudy">{label}</span>
        <span className="text-galactic">{value}/{max}</span>
      </div>
      <div className="h-2 bg-metal/20 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${barColor}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

export default App
