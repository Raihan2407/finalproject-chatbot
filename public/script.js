// =============================================
// SCRIPT.JS — LOG1N Assistant Frontend Logic
// Author  : Raihan Darma Putra
// Agency  : LOG1N Digital Agency
// Fitur   : Multi-turn conversation, memory,
//           markdown render, quick prompts
// =============================================

// === REFERENSI DOM ===
const form            = document.getElementById('chat-form');
const input           = document.getElementById('user-input');
const chatBox         = document.getElementById('chat-box');
const sendBtn         = document.getElementById('send-btn');
const typingIndicator = document.getElementById('typing-indicator');
const msgCounter      = document.getElementById('msg-count');

// === STATE ===
// Riwayat percakapan lengkap (memory multi-turn)
let conversationHistory = [];

// =============================================
// INISIALISASI: Welcome card saat halaman load
// =============================================
window.addEventListener('load', () => {
  renderWelcome();
});

// =============================================
// FUNGSI: Render welcome card
// =============================================
function renderWelcome() {
  const card = document.createElement('div');
  card.className = 'welcome-card';
  card.id = 'welcome-card';
  card.innerHTML = `
    <p class="welcome-logo">LOG<span style="color:#3b82f6">1</span>N<span style="font-size:13px;color:#60a5fa;font-weight:600;margin-left:6px;letter-spacing:1px;">.Tech</span></p>
    <p class="welcome-slogan">Your Digital Access Point</p>
    <h2 class="welcome-title">Halo! Selamat Datang di LOG1N.Tech 👋</h2>
    <p class="welcome-desc">
      Saya adalah asisten virtual LOG1N.Tech. Saya siap membantu Anda 
      mendapatkan informasi seputar layanan kami dan menjawab pertanyaan Anda 
      seputar <strong>Website Development</strong>, <strong>Branding & Design</strong>, 
      serta solusi <strong>IoT</strong> untuk bisnis Anda.
    </p>
    <div class="welcome-services">
      <span class="ws-tag">🌐 Website Development</span>
      <span class="ws-tag">🎨 Branding & Design</span>
      <span class="ws-tag">📡 IoT Solutions</span>
    </div>
  `;
  chatBox.appendChild(card);
}

// =============================================
// EVENT: Submit form kirim pesan
// =============================================
form.addEventListener('submit', async function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  // Hapus welcome card jika masih ada
  const welcomeCard = document.getElementById('welcome-card');
  if (welcomeCard) welcomeCard.remove();

  // 1. Tampilkan pesan user
  appendMessage('user', userMessage);
  input.value = '';
  autoResize();

  // 2. Disable input
  setInputState(false);

  // 3. Simpan ke memory conversation
  conversationHistory.push({ role: 'user', text: userMessage });
  updateCounter();

  // 4. Tampilkan typing indicator
  showTyping(true);

  try {
    // 5. Kirim ke backend /api/chat
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ conversation: conversationHistory }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => null);
      throw new Error(errData?.error || `Server error: ${response.status}`);
    }

    const data = await response.json();

    // 6. Tampilkan respons AI
    showTyping(false);

    if (data && data.result) {
      appendMessage('bot', data.result);
      // Simpan balasan ke memory
      conversationHistory.push({ role: 'model', text: data.result });
      updateCounter();
    } else {
      appendMessage('bot', 'Mohon maaf, saya tidak dapat memproses permintaan Anda saat ini. Silakan coba kembali.');
    }

  } catch (error) {
    console.error('[LOG1N Assistant] Error:', error);
    showTyping(false);
    appendMessage('bot', `Mohon maaf, terjadi kendala teknis. Silakan coba kembali atau hubungi kami melalui **hello@log1n.id**.`);
  } finally {
    setInputState(true);
    input.focus();
    chatBox.scrollTop = chatBox.scrollHeight;
  }
});

