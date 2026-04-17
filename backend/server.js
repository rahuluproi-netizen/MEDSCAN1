const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Clinical Records Path
const RECORDS_DIR = path.join(__dirname, 'data');
const RECORDS_FILE = path.join(RECORDS_DIR, 'history.json');

// Ensure data directory exists
if (!fs.existsSync(RECORDS_DIR)) {
  fs.mkdirSync(RECORDS_DIR);
}

// Ensure history file exists
if (!fs.existsSync(RECORDS_FILE)) {
  fs.writeFileSync(RECORDS_FILE, JSON.stringify([]));
}

// ═══════════════════════════════════════
// CLINICAL ENDPOINTS
// ═══════════════════════════════════════

// Get all scan history
app.get('/api/history', (req, res) => {
  try {
    const data = fs.readFileSync(RECORDS_FILE, 'utf8');
    res.json(JSON.parse(data));
  } catch (error) {
    res.status(500).json({ error: 'Failed to read clinical history' });
  }
});

// Save a new scan record
app.post('/api/history', (req, res) => {
  try {
    const newRecord = req.body;
    const data = JSON.parse(fs.readFileSync(RECORDS_FILE, 'utf8'));
    data.unshift(newRecord);
    
    // Keep last 100 for safety
    if (data.length > 100) data.pop();
    
    fs.writeFileSync(RECORDS_FILE, JSON.stringify(data, null, 2));
    res.status(201).json(newRecord);
  } catch (error) {
    res.status(500).json({ error: 'Failed to save clinical record' });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ONLINE', 
    timestamp: new Date().toISOString(),
    service: 'MedScan AI Clinical Analytics'
  });
});

app.listen(PORT, () => {
  console.log(`[MedScan Backend] Server running at http://localhost:${PORT}`);
});
