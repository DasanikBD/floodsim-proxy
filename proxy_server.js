const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '10mb' }));

const API_KEY = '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';

app.get('/', (req, res) => res.send('FloodSim proxy is running!'));

app.post('/chat', async (req, res) => {
  try {
    const https = require('https');
    const body = JSON.stringify(req.body);
    
    const options = {
      hostname: 'api.anthropic.com',
      port: 443,
      path: '/v1/messages',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
        'x-api-key': API_KEY,
        'anthropic-version': '2023-06-01'
      }
    };

    const request = https.request(options, (response) => {
      let data = '';
      response.on('data', chunk => data += chunk);
      response.on('end', () => {
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.send(data);
      });
    });

    request.on('error', (err) => {
      console.error('Request error:', err);
      res.status(500).json({ error: err.message });
    });

    request.write(body);
    request.end();

  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.options('/chat', (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => console.log(`Proxy running on port ${PORT}`));
