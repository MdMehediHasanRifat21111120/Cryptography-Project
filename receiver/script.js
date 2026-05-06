const messagesContainer = document.getElementById('messagesContainer');
const secretKeyInput = document.getElementById('secretKey');

async function fetchMessages() {
  messagesContainer.innerHTML = '<div class="loading">📡 Fetching messages...</div>';

  try {
    const response = await fetch('http://localhost:5000/receive');
    const data = await response.json();

    if (data.messages.length === 0) {
      messagesContainer.innerHTML = `
        <div class="empty-state">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
          <h3>No messages found</h3>
          <p>Messages will appear here when sent from the sender</p>
        </div>
      `;
      return;
    }

    displayMessages(data.messages);
  } catch (error) {
    messagesContainer.innerHTML = `
      <div class="error-message">
         Error connecting to server. Make sure the server is running on port 5000.
      </div>
    `;
    console.error('Error:', error);
  }
}

function displayMessages(messages) {
  const secretKey = secretKeyInput.value;

  messagesContainer.innerHTML = messages.map((msg, index) => {
    let decryptedMessage = null;
    let decryptionError = false;

    if (secretKey) {
      try {
        const bytes = CryptoJS.AES.decrypt(msg.encryptedMessage, secretKey);
        decryptedMessage = bytes.toString(CryptoJS.enc.Utf8);
        
        if (!decryptedMessage) {
          decryptionError = true;
        }
      } catch (error) {
        decryptionError = true;
      }
    }

    const time = new Date(msg.timestamp);
    const formattedTime = time.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });

    return `
      <div class="message-card">
        <div class="message-header">
          <div class="message-time">
             ${formattedTime}
          </div>
          <div class="message-status ${decryptedMessage ? 'status-decrypted' : 'status-encrypted'}">
            ${decryptedMessage ? '✓ Decrypted' : ' Encrypted'}
          </div>
        </div>

        <div class="encrypted-content">
          <p>Encrypted Message:</p>
          <code>${msg.encryptedMessage}</code>
        </div>

        ${decryptedMessage ? `
          <div class="decrypted-content">
            <p> Decrypted Message:</p>
            <div class="message-text">${decryptedMessage}</div>
          </div>
        ` : secretKey ? `
          <div class="error-message">
             Failed to decrypt. Wrong secret key or corrupted message.
          </div>
        ` : `
          <div class="error-message">
             Enter the secret key above to decrypt this message.
          </div>
        `}
      </div>
    `;
  }).join('');
}

async function clearMessages() {
  if (!confirm('Are you sure you want to clear all messages?')) {
    return;
  }

  try {
    await fetch('http://localhost:5000/clear', {
      method: 'DELETE'
    });
    
    messagesContainer.innerHTML = `
      <div class="empty-state">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
        <h3>All messages cleared</h3>
        <p>The message history has been deleted</p>
      </div>
    `;
  } catch (error) {
    alert('Error clearing messages');
    console.error('Error:', error);
  }
}

// Auto-refresh when secret key changes
secretKeyInput.addEventListener('input', () => {
  const currentMessages = document.querySelectorAll('.message-card');
  if (currentMessages.length > 0) {
    fetchMessages();
  }
});