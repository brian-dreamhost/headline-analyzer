/**
 * Length Analysis card
 * Shows word count and character count vs. optimal ranges
 */
function LengthCard({ data }) {
  const { wordCount, charCount, wordStatus, charStatus, optimalWordMin, optimalWordMax, optimalCharMin, optimalCharMax } = data

  const statusConfig = {
    optimal: { label: 'Optimal', color: 'text-turtle', bg: 'bg-turtle/10', border: 'border-turtle/30' },
    short: { label: 'Too Short', color: 'text-tangerine', bg: 'bg-tangerine/10', border: 'border-tangerine/30' },
    long: { label: 'Too Long', color: 'text-coral', bg: 'bg-coral/10', border: 'border-coral/30' },
  }

  const wordConfig = statusConfig[wordStatus]
  const charConfig = statusConfig[charStatus]

  // Visual position on a bar (0 to 100%)
  const wordBarMax = 20
  const wordPosition = Math.min(100, Math.max(0, (wordCount / wordBarMax) * 100))
  const charBarMax = 100
  const charPosition = Math.min(100, Math.max(0, (charCount / charBarMax) * 100))

  // Optimal zone as percentage of the bar
  const wordOptimalStart = (optimalWordMin / wordBarMax) * 100
  const wordOptimalEnd = (optimalWordMax / wordBarMax) * 100
  const charOptimalStart = (optimalCharMin / charBarMax) * 100
  const charOptimalEnd = (optimalCharMax / charBarMax) * 100

  return (
    <div className="card-gradient border border-metal/20 rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-cloudy">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
        </svg>
        <h3 className="text-white font-semibold">Length Analysis</h3>
      </div>

      {/* Word count */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-cloudy text-sm">Word Count</span>
          <div className="flex items-center gap-2">
            <span className="text-white font-semibold">{wordCount}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${wordConfig.bg} ${wordConfig.color} ${wordConfig.border} border`}>
              {wordConfig.label}
            </span>
          </div>
        </div>
        <div className="relative h-3 bg-metal/20 rounded-full overflow-hidden">
          {/* Optimal zone highlight */}
          <div
            className="absolute h-full bg-turtle/15 border-x border-turtle/30"
            style={{ left: `${wordOptimalStart}%`, width: `${wordOptimalEnd - wordOptimalStart}%` }}
          />
          {/* Current position indicator */}
          <div
            className={`absolute top-0 h-full w-1.5 rounded-full ${wordStatus === 'optimal' ? 'bg-turtle' : wordStatus === 'short' ? 'bg-tangerine' : 'bg-coral'} transition-all duration-500`}
            style={{ left: `${Math.max(0, wordPosition - 1)}%` }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-xs text-galactic">0</span>
          <span className="text-xs text-turtle">optimal: {optimalWordMin}-{optimalWordMax}</span>
          <span className="text-xs text-galactic">{wordBarMax}+</span>
        </div>
      </div>

      {/* Character count */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-cloudy text-sm">Character Count</span>
          <div className="flex items-center gap-2">
            <span className="text-white font-semibold">{charCount}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${charConfig.bg} ${charConfig.color} ${charConfig.border} border`}>
              {charConfig.label}
            </span>
          </div>
        </div>
        <div className="relative h-3 bg-metal/20 rounded-full overflow-hidden">
          {/* Optimal zone highlight */}
          <div
            className="absolute h-full bg-turtle/15 border-x border-turtle/30"
            style={{ left: `${charOptimalStart}%`, width: `${charOptimalEnd - charOptimalStart}%` }}
          />
          {/* Current position indicator */}
          <div
            className={`absolute top-0 h-full w-1.5 rounded-full ${charStatus === 'optimal' ? 'bg-turtle' : charStatus === 'short' ? 'bg-tangerine' : 'bg-coral'} transition-all duration-500`}
            style={{ left: `${Math.max(0, charPosition - 1)}%` }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-xs text-galactic">0</span>
          <span className="text-xs text-turtle">optimal: {optimalCharMin}-{optimalCharMax}</span>
          <span className="text-xs text-galactic">{charBarMax}+</span>
        </div>
      </div>
    </div>
  )
}

export default LengthCard
