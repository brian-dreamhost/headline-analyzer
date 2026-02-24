/**
 * Sentiment Analysis card
 * Shows positive/negative/neutral sentiment with found words
 */
function SentimentCard({ data }) {
  const { sentiment, positiveCount, negativeCount, positiveFound, negativeFound } = data

  const sentimentConfig = {
    positive: {
      label: 'Positive',
      color: 'text-turtle',
      bg: 'bg-turtle/10',
      border: 'border-turtle/30',
      description: 'Your headline has a positive tone, which is great for aspirational and success-focused content.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" />
        </svg>
      ),
    },
    negative: {
      label: 'Negative',
      color: 'text-coral',
      bg: 'bg-coral/10',
      border: 'border-coral/30',
      description: 'Your headline uses negative framing, which creates a curiosity gap and works well for cautionary or "mistakes to avoid" content.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 16.318A4.486 4.486 0 0 0 12.016 15a4.486 4.486 0 0 0-3.198 1.318M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" />
        </svg>
      ),
    },
    mixed: {
      label: 'Mixed',
      color: 'text-tangerine',
      bg: 'bg-tangerine/10',
      border: 'border-tangerine/30',
      description: 'Your headline contains both positive and negative words. This contrast can create strong emotional impact.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
        </svg>
      ),
    },
    neutral: {
      label: 'Neutral',
      color: 'text-galactic',
      bg: 'bg-galactic/10',
      border: 'border-galactic/30',
      description: 'Your headline is emotionally neutral. Adding positive or negative words can increase click-through rates by up to 20%.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
      ),
    },
  }

  const config = sentimentConfig[sentiment]

  return (
    <div className="card-gradient border border-metal/20 rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-cloudy">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
        </svg>
        <h3 className="text-white font-semibold">Sentiment</h3>
      </div>

      <div className={`flex items-start gap-4 p-4 rounded-xl border ${config.bg} ${config.border}`}>
        <div className={config.color + ' shrink-0'}>
          {config.icon}
        </div>
        <div>
          <p className={`font-bold text-lg ${config.color}`}>{config.label}</p>
          <p className="text-cloudy text-sm mt-1">{config.description}</p>
        </div>
      </div>

      {/* Found words */}
      {(positiveFound.length > 0 || negativeFound.length > 0) && (
        <div className="mt-4 space-y-2">
          {positiveFound.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-galactic">Positive:</span>
              {positiveFound.map((word, i) => (
                <span key={i} className="text-xs px-2 py-0.5 rounded-full bg-turtle/10 text-turtle border border-turtle/30">
                  {word}
                </span>
              ))}
            </div>
          )}
          {negativeFound.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-galactic">Negative:</span>
              {negativeFound.map((word, i) => (
                <span key={i} className="text-xs px-2 py-0.5 rounded-full bg-coral/10 text-coral border border-coral/30">
                  {word}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default SentimentCard
