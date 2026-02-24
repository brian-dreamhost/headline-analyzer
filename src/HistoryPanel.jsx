/**
 * History panel — shows last 5 analyzed headlines with scores
 * Clicking a history item re-analyzes that headline
 */
function HistoryPanel({ history, onSelect }) {
  if (!history || history.length === 0) return null

  const colorMap = {
    turtle: 'text-turtle',
    azure: 'text-azure',
    tangerine: 'text-tangerine',
    coral: 'text-coral',
  }

  return (
    <div className="card-gradient border border-metal/20 rounded-2xl p-6 sm:p-8 mt-8">
      <div className="flex items-center gap-2 mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-cloudy">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
        <h3 className="text-white font-semibold">Recent Headlines</h3>
        <span className="text-galactic text-sm">({history.length})</span>
      </div>

      <div className="space-y-2">
        {history.map((item, index) => (
          <button
            key={index}
            onClick={() => onSelect(item.headline)}
            className="w-full flex items-center justify-between gap-4 p-3 rounded-xl bg-abyss/50 border border-metal/10 hover:border-metal/30 transition-colors text-left group cursor-pointer"
          >
            <span className="text-cloudy text-sm truncate group-hover:text-white transition-colors">
              {item.headline}
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <span className={`font-bold text-sm ${colorMap[item.interpretation.color] || 'text-cloudy'}`}>
                {item.score}
              </span>
              <span className="text-xs text-galactic">
                / 100
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

export default HistoryPanel
