const express = require('express');
const hexToRgb = require('./utils/hexToRgb');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Hex to RGB Conversion API',
    endpoints: {
      'GET /api/convert/:hex': 'Convert hex color to RGB',
      'POST /api/convert': 'Convert hex color to RGB (body: { hex: "#FF5733" })'
    }
  });
});

app.get('/api/convert/:hex', (req, res) => {
  const { hex } = req.params;
  
  const rgb = hexToRgb(hex);
  
  if (rgb === null) {
    return res.status(400).json({
      error: 'Invalid hex color code',
      message: 'Please provide a valid hex color (e.g., #FF5733 or FF5733)'
    });
  }
  
  res.json({
    hex: hex.startsWith('#') ? hex : `#${hex}`,
    rgb
  });
});

app.post('/api/convert', (req, res) => {
  const { hex } = req.body;
  
  if (!hex) {
    return res.status(400).json({
      error: 'Missing hex parameter',
      message: 'Please provide a hex color in the request body'
    });
  }
  
  const rgb = hexToRgb(hex);
  
  if (rgb === null) {
    return res.status(400).json({
      error: 'Invalid hex color code',
      message: 'Please provide a valid hex color (e.g., #FF5733 or FF5733)'
    });
  }
  
  res.json({
    hex: hex.startsWith('#') ? hex : `#${hex}`,
    rgb
  });
});

app.use((req, res) => {
  res.status(404).json({
    error: 'Not found',
    message: 'The requested endpoint does not exist'
  });
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

module.exports = app;