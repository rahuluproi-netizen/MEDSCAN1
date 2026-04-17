/**
 * MedScan AI — Main Application Orchestrator
 * Manages UI state, interaction logic, and agent coordination.
 */

import { ocrAgent } from './ocr-agent.js';
import { medicalAgent } from './medical-agent.js';
import { authAgent } from './auth-agent.js';

class MedScanApp {
  constructor() {
    this.isProcessing = false;
    this.currentImageDataUrl = null;
    this.history = [];
    
    // Cache DOM elements
    this.els = this.cacheElements();
  }

  cacheElements() {
    return {
      // Top Level Wrappers
      loginView: document.getElementById('login-view'),
      mainAppContent: document.getElementById('main-app-content'),
      
      // Login Elements
      loginIdInput: document.getElementById('login-id'),
      loginPassInput: document.getElementById('login-pass'),
      loginSubmitBtn: document.getElementById('login-submit-btn'),
      loginErrorMsg: document.getElementById('login-error-msg'),
      
      // Views
      homeView: document.getElementById('home-view'),
      resultsSection: document.getElementById('results-section'),
      resultsSkeleton: document.getElementById('results-skeleton'),
      resultsContent: document.getElementById('results-content'),
      historyView: document.getElementById('history-view'),
      safetyView: document.getElementById('safety-view'),
      profileView: document.getElementById('profile-view'),
      
      // Nav
      navItems: document.querySelectorAll('.nav-item'),
      
      // Result displays
      medNameDisplay: document.getElementById('medicine-name-display'),
      confidenceDisplay: document.getElementById('confidence-val'),
      matchDetails: document.getElementById('match-details'),
      usesContainer: document.getElementById('uses-tags'),
      drugClassField: document.getElementById('drug-class-field'),
      dosageField: document.getElementById('dosage-field'),
      compositionField: document.getElementById('composition-field'),
      sideEffectsContainer: document.getElementById('side-effects-tags'),
      warningsContainer: document.getElementById('warnings-container'),
      safetyBanner: document.getElementById('safety-warning-banner'),

      // Profile Elements
      profileUserName: document.getElementById('profile-user-name'),
      profileUserRole: document.getElementById('profile-user-role'),
      logoutTriggerBtn: document.getElementById('logout-trigger-btn'),

      // Inputs
      fileInput: document.getElementById('file-input'),
      textInput: document.getElementById('medicine-text-input'),
      heroScanTrigger: document.getElementById('hero-scan-trigger'),
      confirmScanBtn: document.getElementById('confirm-scan-btn'),
      cancelPreviewBtn: document.getElementById('cancel-preview-btn'),
      backToHomeBtn: document.getElementById('back-to-home'),
      
      // Preview
      previewContainer: document.getElementById('image-preview-container'),
      previewImg: document.getElementById('preview-img'),
      
      // Status
      statusOverlay: document.getElementById('status-overlay'),
      statusText: document.getElementById('status-text-msg'),
      
      // Lists/Containers
      autocompleteList: document.getElementById('autocomplete-list'),
      historyList: document.getElementById('history-list-container'),
      scanCountStat: document.getElementById('stat-scans-count')
    };
  }

  async init() {
    this.setupListeners();
    this.loadHistory();
    this.updateStats();

    // Check Authentication
    if (authAgent.isAuthenticated()) {
      this.showMainApp();
    } else {
      this.showLogin();
    }

    console.log('MedScan AI Initialized (Auth-Enabled Mode)');
  }

