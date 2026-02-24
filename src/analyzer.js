// ============================================================
// Headline Analyzer — Client-Side Analysis Engine
// ============================================================

// --- Word Lists ---

export const COMMON_WORDS = new Set([
  'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'i',
  'it', 'for', 'not', 'on', 'with', 'he', 'as', 'you', 'do', 'at',
  'this', 'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her', 'she',
  'or', 'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what',
  'so', 'up', 'out', 'if', 'about', 'who', 'get', 'which', 'go', 'me',
  'when', 'make', 'can', 'like', 'time', 'no', 'just', 'him', 'know', 'take',
  'people', 'into', 'year', 'your', 'some', 'them', 'than', 'then', 'now', 'look',
  'only', 'come', 'its', 'over', 'think', 'also', 'back', 'after', 'use', 'two',
  'how', 'our', 'way', 'even', 'because', 'any', 'these', 'give', 'most', 'us',
  'is', 'are', 'was', 'were', 'been', 'has', 'had', 'did', 'does', 'am',
])

export const EMOTIONAL_WORDS = new Set([
  'amazing', 'heartbreaking', 'brilliant', 'devastating', 'incredible',
  'terrifying', 'breathtaking', 'shocking', 'inspiring', 'hilarious',
  'beautiful', 'painful', 'wonderful', 'horrible', 'magnificent',
  'tragic', 'exciting', 'scary', 'thrilling', 'disturbing',
  'joyful', 'awful', 'stunning', 'dreadful', 'fantastic',
  'miserable', 'glorious', 'fearful', 'delightful', 'disgusting',
  'magical', 'heartwarming', 'outrageous', 'triumphant', 'crushing',
  'astonishing', 'mind-blowing', 'unforgettable', 'gut-wrenching', 'awe-inspiring',
  'life-changing', 'jaw-dropping', 'soul-crushing', 'eye-opening', 'extraordinary',
  'remarkable', 'sensational', 'phenomenal', 'unbelievable', 'legendary',
  'epic', 'powerful', 'fierce', 'passionate', 'courageous',
])

export const POWER_WORDS = new Set([
  'free', 'proven', 'secret', 'instant', 'guaranteed', 'exclusive',
  'ultimate', 'essential', 'breakthrough', 'revolutionary', 'limited',
  'urgent', 'now', 'new', 'discover', 'unleash', 'transform',
  'dominate', 'skyrocket', 'explode', 'massive', 'insider',
  'hack', 'boost', 'supercharge', 'effortless', 'simple',
  'easy', 'quick', 'fast', 'tested', 'science-backed',
  'research-backed', 'data-driven', 'expert', 'master', 'complete',
  'definitive', 'comprehensive', 'step-by-step', 'foolproof', 'fail-proof',
  'double', 'triple', 'save', 'profit', 'results',
  'absolutely', 'immediately', 'exactly', 'remarkable', 'surprising',
])

export const POSITIVE_WORDS = new Set([
  'best', 'amazing', 'love', 'great', 'perfect', 'easy', 'powerful',
  'beautiful', 'brilliant', 'excellent', 'fantastic', 'wonderful',
  'awesome', 'outstanding', 'incredible', 'remarkable', 'superb',
  'magnificent', 'extraordinary', 'exceptional', 'marvelous', 'terrific',
  'fabulous', 'glorious', 'delightful', 'splendid', 'impressive',
  'success', 'win', 'winning', 'happy', 'joy', 'gain', 'grow',
  'improve', 'better', 'boost', 'thrive', 'achieve', 'accomplish',
])

export const NEGATIVE_WORDS = new Set([
  'worst', 'never', 'stop', 'avoid', 'mistake', 'fail', 'bad',
  'terrible', 'horrible', 'awful', 'dreadful', 'poor', 'wrong',
  'danger', 'dangerous', 'warning', 'risk', 'threat', 'crisis',
  'disaster', 'catastrophe', 'toxic', 'deadly', 'fatal', 'kill',
  'destroy', 'ruin', 'damage', 'harm', 'loss', 'lose', 'losing',
  'fear', 'scary', 'terrifying', 'nightmare', 'painful', 'ugly',
])

// --- Analysis Functions ---

/**
 * Tokenize headline into lowercase words
 */
