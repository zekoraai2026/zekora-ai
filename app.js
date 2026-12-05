const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const chat = document.getElementById("chat");
const button = document.getElementById("sendButton");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const message = input.value.trim();
  if (!message) return;

  addMessage(message, "user");
  input.value = "";
  button.disabled = true;
  button.textContent = "Yazıyor...";

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Bir hata oluştu.");
    }

    addMessage(data.reply || "Yanıt alınamadı.", "bot");
  } catch (error) {
    addMessage("Bağlantı hatası. Lütfen tekrar dene.", "bot");
  } finally {
    button.disabled = false;
    button.textContent = "Gönder";
    input.focus();
  }
});

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = "message " + type;
  message.textContent = text;
  chat.appendChild(message);
  chat.scrollTop = chat.scrollHeight;
}