  setupListeners() {
    // Auth Listeners
    this.els.loginSubmitBtn?.addEventListener('click', () => this.handleLogin());
    this.els.logoutTriggerBtn?.addEventListener('click', () => this.handleLogout());

    // Nav Navigation (Event Delegation)
    const bottomNav = document.querySelector('.bottom-nav');
    if (bottomNav) {
      bottomNav.addEventListener('click', (e) => {
        const navItem = e.target.closest('.nav-item');
        if (navItem) {
          e.preventDefault();
          const tab = navItem.getAttribute('data-tab');
          console.log(`[App] Switching to tab: ${tab}`);
          this.switchTab(tab);
        }
      });
    }

    // Image Input
    this.els.heroScanTrigger?.addEventListener('click', () => this.els.fileInput?.click());
    this.els.fileInput?.addEventListener('change', (e) => this.handleFileSelect(e));

    // Scanning Workflow
    this.els.confirmScanBtn?.addEventListener('click', () => this.processImage());
    this.els.cancelPreviewBtn?.addEventListener('click', () => this.resetScanState());
    this.els.backToHomeBtn?.addEventListener('click', () => this.showHome());

    // Text Search
    this.els.textInput?.addEventListener('input', (e) => this.handleTextInput(e));
    this.els.textInput?.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.handleTextSubmit();
    });

    // Global click listener to close autocomplete
    document.addEventListener('click', (e) => {
      if (!this.els.autocompleteList?.contains(e.target) && e.target !== this.els.textInput) {
        this.hideAutocomplete();
      }
    });
  }

  /* ═══════════════════════════════════════ */
  /* AUTH HANDLING */
  /* ═══════════════════════════════════════ */

  showLogin() {
    this.els.loginView?.classList.remove('hidden');
    this.els.mainAppContent?.classList.add('hidden');
  }

  showMainApp() {
    this.els.loginView?.classList.add('hidden');
    this.els.mainAppContent?.classList.remove('hidden');
    
    // Update profile info
    const user = authAgent.getUser();
    if (user && this.els.profileUserName) {
      this.els.profileUserName.textContent = user.name;
      this.els.profileUserRole.textContent = `${user.role} • ${user.hospital}`;
    }
  }

  async handleLogin() {
    const id = this.els.loginIdInput?.value.trim();
    const pass = this.els.loginPassInput?.value.trim();
    
    if (!id || !pass) {
      this.showLoginError('Please enter your Medical ID and Password.');
      return;
    }

    this.showStatus('Authenticating clinician...');
    try {
      await authAgent.login(id, pass);
      this.hideStatus();
      this.showMainApp();
    } catch (error) {
      this.hideStatus();
      this.showLoginError(error.message);
    }
  }

  handleLogout() {
    if (confirm('Are you sure you want to sign out?')) {
      authAgent.logout();
    }
  }

  showLoginError(msg) {
    if (this.els.loginErrorMsg) {
      this.els.loginErrorMsg.textContent = msg;
      this.els.loginErrorMsg.classList.remove('hidden');
    }
  }

  /* ═══════════════════════════════════════ */
  /* TAB NAVIGATION MGR */
  /* ═══════════════════════════════════════ */

  switchTab(tabId) {
    // Update Nav UI
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.toggle('active', item.getAttribute('data-tab') === tabId);
    });

    // Hide all view panels
    const panels = [this.els.homeView, this.els.historyView, this.els.safetyView, this.els.profileView, this.els.resultsSection];
    panels.forEach(p => p?.classList.add('hidden'));

    // Show selected panel
    switch(tabId) {
      case 'home':
        this.els.homeView?.classList.remove('hidden');
        break;
      case 'history':
        this.renderHistory();
        this.els.historyView?.classList.remove('hidden');
        break;
      case 'safety':
        this.els.safetyView?.classList.remove('hidden');
        break;
      case 'profile':
        this.updateStats();
        this.els.profileView?.classList.remove('hidden');
        break;
    }
    
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  /* ═══════════════════════════════════════ */
  /* OCR / IMAGE HANDLING */
  /* ═══════════════════════════════════════ */

  handleFileSelect(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      this.currentImageDataUrl = event.target.result;
      this.els.previewImg.src = this.currentImageDataUrl;
      this.els.previewContainer.classList.remove('hidden');
      this.els.heroScanTrigger.classList.add('hidden');
    };
    reader.readAsDataURL(file);
  }

  async processImage() {
    if (this.isProcessing || !this.currentImageDataUrl) return;

    this.isProcessing = true;
    this.showSkeletonState();
    this.showStatus('Initializing high-speed scan...');

    try {
      const ocrResult = await ocrAgent.recognize(this.currentImageDataUrl, (p, s) => {
        this.updateStatus(s);
      });

      this.updateStatus('Decoding clinical data...');
      const medicalResult = await medicalAgent.analyze(ocrResult.text, {
        ocrConfidence: ocrResult.confidence
      });

      this.renderResults(medicalResult);
      this.saveToHistory(medicalResult);
    } catch (error) {
      console.error('Processing error:', error);
      alert('Scanning failed. Please try a clearer image.');
      this.showHome();
    } finally {
      this.hideStatus();
      this.isProcessing = false;
    }
  }

  resetScanState() {
    this.currentImageDataUrl = null;
    this.els.previewContainer.classList.add('hidden');
    this.els.heroScanTrigger.classList.remove('hidden');
    this.els.fileInput.value = '';
  }

  /* ═══════════════════════════════════════ */
  /* TEXT SEARCH HANDLING */
  /* ═══════════════════════════════════════ */

  handleTextInput(e) {
    const query = e.target.value.trim();
    if (query.length < 2) {
      this.hideAutocomplete();
      return;
    }

    const suggestions = medicalAgent.quickSearch(query);
    if (suggestions.length === 0) {
      this.hideAutocomplete();
      return;
    }

    this.showAutocomplete(suggestions);
  }

  async handleTextSubmit() {
    const text = this.els.textInput?.value?.trim();
    if (!text) return;

    this.isProcessing = true;
    this.showSkeletonState();
    this.showStatus('Searching medicine database...');
    try {
      const result = await medicalAgent.analyze(text);
      this.renderResults(result);
      this.saveToHistory(result);
    } catch (e) {
      console.error('Search analytical error:', e);
      alert('Search failed.');
    } finally {
      this.hideStatus();
      this.hideAutocomplete();
      this.isProcessing = false;
    }
  }

  selectMed(name) {
    if (this.els.textInput) this.els.textInput.value = name;
    this.handleTextSubmit();
  }

  /* ═══════════════════════════════════════ */
  /* UI RENDERING GLOBS */
  /* ═══════════════════════════════════════ */

  renderResults(result) {
    const r = this.els;

    if (r.medNameDisplay) r.medNameDisplay.textContent = result.final_medicine || 'Unknown';
    if (r.confidenceDisplay) r.confidenceDisplay.textContent = `${Math.round(result.confidence * 100)}%`;
    if (r.matchDetails) r.matchDetails.textContent = `Identified via ${result._matched_on}`;

    // Color confidence circle
    const color = result.confidence > 0.8 ? 'var(--success)' : result.confidence > 0.5 ? 'var(--warning)' : 'var(--error)';
    if (r.confidenceDisplay) {
      r.confidenceDisplay.style.borderColor = color;
      r.confidenceDisplay.style.color = color;
    }

    // Visibility of safety warnings
    r.safetyBanner?.classList.toggle('hidden', !result.needs_user_confirmation);

    // Tags
    if (r.usesContainer) r.usesContainer.innerHTML = result.uses.map(u => `<span class="detail-tag">${u}</span>`).join('');
    if (r.sideEffectsContainer) r.sideEffectsContainer.innerHTML = result.side_effects.map(s => `<span class="detail-tag" style="background:#f1f5f9;">${s}</span>`).join('');

    // Fields
    if (r.drugClassField) r.drugClassField.textContent = result.drug_class || '—';
    if (r.dosageField) r.dosageField.textContent = result.typical_dosage || '—';
    if (r.compositionField) r.compositionField.textContent = result.composition || '—';

    // Warnings
    if (r.warningsContainer) {
      r.warningsContainer.innerHTML = result.warnings.map(w => `
        <div class="warning-box" style="background:#fff1f2; margin-top:8px;">${w}</div>
      `).join('');
    }

    this.hideSkeletonState();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  showSkeletonState() {
    // Hide all view panels first
    const panels = [this.els.homeView, this.els.historyView, this.els.safetyView, this.els.profileView];
    panels.forEach(p => p?.classList.add('hidden'));

    this.els.resultsSection?.classList.remove('hidden');
    this.els.resultsSkeleton?.classList.remove('hidden');
    this.els.resultsContent?.classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  hideSkeletonState() {
    this.els.resultsSkeleton?.classList.add('hidden');
    this.els.resultsContent?.classList.remove('hidden');
  }

  showHome() {
    this.switchTab('home');
    if (this.els.textInput) this.els.textInput.value = '';
    this.resetScanState();
  }

  /* ═══════════════════════════════════════ */
  /* AUTOCOMPLETE UI */
  /* ═══════════════════════════════════════ */

  showAutocomplete(suggestions) {
    if (!this.els.autocompleteList) return;
    
    this.els.autocompleteList.innerHTML = suggestions.map(s => `
      <div class="autocomplete-item" data-name="${s.name}">
        <span class="ac-name">${s.name}</span>
        <span class="ac-class">${s.drugClass}</span>
      </div>
    `).join('');
    
    this.els.autocompleteList.classList.add('visible');

    // Add click listeners to items
    this.els.autocompleteList.querySelectorAll('.autocomplete-item').forEach(item => {
      item.addEventListener('click', () => {
        const name = item.getAttribute('data-name');
        this.selectMed(name);
        this.hideAutocomplete();
      });
    });
  }

  hideAutocomplete() {
    this.els.autocompleteList?.classList.remove('visible');
  }

  /* ═══════════════════════════════════════ */
  /* HISTORY & PERSISTENCE */
  /* ═══════════════════════════════════════ */

  loadHistory() {
    const saved = localStorage.getItem('medscan_history');
    if (saved) {
      try {
        this.history = JSON.parse(saved);
      } catch (e) {
        this.history = [];
      }
    }
  }

  saveToHistory(result) {
    if (result._error) return;
    
    const entry = {
      id: Date.now(),
      name: result.final_medicine,
      timestamp: new Date().toISOString(),
      confidence: result.confidence,
      data: result
    };

    // Remove duplicates of same medicine name in recent history
    this.history = this.history.filter(h => h.name !== entry.name);
    this.history.unshift(entry);
    
    // Keep last 20
    if (this.history.length > 20) this.history.pop();
    
    localStorage.setItem('medscan_history', JSON.stringify(this.history));
    this.updateStats();
  }

  renderHistory() {
    if (!this.els.historyList) return;

    if (this.history.length === 0) {
      this.els.historyList.innerHTML = `<p style="color:var(--on-surface-variant); padding:40px 20px; text-align:center;">No history yet. Start scanning medicines to see them here.</p>`;
      return;
    }

    this.els.historyList.innerHTML = this.history.map(item => `
      <div class="history-item" data-id="${item.id}">
        <div class="history-item-info">
          <h4>${item.name}</h4>
          <span>${new Date(item.timestamp).toLocaleDateString()} at ${new Date(item.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
        </div>
        <div class="history-item-meta">
          <div class="history-tag">${Math.round(item.confidence * 100)}% Match</div>
        </div>
      </div>
    `).join('');

    // Add click listeners to history items
    this.els.historyList.querySelectorAll('.history-item').forEach(el => {
      el.addEventListener('click', () => {
        const id = parseInt(el.getAttribute('data-id'));
        const entry = this.history.find(h => h.id === id);
        if (entry) {
          this.showSkeletonState();
          setTimeout(() => this.renderResults(entry.data), 300); // Small delay for effect
        }
      });
    });
  }

  updateStats() {
    if (this.els.scanCountStat) {
      this.els.scanCountStat.textContent = this.history.length;
    }
  }

  /* ═══════════════════════════════════════ */
  /* STATUS OVERLAY MGR */
  /* ═══════════════════════════════════════ */

  showStatus(msg) {
    if (this.els.statusText) this.els.statusText.textContent = msg;
    this.els.statusOverlay?.classList.remove('hidden');
  }

  updateStatus(msg) {
    if (this.els.statusText) this.els.statusText.textContent = msg;
  }

  hideStatus() {
    this.els.statusOverlay?.classList.add('hidden');
  }
}

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  const app = new MedScanApp();
  app.init();
  window.__medscanApp = app;
});
