const express = require('express');
const path = require('path');

const app = express();

// Serve static files from the receiver folder (one level up from decryption)
app.use(express.static(path.join(__dirname, '..')));

// Serve index.html from receiver folder
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════╗
║     Receiver Server Running                    ║
║   URL: http://localhost:${PORT}                   ║
╚════════════════════════════════════════════════╝
  `);
});