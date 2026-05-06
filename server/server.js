const express = require('express');
const path = require('path');

const app = express();

// Middleware
app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Store messages temporarily
let messages = [];

// API endpoint to send encrypted message
app.post('/send', (req, res) => {
  const { encryptedMessage, timestamp } = req.body;
  
  const message = {
    id: Date.now(),
    encryptedMessage,
    timestamp
  };
  
  messages.push(message);
  console.log('Message received and stored');
  
  res.json({ success: true, message: 'Message sent successfully' });
});

// API endpoint to receive messages
app.get('/receive', (req, res) => {
  res.json({ messages });
});

// API endpoint to clear messages
app.delete('/clear', (req, res) => {
  messages = [];
  res.json({ success: true, message: 'Messages cleared' });
});

// Root route
app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Secure Messaging Server</title>
        <style>
          body {
            font-family: 'Segoe UI', sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            margin: 0;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          }
          .container {
            background: white;
            padding: 40px;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            text-align: center;
            max-width: 500px;
          }
          h1 { color: #667eea; margin-bottom: 20px; }
          p { color: #666; margin: 10px 0; }
          .info {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 10px;
            margin: 20px 0;
            text-align: left;
          }
          .info h3 { color: #667eea; margin-bottom: 10px; }
          .info code {
            background: #e9ecef;
            padding: 2px 6px;
            border-radius: 4px;
            font-size: 13px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>🔐 Secure Messaging Server</h1>
          <p>Backend server running on port 5000</p>
          <p>Current messages stored: <strong>${messages.length}</strong></p>
          
          <div class="info">
            <h3>To start the application:</h3>
            <p>1. Open terminal in sender folder and run: <code>npm install && npm start</code></p>
            <p>2. Open terminal in receiver folder and run: <code>npm install && npm start</code></p>
            <p>3. Sender will run on: <strong>http://localhost:3000</strong></p>
            <p>4. Receiver will run on: <strong>http://localhost:4000</strong></p>
          </div>
        </div>
      </body>
    </html>
  `);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════╗
║   🔐 Secure Messaging Server Running           ║
║                                                ║
║   Server:   http://localhost:${PORT}              ║
║   Sender:   http://localhost:3000              ║
║   Receiver: http://localhost:4000              ║
╚════════════════════════════════════════════════╝
  `);
});