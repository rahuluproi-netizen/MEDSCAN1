/**
 * MedScan AI — Medical Knowledge & Safety Agent
 * Matches extracted text against the medicine database,
 * applies safety rules, and generates structured output.
 */

import { MEDICINE_DB } from './medicine-db.js';
import { findMedicineMatches, extractCandidateNames, extractDosage } from './fuzzy-match.js';

/**
 * Medical Agent — handles medicine identification, safety checks, and output formatting.
 */
class MedicalAgent {
  constructor() {
    this.db = MEDICINE_DB;
  }

  /**
   * Analyze input text (from OCR or direct entry) and identify medicines.
   * 
   * @param {string} inputText - Text to analyze (medicine name, OCR output, etc.)
   * @param {object} options - Additional options
   * @param {number} options.ocrConfidence - OCR confidence if from image (0–1)
   * @param {function} options.onProgress - Progress callback
   * @returns {object} Structured medicine analysis result
   */
  async analyze(inputText, options = {}) {
    const { ocrConfidence = null, onProgress = null } = options;

    if (onProgress) onProgress(0.1, 'Analyzing input text...');

    // Strip common noise words
    const cleanedInput = this.cleanInput(inputText);

    if (!cleanedInput || cleanedInput.trim().length < 2) {
      return this.createErrorResult('No readable text detected. Please try a clearer image or enter the medicine name manually.');
    }

    if (onProgress) onProgress(0.3, 'Searching medicine database...');

    // Extract candidate names from the text
    const candidateNames = extractCandidateNames(cleanedInput);

    // Also use the full cleaned input as a candidate
    candidateNames.unshift(cleanedInput.toLowerCase());

    // Find matches for each candidate and aggregate
    let allMatches = [];
    const seen = new Set();

    for (const candidate of candidateNames) {
      if (candidate.length < 2) continue;

      const matches = findMedicineMatches(candidate, this.db, 3);
      for (const match of matches) {
        const key = match.medicine.name;
        if (!seen.has(key)) {
          seen.add(key);
          allMatches.push(match);
        } else {
          // Update if this match has higher confidence
          const existing = allMatches.find(m => m.medicine.name === key);
          if (existing && match.confidence > existing.confidence) {
            existing.confidence = match.confidence;
            existing.matchedOn = match.matchedOn;
          }
        }
      }
    }

    // Extract dosage from input
    const detectedDosage = extractDosage(inputText);

    if (onProgress) onProgress(0.6, 'Ranking candidates...');

    // Sort by confidence
    allMatches.sort((a, b) => b.confidence - a.confidence);

    // Take top 3
    allMatches = allMatches.slice(0, 3);

    // Apply OCR confidence penalty if applicable
    if (ocrConfidence !== null && ocrConfidence < 0.7) {
      allMatches = allMatches.map(m => ({
        ...m,
        confidence: Math.round(m.confidence * Math.max(0.5, ocrConfidence) * 100) / 100
      }));
    }

    if (onProgress) onProgress(0.8, 'Applying safety checks...');

    // Build result
    const result = this.buildResult(inputText, allMatches, detectedDosage);

    if (onProgress) onProgress(1, 'Analysis complete');

    return result;
  }

  /**
   * Clean input text for analysis.
   * @param {string} text
   * @returns {string}
   */
  cleanInput(text) {
    if (!text) return '';

    return text
      .replace(/[^\w\s.\-/()%,]/g, ' ')     // Remove special chars but keep useful ones
      .replace(/\b(tablet|capsule|syrup|injection|cream|ointment|gel|drops|suspension|each|per|contains)\b/gi, ' ')
      .replace(/\b(manufactured|marketed|by|for|pvt|ltd|limited|india|pharma|pharmaceutical|laboratories)\b/gi, ' ')
      .replace(/\b(batch|no|mfg|date|exp|expiry|lot|sr|store|below)\b/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /**
   * Build the structured result object following the output schema.
   * @param {string} detectedText
   * @param {Array} matches
   * @param {string|null} dosage
   * @returns {object}
   */
  buildResult(detectedText, matches, dosage) {
    if (matches.length === 0) {
      return this.createErrorResult('Unable to identify medicine reliably. Please verify the medicine name or try a clearer image.');
    }

    const topMatch = matches[0];
    const medicine = topMatch.medicine;
    const confidence = topMatch.confidence;

    // Build candidates array
    const medicineCandidates = matches.map(m => ({
      name: m.medicine.name,
      confidence: m.confidence
    }));

    // Determine if user confirmation is needed
    const needsConfirmation = confidence < 0.75 || matches.length > 1 && matches[1].confidence > 0.5;

    // Build warnings
    let warnings = [...medicine.warnings];

    // Add high-risk warnings
    if (medicine.isHighRisk) {
      warnings.unshift('⚠️ This is a high-risk medication. Use only under medical supervision.');
    }

    // Add low-confidence warning
    if (confidence < 0.75) {
      warnings.unshift('⚠️ Low confidence identification — this may be incorrect. Please verify the medicine name.');
    }

    // Always add safety disclaimer
    const result = {
      detected_text: detectedText,
      medicine_candidates: medicineCandidates,
      final_medicine: medicine.name,
      confidence: confidence,
      uses: medicine.uses,
      drug_class: medicine.drugClass,
      composition: medicine.composition,
      typical_dosage: medicine.typicalDosage,
      side_effects: medicine.sideEffects,
      warnings: warnings,
      needs_user_confirmation: needsConfirmation,
      disclaimer: 'Consult a doctor or pharmacist before use. This information is for educational purposes only and should not replace professional medical advice.',
      // Extra fields for UI
      _detected_dosage: dosage,
      _is_high_risk: medicine.isHighRisk,
      _matched_on: topMatch.matchedOn,
      _all_aliases: medicine.aliases
    };

    return result;
  }

  /**
   * Create an error/failure result.
   * @param {string} message
   * @returns {object}
   */
  createErrorResult(message) {
    return {
      detected_text: '',
      medicine_candidates: [],
      final_medicine: null,
      confidence: 0,
      uses: [],
      drug_class: null,
      composition: null,
      typical_dosage: null,
      side_effects: [],
      warnings: [message],
      needs_user_confirmation: true,
      disclaimer: 'Consult a doctor or pharmacist before use.',
      _error: true,
      _error_message: message
    };
  }

  /**
   * Quick search for autocomplete/suggestions.
   * @param {string} query
   * @param {number} limit
   * @returns {Array<{name: string, drugClass: string}>}
   */
  quickSearch(query, limit = 8) {
    if (!query || query.length < 2) return [];

    const queryLower = query.toLowerCase();
    const results = [];

    for (const med of this.db) {
      const nameLower = med.name.toLowerCase();
      const aliasMatch = med.aliases.some(a => a.toLowerCase().startsWith(queryLower));

      if (nameLower.startsWith(queryLower) || aliasMatch) {
        results.push({
          name: med.name,
          drugClass: med.drugClass,
          matchType: 'prefix'
        });
      } else if (nameLower.includes(queryLower)) {
        results.push({
          name: med.name,
          drugClass: med.drugClass,
          matchType: 'contains'
        });
      }

      if (results.length >= limit) break;
    }

    // Sort prefix matches first
    results.sort((a, b) => {
      if (a.matchType === 'prefix' && b.matchType !== 'prefix') return -1;
      if (a.matchType !== 'prefix' && b.matchType === 'prefix') return 1;
      return a.name.localeCompare(b.name);
    });

    return results.slice(0, limit);
  }
}

// Singleton instance
const medicalAgent = new MedicalAgent();

export { medicalAgent, MedicalAgent };
