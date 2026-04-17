/**
 * MedScan AI — Smart Correction Agent
 * Performs contextual auto-correction on OCR text to fix digit-letter confusions.
 */

export class SmartCorrection {
  constructor() {
    this.ocrConfusions = {
      '0': 'O',
      '1': 'I',
      '5': 'S',
      '8': 'B',
      '6': 'G',
      '|': 'I',
      '!': 'I'
    };
  }

  /**
   * Main entry point for text correction
   * @param {string} text - OCR extracted text
   * @returns {string} Highly corrected text
   */
  process(text) {
    if (!text) return '';
    
    // 1. Tokenize into words
    const words = text.split(/\s+/);
    
    // 2. Process each word contextually
    const correctedWords = words.map(word => this.correctWord(word));
    
    return correctedWords.join(' ');
  }

  /**
   * Corrects a single word based on medical context
   * @param {string} word 
   */
  correctWord(word) {
    // If it's a known dosage (e.g., 500mg), leave numbers alone
    if (/\d+(mg|mcg|ml|g|%)/i.test(word)) return word;

    // If word is mostly letters but has a few numbers, switch them
    const digitCount = (word.match(/\d/g) || []).length;
    const letterCount = (word.match(/[a-zA-Z]/g) || []).length;

    if (digitCount > 0 && letterCount > digitCount) {
      // Case: AM0X1C1LL1N -> AMOXICILLIN
      let corrected = '';
      for (const char of word) {
        if (this.ocrConfusions[char]) {
          corrected += this.ocrConfusions[char];
        } else {
          corrected += char;
        }
      }
      return corrected;
    }

    // Common medical suffix fixes
    if (word.endsWith('1N')) return word.replace(/1N$/, 'IN');
    if (word.endsWith('0L')) return word.replace(/0L$/, 'OL');
    if (word.startsWith('C1')) return word.replace(/^C1/, 'CI');

    return word;
  }
}

export const smartCorrection = new SmartCorrection();
