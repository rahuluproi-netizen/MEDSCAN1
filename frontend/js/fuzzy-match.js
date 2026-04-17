/**
 * MedScan AI — Fuzzy String Matching Utilities
 * Provides Levenshtein distance, token matching, and confidence scoring
 * for medicine name identification.
 */

/**
 * Compute Levenshtein edit distance between two strings.
 * @param {string} a
 * @param {string} b
 * @returns {number} Edit distance
 */
function levenshteinDistance(a, b) {
  const m = a.length;
  const n = b.length;

  if (m === 0) return n;
  if (n === 0) return m;

  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,       // deletion
        dp[i][j - 1] + 1,       // insertion
        dp[i - 1][j - 1] + cost // substitution
      );
    }
  }

  return dp[m][n];
}

/**
 * Normalized similarity score (0–1) based on Levenshtein distance.
 * @param {string} a
 * @param {string} b
 * @returns {number} Similarity (1 = identical, 0 = completely different)
 */
function normalizedSimilarity(a, b) {
  if (a === b) return 1;
  const maxLen = Math.max(a.length, b.length);
  if (maxLen === 0) return 1;
  return 1 - levenshteinDistance(a, b) / maxLen;
}

/**
 * Check if string contains another as a substring (case-insensitive).
 * Returns a bonus score based on how much of the target is covered.
 * @param {string} haystack
 * @param {string} needle
 * @returns {number} Bonus score (0–0.3)
 */
function substringBonus(haystack, needle) {
  if (haystack.includes(needle)) {
    const coverage = needle.length / haystack.length;
    return Math.min(0.3, coverage * 0.35);
  }
  return 0;
}

/**
 * Tokenize a string into words, normalizing whitespace and special characters.
 * @param {string} str
 * @returns {string[]}
 */
function tokenize(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length > 1);
}

/**
 * Token-level matching: check how many tokens from the query
 * match tokens in the target name/aliases.
 * @param {string[]} queryTokens
 * @param {string[]} targetTokens
 * @returns {number} Token match ratio (0–1)
 */
function tokenMatchRatio(queryTokens, targetTokens) {
  if (queryTokens.length === 0 || targetTokens.length === 0) return 0;

  let matches = 0;
  for (const qt of queryTokens) {
    for (const tt of targetTokens) {
      if (qt === tt || normalizedSimilarity(qt, tt) > 0.8) {
        matches++;
        break;
      }
    }
  }

  return matches / queryTokens.length;
}

/**
 * Extract potential dosage info from text.
 * @param {string} text
 * @returns {string|null} Dosage string if found
 */
function extractDosage(text) {
  const dosagePattern = /(\d+\.?\d*)\s*(mg|mcg|ml|g|iu|units?)\b/gi;
  const matches = text.match(dosagePattern);
  return matches ? matches[0] : null;
}

/**
 * Extract potential medicine name candidates from OCR text.
 * Finds capitalized words, brand-like patterns, and known patterns.
 * @param {string} text
 * @returns {string[]} Array of candidate name strings
 */
function extractCandidateNames(text) {
  const candidates = new Set();
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);

  for (const line of lines) {
    // Look for capitalized words (likely brand names)
    const capitalWords = line.match(/\b[A-Z][a-zA-Z]{2,}\b/g);
    if (capitalWords) {
      capitalWords.forEach(w => candidates.add(w.toLowerCase()));
    }

    // Look for words near dosage patterns
    const dosageContext = line.match(/(\b[a-zA-Z]{3,}\b)\s*\d+\.?\d*\s*(mg|mcg|ml|g)\b/gi);
    if (dosageContext) {
      dosageContext.forEach(match => {
        const name = match.match(/^([a-zA-Z]+)/);
        if (name) candidates.add(name[1].toLowerCase());
      });
    }

    // Add full line as a candidate (cleaned)
    const cleanLine = line.replace(/\d+\.?\d*\s*(mg|mcg|ml|g|iu|units?)\b/gi, '')
      .replace(/[^a-zA-Z\s]/g, '')
      .trim();
    if (cleanLine.length >= 3 && cleanLine.length <= 40) {
      candidates.add(cleanLine.toLowerCase());
    }
  }

  // Also add common OCR corrections
  const corrected = new Set();
  const ocrCorrections = {
    '0': 'o', '1': 'i', '5': 's', '8': 'b',
    'rn': 'm', 'cl': 'd', 'vv': 'w'
  };

  for (const candidate of candidates) {
    let fixed = candidate;
    for (const [wrong, right] of Object.entries(ocrCorrections)) {
      fixed = fixed.replace(new RegExp(wrong, 'g'), right);
    }
    if (fixed !== candidate) {
      corrected.add(fixed);
    }
  }

  corrected.forEach(c => candidates.add(c));

  return Array.from(candidates);
}

