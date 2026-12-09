# VibeSync-

Una app web que transforma la estética visual en música. Selecciona una "vibe", escucha canciones adaptadas a ese mood y guárdalas directamente en tu Spotify.

> **Estado del proyecto:** en desarrollo. Es un proyecto de portafolio.

## Cómo funciona

1. La persona elige una foto (una "vibe") y ajusta palabras clave como *tranquilo*, *acústico* o *nocturno*.
2. La app traduce esa combinación en artistas y géneros concretos.
3. El backend busca canciones que coincidan y las muestra.
4. La persona elige las que le gustan y las guarda en una playlist de Spotify.

## Tecnologías

- Node.js y Express (backend)
- HTML, CSS y JavaScript (frontend)
- API Web de Spotify

## Requisitos previos

- [Node.js](https://nodejs.org) 18 o superior (comprueba con `node -v`)
- [Git](https://git-scm.com)
- Una app creada en el [Spotify Developer Dashboard](https://developer.spotify.com/dashboard) (solo para usar la integración real con Spotify)

## Cómo ejecutar la app

### 1. Clona el repositorio

```bash
git clone https://github.com/gabyscarpio-sketch/VibeSync-.git
cd VibeSync-
```

### 2. Instala las dependencias

```bash
npm install
```

### 3. Configura las variables de entorno

Copia la plantilla y rellénala:

```bash
cp .env.example .env
```

Abre `.env` y completa los valores:

```
PORT=3000
SPOTIFY_CLIENT_ID=tu_client_id
SPOTIFY_CLIENT_SECRET=tu_client_secret
SPOTIFY_REDIRECT_URI=http://127.0.0.1:3000/auth/callback
SESSION_SECRET=un_texto_largo_y_aleatorio
USE_MOCK=true
```

| Variable | Qué es |
|---|---|
| `PORT` | Puerto en el que corre el servidor |
| `SPOTIFY_CLIENT_ID` | Identificador público de tu app de Spotify |
| `SPOTIFY_CLIENT_SECRET` | Clave secreta de tu app de Spotify. **Nunca la subas a GitHub** |
| `SPOTIFY_REDIRECT_URI` | A dónde vuelve Spotify tras el login. Debe coincidir **exactamente** con la registrada en el Dashboard |
| `SESSION_SECRET` | Texto aleatorio para proteger las sesiones |
| `USE_MOCK` | `true` usa canciones de ejemplo; `false` usa Spotify de verdad |

Para generar un `SESSION_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 4. Inicia el servidor

Modo desarrollo (se reinicia solo al guardar cambios):

```bash
npm run dev
```

Modo normal:

```bash
npm start
```

Si todo va bien verás:

```
Servidor en http://127.0.0.1:3000
```

### 5. Abre la app

Entra a [http://127.0.0.1:3000](http://127.0.0.1:3000) en tu navegador.

Para comprobar que el backend responde, abre [http://127.0.0.1:3000/api/salud](http://127.0.0.1:3000/api/salud): debe mostrar `{"ok":true,"mensaje":"El servidor funciona"}`.

Para detener el servidor, pulsa `Ctrl + C` en la terminal.

## Configurar Spotify (opcional)

Solo necesitas esto si quieres usar la integración real. Sin ella, la app puede funcionar en modo demo con `USE_MOCK=true`.

1. Entra al [Spotify Developer Dashboard](https://developer.spotify.com/dashboard) e inicia sesión.
2. Pulsa **Create app** y completa el nombre y la descripción.
3. En **Redirect URI** añade `http://127.0.0.1:3000/auth/callback`. Usa `127.0.0.1` y no `localhost`.
4. Marca **Web API** y guarda.
5. En **Settings** copia el **Client ID** y el **Client Secret** a tu archivo `.env`.
6. Cambia `USE_MOCK=false` en `.env` y reinicia el servidor.

### Limitaciones de Spotify en modo desarrollo

Spotify aplica restricciones a las apps nuevas en modo desarrollo: la cuenta que crea la app necesita Premium, el número de usuarios autorizados es muy reducido (hasta cinco) y la búsqueda devuelve pocos resultados por petición. Además, Spotify retiró su endpoint de recomendaciones, por eso VibeSync no depende de él: traduce cada vibe a artistas y géneros y usa la búsqueda. Por estas razones, este proyecto está pensado como demostración y no como servicio público. Revisa la [documentación oficial](https://developer.spotify.com/documentation/web-api) por si las condiciones han cambiado.

## Estructura del proyecto

```
VibeSync-/
├── public/                 # Frontend (lo que ve el navegador)
│   ├── index.html
│   ├── css/
│   ├── js/
│   └── img/vibes/          # Fotos de cada vibe
├── src/                    # Backend en Node
│   ├── server.js           # Punto de entrada
│   ├── config/             # Lectura de variables de entorno
│   ├── routes/             # Rutas de la API
│   ├── controllers/        # Lógica de cada ruta
│   ├── services/           # Comunicación con Spotify
│   └── vibes/              # Catálogos de vibes y palabras clave
├── .env.example            # Plantilla de variables (sin secretos)
├── .gitignore
├── package.json
└── README.md
```

## Solución de problemas

| Problema | Solución |
|---|---|
| `Missing script: "dev"` | Revisa que `package.json` tenga el script `dev` dentro de `scripts` |
| `Cannot use import statement outside a module` | Añade `"type": "module"` a `package.json` |
| `Cannot find module 'express'` | Ejecuta `npm install` |
| `EADDRINUSE: address already in use` | El puerto 3000 está ocupado. Cierra el otro proceso o cambia `PORT` en `.env` |
| `Cannot GET /` | Comprueba que exista `public/index.html` |
| `INVALID_CLIENT: Invalid redirect URI` | La Redirect URI del `.env` debe ser idéntica a la del Dashboard de Spotify |

## Créditos de imágenes

Las fotos de las vibes provienen de sitios con licencia libre. Créditos:

- *Café y lluvia*: foto de NOMBRE en Unsplash/Pexels/Pixabay (enlace)
- *Noche en la ciudad*: foto de NOMBRE en Unsplash/Pexels/Pixabay (enlace)
- *Playa al atardecer*: foto de NOMBRE en Unsplash/Pexels/Pixabay (enlace)

## Seguridad

- Nunca subas el archivo `.env` a GitHub. Ya está incluido en `.gitignore`.
- Si expones por error tu `SPOTIFY_CLIENT_SECRET`, regénralo de inmediato en el Dashboard de Spotify.