// =============================================
// FUNGSI: Render pesan ke chat box
// =============================================
function appendMessage(role, text) {
  const wrapper = document.createElement('div');
  wrapper.classList.add('msg-wrapper', role === 'user' ? 'user' : 'bot');

  const avatar = document.createElement('div');
  avatar.className = 'msg-avatar';
  avatar.textContent = role === 'user' ? 'You' : 'CS';

  const content = document.createElement('div');
  content.className = 'msg-content';

  const sender = document.createElement('div');
  sender.className = 'msg-sender';
  sender.textContent = role === 'user' ? 'Anda' : 'LOG1N Assistant';

  const bubble = document.createElement('div');
  bubble.className = 'msg-bubble';

  if (role === 'bot') {
    bubble.innerHTML = renderMarkdown(text);
  } else {
    bubble.textContent = text;
  }

  const time = document.createElement('div');
  time.className = 'msg-time';
  time.textContent = getTime();

  content.appendChild(sender);
  content.appendChild(bubble);
  content.appendChild(time);

  if (role === 'user') {
    wrapper.appendChild(content);
    wrapper.appendChild(avatar);
  } else {
    wrapper.appendChild(avatar);
    wrapper.appendChild(content);
  }

  chatBox.appendChild(wrapper);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// =============================================
// FUNGSI: Render markdown sederhana ke HTML
// =============================================
function renderMarkdown(text) {
  let html = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Code block
  html = html.replace(/```(\w+)?\n?([\s\S]*?)```/g, (_, lang, code) => {
    return `<pre><code>${code.trim()}</code></pre>`;
  });

  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

  // Heading H3
  html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');

  // Bold
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

  // Italic
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');

  // Bullet list
  html = html.replace(/^[-*] (.+)$/gm, '<li>$1</li>');

  // Numbered list
  html = html.replace(/^\d+\. (.+)$/gm, '<li>$1</li>');

  // Wrap li
  html = html.replace(/(<li>.*?<\/li>\n?)+/gs, (match) => `<ul>${match}</ul>`);

  // Paragraf
  html = html
    .split('\n\n')
    .map(block => {
      if (
        block.startsWith('<pre>') ||
        block.startsWith('<ul>') ||
        block.startsWith('<h3>') ||
        block.startsWith('<li>')
      ) return block;
      return `<p>${block.replace(/\n/g, '<br>')}</p>`;
    })
    .join('');

  return html;
}

// =============================================
// FUNGSI: Typing indicator
// =============================================
function showTyping(visible) {
  typingIndicator.style.display = visible ? 'flex' : 'none';
  if (visible) chatBox.scrollTop = chatBox.scrollHeight;
}

// =============================================
// FUNGSI: Enable / disable input
// =============================================
function setInputState(enabled) {
  input.disabled   = !enabled;
  sendBtn.disabled = !enabled;
}

// =============================================
// FUNGSI: Update counter pesan
// =============================================
function updateCounter() {
  const count = conversationHistory.length;
  msgCounter.textContent = `${count} pesan`;
}

// =============================================
// FUNGSI: Waktu saat ini
// =============================================
function getTime() {
  return new Date().toLocaleTimeString('id-ID', {
    hour: '2-digit', minute: '2-digit',
  });
}

// =============================================
// FUNGSI: Reset percakapan
// =============================================
function resetChat() {
  conversationHistory = [];
  chatBox.innerHTML   = '';
  msgCounter.textContent = '0 pesan';
  renderWelcome();
}

// =============================================
// FUNGSI: Set prompt dari tombol quick
// =============================================
function setPrompt(text) {
  input.value = text;
  input.focus();
  autoResize();
}

// =============================================
// FUNGSI: Auto-resize textarea
// =============================================
function autoResize() {
  input.style.height = 'auto';
  input.style.height = Math.min(input.scrollHeight, 120) + 'px';
}

input.addEventListener('input', autoResize);

// =============================================
// KEYBOARD: Enter kirim | Shift+Enter newline
// =============================================
input.addEventListener('keydown', function (e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    form.dispatchEvent(new Event('submit'));
  }
});

// === EXPOSE KE GLOBAL ===
window.resetChat = resetChat;
window.setPrompt = setPrompt;
