class EncryptedChat {
    constructor() {
        this.ws = null;
        this.clientId = null;

        // Elementos del DOM
        this.chatMessages = document.getElementById('chat-messages');
        this.messageInput = document.getElementById('message-input');
        this.sendBtn = document.getElementById('send-btn');
        this.encryptToggle = document.getElementById('encrypt-toggle');
        this.keyInputContainer = document.getElementById('key-input-container');
        this.encryptionKeyInput = document.getElementById('encryption-key');
        this.decryptKeyInput = document.getElementById('decrypt-key');
        this.decryptBtn = document.getElementById('decrypt-btn');
        this.statusIndicator = document.getElementById('status-indicator');
        this.statusText = document.getElementById('status-text');

        this.setupEventListeners();
        this.connect();
    }

    setupEventListeners() {
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        this.messageInput.addEventListener('keypress', e => {
            if (e.key === 'Enter') this.sendMessage();
        });

        this.encryptToggle.addEventListener('change', e => {
            this.keyInputContainer.style.display = e.target.checked ? 'block' : 'none';
        });

        this.decryptBtn.addEventListener('click', () => this.decryptMessages());
    }

    connect() {
        this.ws = new WebSocket('ws://localhost:3000');

        this.ws.onopen = () => this.updateStatus(true);
        this.ws.onclose = () => {
            this.updateStatus(false);
            setTimeout(() => this.connect(), 3000);
        };
        this.ws.onerror = err => console.error('WS error:', err);

        this.ws.onmessage = event => {
            const data = JSON.parse(event.data);
            if (data.type === 'id') {
                this.clientId = data.id;
            } else if (data.type === 'message') {
                this.displayMessage(data);
            }
        };
    }

    updateStatus(connected) {
        this.statusIndicator.className = connected ? 'status-online' : 'status-offline';
        this.statusText.textContent = connected ? 'Conectado' : 'Desconectado';
    }

    // --- Cifrado César ---
    caesarEncrypt(text, key) {
        const shift = parseInt(key, 10) || 0;
        return text.replace(/[a-zA-Z]/g, c => {
            const base = c >= 'a' ? 97 : 65;
            return String.fromCharCode(((c.charCodeAt(0) - base + shift) % 26) + base);
        });
    }

    caesarDecrypt(text, key) {
        const shift = parseInt(key, 10) || 0;
        return text.replace(/[a-zA-Z]/g, c => {
            const base = c >= 'a' ? 97 : 65;
            return String.fromCharCode(((c.charCodeAt(0) - base - shift + 26) % 26) + base);
        });
    }

    sendMessage() {
        if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
        const text = this.messageInput.value.trim();
        if (!text) return;

        let content = text;
        let encrypted = false;
        let key = null;

        if (this.encryptToggle.checked) {
            key = this.encryptionKeyInput.value.trim();
            if (!key) {
                alert('Debes ingresar una clave para encriptar');
                return;
            }
            content = this.caesarEncrypt(text, key);
            encrypted = true;
        }

        this.ws.send(JSON.stringify({
            type: 'message',
            content,
            encrypted,
            key: encrypted ? key : null, // para debugging, no debería mandarse en real
            timestamp: new Date().toISOString()
        }));

        this.messageInput.value = '';
    }

    displayMessage(data) {
        const div = document.createElement('div');
        div.classList.add('message');
        if (data.id === this.clientId) div.classList.add('sent');
        else div.classList.add('received');
    
        if (data.encrypted) {
            // Contenedor del mensaje encriptado
            div.innerHTML = `
                <strong>🔒 Encriptado</strong><br>
                <span class="cipher" data-encrypted="${data.content}">
                    ${data.content}
                </span>
                <button class="decrypt-btn">Desencriptar</button>
            `;
    
            // Evento para desencriptar SOLO este mensaje
            const btn = div.querySelector('.decrypt-btn');
            btn.addEventListener('click', () => {
                const key = prompt("Introduce la clave para desencriptar:");
                if (key) {
                    const span = div.querySelector('.cipher');
                    const decrypted = this.caesarDecrypt(span.dataset.encrypted, key);
                    span.textContent = decrypted;
                    span.classList.remove('cipher');
                    span.classList.add('decrypted');
                    btn.remove(); // quitamos el botón después de desencriptar
                }
            });
        } else {
            div.textContent = data.content;
        }
    
        this.chatMessages.appendChild(div);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }
}

document.addEventListener('DOMContentLoaded', () => new EncryptedChat());