/**
 * Match a query string against the medicine database.
 * Returns ranked candidates with confidence scores.
 * 
 * @param {string} query - The search query (medicine name or OCR text)
 * @param {Array} medicineDB - The medicine database array
 * @param {number} maxResults - Maximum number of results to return
 * @returns {Array<{medicine: Object, confidence: number, matchedOn: string}>}
 */
function findMedicineMatches(query, medicineDB, maxResults = 5) {
  const queryLower = query.toLowerCase().trim();
  const queryTokens = tokenize(query);
  const results = [];

  for (const medicine of medicineDB) {
    let bestScore = 0;
    let matchedOn = medicine.name;

    // Check main name
    const nameLower = medicine.name.toLowerCase();
    const nameScore = computeMatchScore(queryLower, queryTokens, nameLower, tokenize(medicine.name));
    if (nameScore > bestScore) {
      bestScore = nameScore;
      matchedOn = medicine.name;
    }

    // Check aliases
    for (const alias of medicine.aliases) {
      const aliasLower = alias.toLowerCase();
      const aliasScore = computeMatchScore(queryLower, queryTokens, aliasLower, tokenize(alias));
      if (aliasScore > bestScore) {
        bestScore = aliasScore;
        matchedOn = alias;
      }
    }

    // Check composition
    const compLower = medicine.composition.toLowerCase();
    const compScore = computeMatchScore(queryLower, queryTokens, compLower, tokenize(medicine.composition)) * 0.9;
    if (compScore > bestScore) {
      bestScore = compScore;
      matchedOn = medicine.composition;
    }

    if (bestScore > 0.25) {
      results.push({
        medicine,
        confidence: Math.min(1, Math.round(bestScore * 100) / 100),
        matchedOn
      });
    }
  }

  // Sort by confidence descending
  results.sort((a, b) => b.confidence - a.confidence);

  return results.slice(0, maxResults);
}

/**
 * Compute a combined match score between query and target.
 * @param {string} queryLower
 * @param {string[]} queryTokens
 * @param {string} targetLower
 * @param {string[]} targetTokens
 * @returns {number} Combined score (0–1)
 */
function computeMatchScore(queryLower, queryTokens, targetLower, targetTokens) {
  // Exact match
  if (queryLower === targetLower) return 1.0;

  // Start-of-string match bonus
  let startBonus = 0;
  if (targetLower.startsWith(queryLower) || queryLower.startsWith(targetLower)) {
    startBonus = 0.15;
  }

  // Levenshtein similarity
  const levSim = normalizedSimilarity(queryLower, targetLower);

  // Substring containment
  const subBonus = Math.max(
    substringBonus(targetLower, queryLower),
    substringBonus(queryLower, targetLower)
  );

  // Token matching
  const tokenRatio = tokenMatchRatio(queryTokens, targetTokens);

  // Combined weighted score
  const score = (levSim * 0.45) + (subBonus * 1.0) + (tokenRatio * 0.35) + startBonus;

  return Math.min(1, score);
}

export {
  levenshteinDistance,
  normalizedSimilarity,
  substringBonus,
  tokenize,
  tokenMatchRatio,
  extractDosage,
  extractCandidateNames,
  findMedicineMatches,
  computeMatchScore
};
