# Chat Encriptado en Tiempo Real

Una aplicación de chat en tiempo real con capacidades de encriptación de mensajes, construida con Node.js, WebSockets y JavaScript.

## 🚀 Características

- **Chat en tiempo real** usando WebSockets
- **Mensajes normales** que se muestran directamente
- **Mensajes encriptados** que requieren una clave para ser descifrados
- **Interfaz moderna y responsiva** con diseño glassmorphism
- **Notificaciones en tiempo real** para eventos del sistema
- **Reconexión automática** en caso de pérdida de conexión
- **Encriptación AES-256-CBC** para máxima seguridad

## 📋 Requisitos

- Node.js (versión 14 o superior)
- NPM o Yarn

## 🛠️ Instalación

1. **Clona o descarga el proyecto:**
   ```bash
   git clone <url-del-repositorio>
   cd encrypted-chat
   ```

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

3. **Inicia el servidor:**
   ```bash
   npm start
   ```

4. **Abre tu navegador y ve a:**
   ```
   http://localhost:3000
   ```

## 🎯 Cómo Usar

### Mensajes Normales
1. Escribe tu mensaje en el campo de texto
2. Presiona Enter o haz clic en el botón de enviar
3. El mensaje se mostrará inmediatamente para todos los usuarios

### Mensajes Encriptados
1. Marca la casilla "Mensaje encriptado"
2. Ingresa una clave (ej: 123)
3. Escribe tu mensaje y envíalo
4. El mensaje aparecerá como "Mensaje Encriptado" para otros usuarios

### Desencriptar Mensajes
1. En la sección "Desencriptar Mensajes"
2. Ingresa la clave correcta (ej: 123)
3. Haz clic en "Desencriptar"
4. Si la clave es correcta, el mensaje se mostrará desencriptado

## 🔐 Seguridad

- **Encriptación AES-256-CBC**: Algoritmo de encriptación robusto
- **Claves únicas**: Cada mensaje puede tener su propia clave
- **Sin almacenamiento**: Los mensajes no se guardan en el servidor
- **Conexiones seguras**: WebSocket con validación de datos

## 🏗️ Arquitectura

```
├── server.js          # Servidor WebSocket y HTTP
├── client.js          # Lógica del cliente
├── index.html         # Interfaz de usuario
├── styles.css         # Estilos y diseño
└── package.json       # Dependencias del proyecto
```

### Componentes Principales

- **Servidor WebSocket**: Maneja la comunicación en tiempo real
- **Sistema de Encriptación**: Encripta/desencripta mensajes
- **Cliente JavaScript**: Gestiona la interfaz y comunicación
- **CSS Moderno**: Diseño responsivo con glassmorphism

## 🌐 Uso en Múltiples Ventanas

Para probar el chat entre dos usuarios:

1. **Abre la aplicación en una ventana del navegador**
2. **Abre otra ventana con la misma URL** (Ctrl+N o Cmd+N)
3. **Envía mensajes normales** para ver la comunicación básica
4. **Envía mensajes encriptados** con una clave específica
5. **En la otra ventana, usa la clave para desencriptar**

## 🚀 Comandos Disponibles

```bash
# Iniciar en modo producción
npm start

# Iniciar en modo desarrollo (con auto-reload)
npm run dev

# Instalar dependencias
npm install
```

## 🔧 Personalización

### Cambiar Puerto
Edita `server.js` y modifica la línea:
```javascript
const PORT = process.env.PORT || 3000;
```

### Cambiar Algoritmo de Encriptación
Modifica las funciones `encryptMessage` y `decryptMessage` en `server.js`

### Personalizar Estilos
Edita `styles.css` para cambiar colores, fuentes y diseño

## 🐛 Solución de Problemas

### Error de Conexión
- Verifica que el puerto 3000 esté disponible
- Asegúrate de que no haya un firewall bloqueando la conexión

### Mensajes No Se Envían
- Verifica la conexión WebSocket en la consola del navegador
- Asegúrate de que el servidor esté ejecutándose

### Encriptación No Funciona
- Verifica que la clave no esté vacía
- Asegúrate de usar la misma clave para encriptar y desencriptar

## 📱 Compatibilidad

- **Navegadores**: Chrome, Firefox, Safari, Edge (versiones modernas)
- **Dispositivos**: Desktop, Tablet, Mobile (diseño responsivo)
- **Sistemas**: Windows, macOS, Linux

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 🙏 Agradecimientos

- **WebSocket API** para comunicación en tiempo real
- **Node.js Crypto** para encriptación segura
- **Font Awesome** para iconos
- **Glassmorphism** para el diseño moderno

---

**¡Disfruta chateando de forma segura! 🔒💬**
