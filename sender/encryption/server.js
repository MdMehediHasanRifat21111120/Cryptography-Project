const express = require('express');
const path = require('path');

const app = express();

// Serve static files from the sender folder (one level up from encryption)
app.use(express.static(path.join(__dirname, '..')));

// Serve index.html from sender folder
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════╗
║     Sender Server Running                      ║
║   URL: http://localhost:${PORT}                   ║
╚════════════════════════════════════════════════╝
  `);
});