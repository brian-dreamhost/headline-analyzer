/**
 * Word Balance breakdown card
 * Shows a horizontal stacked bar + category percentages
 */
function WordBalanceCard({ data }) {
  const { commonPct, uncommonPct, emotionalPct, powerPct, common, uncommon, emotional, power, total } = data

  const categories = [
    { label: 'Common', count: common, pct: commonPct, color: 'bg-galactic', textColor: 'text-galactic', target: '20-30%' },
    { label: 'Uncommon', count: uncommon, pct: uncommonPct, color: 'bg-azure', textColor: 'text-azure', target: '10-20%' },
    { label: 'Emotional', count: emotional, pct: emotionalPct, color: 'bg-prince', textColor: 'text-prince', target: '10-15%' },
    { label: 'Power', count: power, pct: powerPct, color: 'bg-turtle', textColor: 'text-turtle', target: '1+ words' },
  ]

  return (
    <div className="card-gradient border border-metal/20 rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-cloudy">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25a2.25 2.25 0 0 1-2.25-2.25v-2.25Z" />
        </svg>
        <h3 className="text-white font-semibold">Word Balance</h3>
      </div>

      {/* Stacked horizontal bar */}
      <div className="h-4 rounded-full overflow-hidden flex bg-metal/20 mb-4">
        {categories.map((cat) => (
          cat.pct > 0 && (
            <div
              key={cat.label}
              className={`${cat.color} transition-all duration-500`}
              style={{ width: `${cat.pct}%` }}
              title={`${cat.label}: ${cat.pct}%`}
            />
          )
        ))}
      </div>

      {/* Category breakdown */}
      <div className="space-y-2">
        {categories.map((cat) => (
          <div key={cat.label} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div className={`w-2.5 h-2.5 rounded-full ${cat.color}`} />
              <span className="text-cloudy">{cat.label}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className={cat.textColor + ' font-medium'}>{cat.pct}%</span>
              <span className="text-galactic text-xs">({cat.count}/{total})</span>
              <span className="text-galactic text-xs hidden sm:inline">target: {cat.target}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default WordBalanceCard