function tokenize(headline) {
  return headline
    .toLowerCase()
    .replace(/[^a-z0-9\s'-]/g, '')
    .split(/\s+/)
    .filter(w => w.length > 0)
}

/**
 * Classify each word and return balance data
 */
export function analyzeWordBalance(headline) {
  const words = tokenize(headline)
  if (words.length === 0) return { common: 0, uncommon: 0, emotional: 0, power: 0, total: 0, commonPct: 0, uncommonPct: 0, emotionalPct: 0, powerPct: 0, details: [] }

  const details = words.map(word => {
    if (POWER_WORDS.has(word)) return { word, type: 'power' }
    if (EMOTIONAL_WORDS.has(word)) return { word, type: 'emotional' }
    if (COMMON_WORDS.has(word)) return { word, type: 'common' }
    return { word, type: 'uncommon' }
  })

  const common = details.filter(d => d.type === 'common').length
  const uncommon = details.filter(d => d.type === 'uncommon').length
  const emotional = details.filter(d => d.type === 'emotional').length
  const power = details.filter(d => d.type === 'power').length
  const total = words.length

  return {
    common,
    uncommon,
    emotional,
    power,
    total,
    commonPct: Math.round((common / total) * 100),
    uncommonPct: Math.round((uncommon / total) * 100),
    emotionalPct: Math.round((emotional / total) * 100),
    powerPct: Math.round((power / total) * 100),
    details,
  }
}

/**
 * Analyze headline length
 */
export function analyzeLength(headline) {
  const words = tokenize(headline)
  const wordCount = words.length
  const charCount = headline.trim().length

  // Optimal ranges
  const optimalWordMin = 6
  const optimalWordMax = 12
  const optimalCharMin = 50
  const optimalCharMax = 60

  let wordStatus = 'optimal'
  if (wordCount < optimalWordMin) wordStatus = 'short'
  else if (wordCount > optimalWordMax) wordStatus = 'long'

  let charStatus = 'optimal'
  if (charCount < optimalCharMin) charStatus = 'short'
  else if (charCount > optimalCharMax) charStatus = 'long'

  return {
    wordCount,
    charCount,
    wordStatus,
    charStatus,
    optimalWordMin,
    optimalWordMax,
    optimalCharMin,
    optimalCharMax,
  }
}

/**
 * Detect headline type
 */
export function detectHeadlineType(headline) {
  const lower = headline.toLowerCase().trim()
  const words = tokenize(headline)

  // List/Number detection
  if (/\d+/.test(headline)) {
    return {
      type: 'list',
      label: 'List / Number',
      description: 'List headlines with numbers get 36% more engagement on average. Numbers set clear expectations and promise specific value.',
      icon: 'list',
    }
  }

  // How-to detection
  if (lower.startsWith('how to') || lower.startsWith('how ')) {
    return {
      type: 'how-to',
      label: 'How-To',
      description: 'How-to headlines tap into search intent directly. People actively search for "how to" content, making this format great for SEO.',
      icon: 'academic',
    }
  }

  // Question detection
  if (headline.trim().endsWith('?')) {
    return {
      type: 'question',
      label: 'Question',
      description: 'Question headlines create curiosity and engagement. They work especially well for social media and email subject lines.',
      icon: 'question',
    }
  }

  // Command detection — starts with a verb
  const commandVerbs = ['stop', 'start', 'get', 'try', 'make', 'build', 'create', 'learn', 'find', 'use', 'avoid', 'discover', 'master', 'unlock', 'boost', 'transform', 'join', 'read', 'watch', 'download', 'grab', 'check', 'explore', 'take', 'don\'t', 'do', 'forget', 'remember', 'imagine', 'consider', 'think']
  if (words.length > 0 && commandVerbs.includes(words[0])) {
    return {
      type: 'command',
      label: 'Command',
      description: 'Command headlines are direct and action-oriented. They tell readers exactly what to do, which drives clicks from motivated audiences.',
      icon: 'command',
    }
  }

  return {
    type: 'normal',
    label: 'Statement',
    description: 'Standard statement headlines work but may benefit from a stronger format. Consider restructuring as a list, how-to, or question for more engagement.',
    icon: 'document',
  }
}

/**
 * Simple sentiment analysis
 */
export function analyzeSentiment(headline) {
  const words = tokenize(headline)
  let positiveCount = 0
  let negativeCount = 0
  const positiveFound = []
  const negativeFound = []

  words.forEach(word => {
    if (POSITIVE_WORDS.has(word)) {
      positiveCount++
      positiveFound.push(word)
    }
    if (NEGATIVE_WORDS.has(word)) {
      negativeCount++
      negativeFound.push(word)
    }
  })

  let sentiment = 'neutral'
  if (positiveCount > negativeCount) sentiment = 'positive'
  else if (negativeCount > positiveCount) sentiment = 'negative'
  else if (positiveCount > 0 && negativeCount > 0) sentiment = 'mixed'

  return {
    sentiment,
    positiveCount,
    negativeCount,
    positiveFound,
    negativeFound,
  }
}

/**
 * Calculate the overall score (0-100)
 */
export function calculateScore(wordBalance, length, headlineType, sentiment) {
  let score = 0

  // Word Balance: 30 points
  // Target: common 20-30%, uncommon 10-20%, emotional 10-15%, power >= 1 word
  let balanceScore = 0
  const { commonPct, uncommonPct, emotionalPct, power, total } = wordBalance

  if (total === 0) return { score: 0, breakdown: { balance: 0, length: 0, powerEmotional: 0, typeBonus: 0, sentiment: 0 } }

  // Common words: best at 20-30%
  if (commonPct >= 20 && commonPct <= 30) balanceScore += 10
  else if (commonPct >= 10 && commonPct <= 40) balanceScore += 6
  else balanceScore += 2

  // Uncommon words: best at 10-20%
  if (uncommonPct >= 10 && uncommonPct <= 20) balanceScore += 10
  else if (uncommonPct >= 5 && uncommonPct <= 40) balanceScore += 6
  else if (uncommonPct > 40) balanceScore += 4
  else balanceScore += 2

  // Emotional + Power mix: best when both present
  if (emotionalPct >= 10 && emotionalPct <= 15) balanceScore += 10
  else if (emotionalPct >= 5 && emotionalPct <= 25) balanceScore += 6
  else if (emotionalPct > 0) balanceScore += 3

  score += balanceScore

  // Length: 25 points
  let lengthScore = 0
  const { wordCount, charCount } = length

  // Word count scoring
  if (wordCount >= 6 && wordCount <= 12) lengthScore += 15
  else if (wordCount >= 4 && wordCount <= 14) lengthScore += 10
  else if (wordCount >= 3 && wordCount <= 16) lengthScore += 5
  else lengthScore += 2

  // Character count scoring
  if (charCount >= 50 && charCount <= 60) lengthScore += 10
  else if (charCount >= 40 && charCount <= 70) lengthScore += 7
  else if (charCount >= 30 && charCount <= 80) lengthScore += 4
  else lengthScore += 1

  score += lengthScore

  // Power/Emotional words: 20 points
  let peScore = 0
  if (power >= 1) peScore += 10
  else if (power === 0) peScore += 0

  if (wordBalance.emotional >= 1) peScore += 10
  else if (wordBalance.emotional === 0) peScore += 0

  score += peScore

  // Type Bonus: 15 points
  let typeScore = 0
  switch (headlineType.type) {
    case 'list': typeScore = 15; break
    case 'how-to': typeScore = 12; break
    case 'question': typeScore = 10; break
    case 'command': typeScore = 8; break
    default: typeScore = 5; break
  }
  score += typeScore

  // Sentiment: 10 points
  let sentimentScore = 0
  if (sentiment.sentiment === 'positive' || sentiment.sentiment === 'negative') sentimentScore = 10
  else if (sentiment.sentiment === 'mixed') sentimentScore = 7
  else sentimentScore = 3

  score += sentimentScore

  return {
    score: Math.min(100, Math.max(0, score)),
    breakdown: {
      balance: balanceScore,
      length: lengthScore,
      powerEmotional: peScore,
      typeBonus: typeScore,
      sentiment: sentimentScore,
    },
  }
}

/**
 * Get score interpretation
 */
export function getScoreInterpretation(score) {
  if (score >= 80) return { label: 'Excellent', description: 'This headline will grab attention and drive clicks.', color: 'turtle', benchmark: 'Headlines scoring 80+ are in the top 10% for engagement potential.' }
  if (score >= 60) return { label: 'Good', description: 'A few tweaks could make this headline great.', color: 'azure', benchmark: 'Headlines scoring 60-79 perform above average. Small changes can push it higher.' }
  if (score >= 40) return { label: 'Average', description: 'This headline needs improvement to stand out.', color: 'tangerine', benchmark: 'Most headlines fall in this range. The suggestions below will help you break through.' }
  return { label: 'Weak', description: 'Significant improvements needed to compete for attention.', color: 'coral', benchmark: 'Headlines below 40 typically get overlooked. Focus on the top suggestions first.' }
}

/**
 * Generate actionable suggestions
 */
export function generateSuggestions(wordBalance, length, headlineType, sentiment) {
  const suggestions = []

  // Power words
  if (wordBalance.power === 0) {
    suggestions.push({
      type: 'warning',
      title: 'Add a power word',
      text: 'Your headline has no power words. Try adding one like "proven," "free," "instant," "secret," or "guaranteed" to create urgency and authority.',
    })
  } else {
    suggestions.push({
      type: 'success',
      title: 'Power word detected',
      text: `Great job including ${wordBalance.power > 1 ? 'power words' : 'a power word'}! Power words trigger emotional responses and drive 2x more clicks.`,
    })
  }

  // Emotional words
  if (wordBalance.emotional === 0) {
    suggestions.push({
      type: 'warning',
      title: 'Add emotional appeal',
      text: 'Consider adding an emotional word like "amazing," "stunning," "brilliant," or "devastating" to create a stronger connection with readers.',
    })
  } else {
    suggestions.push({
      type: 'success',
      title: 'Emotional appeal present',
      text: 'Your headline uses emotional language, which increases shareability and click-through rates by up to 7x on social media.',
    })
  }

  // Length — word count
  if (length.wordCount < 5) {
    suggestions.push({
      type: 'error',
      title: 'Headline is too short',
      text: `At ${length.wordCount} word${length.wordCount === 1 ? '' : 's'}, your headline lacks enough context. Aim for 6-12 words to give readers a clear idea of what they'll get.`,
    })
  } else if (length.wordCount > 15) {
    suggestions.push({
      type: 'error',
      title: 'Headline is too long',
      text: `At ${length.wordCount} words, your headline may lose readers before they finish. Trim to 6-12 words for maximum impact and readability.`,
    })
  } else if (length.wordCount >= 6 && length.wordCount <= 12) {
    suggestions.push({
      type: 'success',
      title: 'Optimal word count',
      text: `${length.wordCount} words is in the sweet spot. Headlines with 6-12 words get the highest click-through rates across all platforms.`,
    })
  } else if (length.wordCount >= 13 && length.wordCount <= 15) {
    suggestions.push({
      type: 'info',
      title: 'Slightly long',
      text: `At ${length.wordCount} words, your headline is a bit long. Try trimming a few filler words — headlines with 6-12 words tend to perform best.`,
    })
  }

  // Headline type feedback
  if (headlineType.type === 'list') {
    suggestions.push({
      type: 'success',
      title: 'Strong format: List headline',
      text: 'List headlines with numbers get 36% more engagement than other types. The number sets clear expectations for readers.',
    })
  } else if (headlineType.type === 'how-to') {
    suggestions.push({
      type: 'success',
      title: 'Strong format: How-to',
      text: '"How to" is one of the most searched phrases on Google. This format signals clear, actionable value to readers.',
    })
  } else if (headlineType.type === 'normal') {
    suggestions.push({
      type: 'info',
      title: 'Consider a stronger format',
      text: 'Statement headlines are fine, but you might get more engagement by restructuring as a list ("7 Ways to..."), how-to, or question format.',
    })
  }

  // Sentiment
  if (sentiment.sentiment === 'neutral') {
    suggestions.push({
      type: 'info',
      title: 'Add emotional direction',
      text: 'Your headline is emotionally neutral. Headlines with clear positive or negative sentiment drive 20% more clicks because they trigger curiosity.',
    })
  } else if (sentiment.sentiment === 'negative') {
    suggestions.push({
      type: 'success',
      title: 'Negative angle can work well',
      text: 'Negative headlines create a curiosity gap — readers want to learn what to avoid. This works especially well for "mistakes to avoid" and cautionary content.',
    })
  }

  // Character count for specific channels
  if (length.charCount > 60) {
    suggestions.push({
      type: 'info',
      title: 'May truncate in search results',
      text: `At ${length.charCount} characters, Google may cut off your headline in search results (limit ~60 characters). Consider a shorter version for SEO.`,
    })
  }

  // Common word ratio
  if (wordBalance.commonPct > 50) {
    suggestions.push({
      type: 'warning',
      title: 'Too many common words',
      text: `${wordBalance.commonPct}% of your words are common filler words. Replace some with more specific, descriptive, or emotional words to stand out.`,
    })
  }

  // Return top 4 most relevant
  return suggestions.slice(0, 4)
}

/**
 * Run full analysis on a headline
 */
export function analyzeHeadline(headline) {
  const trimmed = headline.trim()
  if (!trimmed) return null

  const wordBalance = analyzeWordBalance(trimmed)
  const length = analyzeLength(trimmed)
  const headlineType = detectHeadlineType(trimmed)
  const sentiment = analyzeSentiment(trimmed)
  const { score, breakdown } = calculateScore(wordBalance, length, headlineType, sentiment)
  const interpretation = getScoreInterpretation(score)
  const suggestions = generateSuggestions(wordBalance, length, headlineType, sentiment)

  return {
    headline: trimmed,
    score,
    breakdown,
    interpretation,
    wordBalance,
    length,
    headlineType,
    sentiment,
    suggestions,
  }
}
