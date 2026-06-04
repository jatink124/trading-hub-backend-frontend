const express = require('express');
const fs = require('fs');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, 'database.json');

// Middleware
app.use(cors()); // Allows your frontend to communicate with this backend
app.use(express.json({ limit: '50mb' })); // High limit required for base64 image charts

// Initialize Database File if it doesn't exist
if (!fs.existsSync(DB_FILE)) {
  const initialData = {
    mt_checklist: [
      { id: 1, text: "Check global market sentiment", isDone: false },
      { id: 2, text: "Mark pre-market support & resistance", isDone: false },
      { id: 3, text: "Review yesterday's mistake log", isDone: false }
    ],
    mt_mistakes: [],
    mt_analytics: [],
    mt_vault: [],
    mt_vanalysis: [],
    mt_setups: []
  };
  fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2));
}
app.get('/', (req, res) => {
    res.send('Trading Hub Backend is running successfully!');
});
// API ROUTE: Get all data
app.get('/api/data', (req, res) => {
  try {
    const rawData = fs.readFileSync(DB_FILE);
    res.json(JSON.parse(rawData));
  } catch (error) {
    res.status(500).json({ error: "Failed to read database" });
  }
});

// API ROUTE: Save all data
app.post('/api/data', (req, res) => {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(req.body, null, 2));
    res.json({ success: true, message: "Data successfully synced with server." });
  } catch (error) {
    res.status(500).json({ error: "Failed to write to database" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Trading Hub Backend running at http://localhost:${PORT}`);
});