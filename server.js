const WebSocket = require('ws');
const http = require('http');
const fs = require('fs');
const path = require('path');

// Crear servidor HTTP para servir archivos estáticos (ej: index.html, client.js)
const server = http.createServer((req, res) => {
    let filePath = req.url === '/' ? '/index.html' : req.url;
    filePath = path.join(__dirname, filePath);

    const extname = path.extname(filePath);
    let contentType = 'text/html';

    switch (extname) {
        case '.js':
            contentType = 'text/javascript';
            break;
        case '.css':
            contentType = 'text/css';
            break;
        case '.json':
            contentType = 'application/json';
            break;
    }

    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                res.writeHead(404);
                res.end('Archivo no encontrado');
            } else {
                res.writeHead(500);
                res.end('Error del servidor: ' + error.code);
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

// Crear servidor WebSocket
const wss = new WebSocket.Server({ server });

// Guardar clientes conectados
const clients = new Map();

wss.on('connection', (ws) => {
    const clientId = Date.now().toString();
    clients.set(clientId, ws);

    console.log(`Cliente conectado: ${clientId}`);

    // Avisar al cliente su ID
    ws.send(JSON.stringify({
        type: 'connection',
        clientId: clientId
    }));

    // Enviar lista de clientes conectados (excepto el mismo)
    const connectedClients = Array.from(clients.keys()).filter(id => id !== clientId);
    ws.send(JSON.stringify({
        type: 'clients',
        clients: connectedClients
    }));

    ws.on('message', (message) => {
        try {
            const data = JSON.parse(message);

            switch (data.type) {
                case 'message':
                    // Mensaje en claro
                    broadcastMessage({
                        type: 'message',
                        from: data.from,
                        content: data.content,
                        timestamp: new Date().toISOString(),
                        encrypted: false
                    });
                    break;

                case 'encrypted_message':
                    // Mensaje encriptado (César en cliente, aquí no lo tocamos)
                    broadcastMessage({
                        type: 'encrypted_message',
                        from: data.from,
                        content: '🔒 Mensaje Encriptado 🔒',
                        originalEncrypted: data.content,
                        timestamp: new Date().toISOString(),
                        encrypted: true,
                        key: data.key
                    });
                    break;

                case 'decrypt_message':
                    // El servidor no descifra, solo reenvía la solicitud
                    ws.send(JSON.stringify({
                        type: 'decrypt_error',
                        message: 'El servidor no realiza desencriptado, esto debe hacerlo el cliente.'
                    }));
                    break;
            }
        } catch (error) {
            console.error('Error procesando mensaje:', error);
        }
    });

    ws.on('close', () => {
        clients.delete(clientId);
        console.log(`Cliente desconectado: ${clientId}`);

        broadcastMessage({
            type: 'client_disconnected',
            clientId: clientId
        });
    });

    ws.on('error', (error) => {
        console.error('Error en WebSocket:', error);
        clients.delete(clientId);
    });
});

function broadcastMessage(message) {
    clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify(message));
        }
    });
}

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
    console.log(`Servidor HTTP en http://localhost:${PORT}`);
    console.log(`Servidor WebSocket en ws://localhost:${PORT}`);
});
