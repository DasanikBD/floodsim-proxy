// Simple CORS proxy server for FloodSim chatbot
// Deploy this on Render.com (free tier)

const express = require('express');
const cors = require('cors');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const app = express();
app.use(cors());
app.use(express.json());

const API_KEY = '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';

app.post('/chat', async (req, res) => {
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify(req.body)
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/', (req, res) => res.send('FloodSim proxy running'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Proxy running on port ${PORT}`));
