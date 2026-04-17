/**
 * MedScan AI — Vision & OCR Agent
 * Uses Tesseract.js v5 for client-side OCR on medicine images.
 * Handles image preprocessing, OCR execution, and text cleanup.
 */

import { smartCorrection } from './smart-correction.js';

/**
 * OCR Agent class — manages Tesseract.js worker lifecycle and OCR operations.
 */
class OCRAgent {
  constructor() {
    this.worker = null;
    this.isReady = false;
  }

  /**
   * Initialize the Tesseract.js worker.
   * @param {function} onProgress - Progress callback (0–1)
   */
  async initialize(onProgress = null) {
    if (this.isReady && this.worker) return;

    try {
      if (onProgress) onProgress(0.1, 'Initializing OCR engine...');

      this.worker = await Tesseract.createWorker('eng', 1, {
        logger: (m) => {
          if (onProgress && m.progress) {
            const stage = m.status || 'Processing';
            onProgress(0.1 + m.progress * 0.8, stage);
          }
        }
      });

      this.isReady = true;
      if (onProgress) onProgress(1, 'OCR engine ready');
    } catch (error) {
      console.error('OCR Agent initialization failed:', error);
      throw new Error('Failed to initialize OCR engine. Please refresh and try again.');
    }
  }

  /**
   * Preprocess an image for better OCR results.
   * Resizes large images and adjusts contrast using canvas.
   * @param {string|File|Blob} imageSource - Image source
   * @returns {Promise<string>} Processed image as data URL
   */
  async preprocessImage(imageSource) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';

      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        // Resize if too large (max 2000px on longest side)
        const MAX_DIM = 2000;
        let { width, height } = img;

        if (width > MAX_DIM || height > MAX_DIM) {
          const scale = MAX_DIM / Math.max(width, height);
          width = Math.round(width * scale);
          height = Math.round(height * scale);
        }

        canvas.width = width;
        canvas.height = height;

        // Draw image
        ctx.drawImage(img, 0, 0, width, height);

        // Apply contrast enhancement
        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;
        const factor = 1.3; // Contrast factor

        for (let i = 0; i < data.length; i += 4) {
          // Convert to grayscale for better OCR
          const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];

          // Apply contrast
          const adjusted = Math.min(255, Math.max(0, factor * (gray - 128) + 128));

          data[i] = adjusted;
          data[i + 1] = adjusted;
          data[i + 2] = adjusted;
        }

        ctx.putImageData(imageData, 0, 0);
        resolve(canvas.toDataURL('image/png'));
      };

      img.onerror = () => reject(new Error('Failed to load image for preprocessing'));

      if (imageSource instanceof File || imageSource instanceof Blob) {
        const reader = new FileReader();
        reader.onload = (e) => { img.src = e.target.result; };
        reader.readAsDataURL(imageSource);
      } else {
        img.src = imageSource;
      }
    });
  }

  /**
   * Run OCR on an image and return extracted text.
   * @param {string|File|Blob} imageSource - Image to process
   * @param {function} onProgress - Progress callback
   * @returns {Promise<{text: string, confidence: number, words: Array}>}
   */
  async recognize(imageSource, onProgress = null) {
    if (!this.isReady) {
      await this.initialize(onProgress);
    }

    try {
      // Preprocess image
      if (onProgress) onProgress(0.05, 'Preprocessing image...');
      const processedImage = await this.preprocessImage(imageSource);

      // Run OCR
      if (onProgress) onProgress(0.15, 'Running OCR analysis...');
      const result = await this.worker.recognize(processedImage);

      const { text, confidence, words } = result.data;

      // Clean and post-process text
      const cleanedText = this.postProcessText(text);

      if (onProgress) onProgress(1, 'OCR complete');

      return {
        rawText: text,
        text: cleanedText,
        confidence: confidence / 100, // Normalize to 0–1
        words: words || []
      };
    } catch (error) {
      console.error('OCR recognition failed:', error);
      throw new Error('OCR processing failed. Please try a clearer image.');
    }
  }

  /**
   * Post-process OCR text to fix common errors and clean up.
   * @param {string} text
   * @returns {string} Cleaned text
   */
  postProcessText(text) {
    if (!text) return '';

    let cleaned = text;

    // Fix common OCR substitution errors in medicine context
    const corrections = [
      // Number/letter confusions
      [/\b0mg\b/gi, 'Omg'],      // 0 → O at start
      [/\bTa6let/gi, 'Tablet'],
      [/\bCaps[u1]le/gi, 'Capsule'],
      [/\bTab1et/gi, 'Tablet'],
      [/\bmg\./g, 'mg'],
      [/\b(\d+)\s*rng\b/gi, '$1 mg'],  // rng → mg
      [/\b(\d+)\s*rnq\b/gi, '$1 mg'],
      [/\b(\d+)\s*m9\b/gi, '$1 mg'],
      [/\bI\.P\.\b/g, 'I.P.'],    // Indian Pharmacopoeia
      [/\bU\.S\.P\.\b/g, 'U.S.P.'],
      [/\bB\.P\.\b/g, 'B.P.'],
    ];

    for (const [pattern, replacement] of corrections) {
      cleaned = cleaned.replace(pattern, replacement);
    }

    // Apply Smart Contextual Correction
    cleaned = smartCorrection.process(cleaned);

    // Remove excessive whitespace and blank lines
    cleaned = cleaned
      .replace(/[ \t]+/g, ' ')       // Collapse spaces
      .replace(/\n{3,}/g, '\n\n')    // Max 2 newlines
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0)
      .join('\n');

    return cleaned;
  }

  /**
   * Terminate the worker and free resources.
   */
  async terminate() {
    if (this.worker) {
      await this.worker.terminate();
      this.worker = null;
      this.isReady = false;
    }
  }
}

// Singleton instance
const ocrAgent = new OCRAgent();

export { ocrAgent, OCRAgent };
