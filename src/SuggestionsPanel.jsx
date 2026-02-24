/**
 * Suggestions panel — shows 2-4 actionable tips
 * Each suggestion has a type (success/warning/error/info) and specific advice
 */
function SuggestionsPanel({ suggestions }) {
  if (!suggestions || suggestions.length === 0) return null

  const typeConfig = {
    success: {
      color: 'text-turtle',
      bg: 'bg-turtle/10',
      border: 'border-turtle/30',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
      ),
    },
    warning: {
      color: 'text-tangerine',
      bg: 'bg-tangerine/10',
      border: 'border-tangerine/30',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
        </svg>
      ),
    },
    error: {
      color: 'text-coral',
      bg: 'bg-coral/10',
      border: 'border-coral/30',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
      ),
    },
    info: {
      color: 'text-azure',
      bg: 'bg-azure/10',
      border: 'border-azure/30',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
        </svg>
      ),
    },
  }

  return (
    <div className="card-gradient border border-metal/20 rounded-2xl p-6 sm:p-8 mb-8">
      <div className="flex items-center gap-2 mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-cloudy">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
        </svg>
        <h3 className="text-white font-semibold text-lg">Improvement Tips</h3>
      </div>

      <div className="space-y-4">
        {suggestions.map((suggestion, index) => {
          const config = typeConfig[suggestion.type] || typeConfig.info
          return (
            <div
              key={index}
              className={`flex items-start gap-3 p-4 rounded-xl border ${config.bg} ${config.border}`}
            >
              <div className={`${config.color} shrink-0 mt-0.5`}>
                {config.icon}
              </div>
              <div>
                <p className={`font-semibold text-sm ${config.color}`}>{suggestion.title}</p>
                <p className="text-cloudy text-sm mt-1">{suggestion.text}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default SuggestionsPanel
