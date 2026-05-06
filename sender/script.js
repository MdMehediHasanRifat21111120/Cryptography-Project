const form = document.getElementById("messageForm");
const status = document.getElementById("status");
const encryptedPreview = document.getElementById("encryptedPreview");
const encryptedText = document.getElementById("encryptedText");
const messageInput = document.getElementById("message");
const secretKeyInput = document.getElementById("secretKey");

// Show encrypted preview as user types
messageInput.addEventListener("input", updatePreview);
secretKeyInput.addEventListener("input", updatePreview);

function updatePreview() {
  const message = messageInput.value;
  const key = secretKeyInput.value;

  if (message && key) {
    const encrypted = CryptoJS.AES.encrypt(message, key).toString();
    encryptedText.textContent = encrypted;
    encryptedPreview.style.display = "block";
  } else {
    encryptedPreview.style.display = "none";
  }
}

function togglePassword(){
  if(secretKeyInput.type=="password")
    secretKeyInput.type="text";
  else
    secretKeyInput.type="password";
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const secretKey = document.getElementById("secretKey").value;
  const message = document.getElementById("message").value;

  if (!secretKey || !message) {
    showStatus("Please fill in all fields", "error");
    return;
  }

  // Encrypt the message using AES
  const encryptedMessage = CryptoJS.AES.encrypt(message, secretKey).toString();
  const timestamp = new Date().toISOString();

  try {
    const response = await fetch("http://localhost:5000/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        encryptedMessage,
        timestamp,
      }),
    });

    const data = await response.json();
    console.log(data);

    if (data.success) {
      showStatus(" Message encrypted and sent successfully!", "success");
      form.reset();
      encryptedPreview.style.display = "none";
    } else {
      showStatus(" Failed to send message", "error");
    }
  } catch (error) {
    showStatus(
      " Error connecting to server. Make sure the server is running on port 5000.",
      "error",
    );
    console.error("Error:", error);
  }
});

function showStatus(message, type) {
  status.textContent = message;
  status.className = `status ${type}`;
  status.style.display = "block";

  setTimeout(() => {
    status.style.display = "none";
  }, 5000);
}
