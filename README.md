# 🎓 Profe IA

Profesor de idiomas con IA: conversa por texto o voz, adapta el nivel, detecta tus puntos débiles, genera exámenes y vídeo-lecciones narradas. Funciona en Windows, macOS, Linux y Android.

## Cómo se usa
1. Descarga el instalador desde **Releases** (`.exe`, `.dmg`, `.AppImage`/`.deb`, `.apk`).
2. Por defecto la IA funciona **gratis y en tu propio dispositivo** (sin cuentas ni claves). La primera vez descarga el modelo (1–2,5 GB). Necesita un navegador con WebGPU (Chrome o Edge recientes). Opcionalmente puedes elegir «Anthropic» y usar tu clave API para mejor calidad.
3. Elige tu idioma, el que quieres aprender y pulsa «Empezar clase».

## Publicar tus instaladores
```bash
git init && git add . && git commit -m "Profe IA"
git remote add origin https://github.com/TU_USUARIO/profe-ia.git
git push -u origin main
git tag v1.0.0 && git push --tags
```
GitHub Actions compila todo (unos 15 min) y lo sube a la pestaña **Releases**.

## Usar Off Grid AI (gratis, en tu PC)
1. Instala **Off Grid AI Desktop** (https://github.com/off-grid-ai/OGAD/releases/latest) y descarga un modelo multilingüe desde su catálogo.
2. Deja activo su servidor local (Gateway), normalmente en `http://127.0.0.1:7878/v1`.
3. En Profe IA elige «Off Grid AI (en tu PC)». Funciona mejor en la app de escritorio (.exe/.dmg/.AppImage). En el móvil no está disponible.

## Probar en local
```bash
npm install
npm start
```

## iPhone / iPad
Requiere un Mac con Xcode y una cuenta de Apple Developer (99 USD/año):
```bash
npm install && npx cap add ios && npx cap sync ios && npx cap open ios
```

## Límites conocidos
- **Entrada por voz (micrófono):** en Electron y en el APK el reconocimiento de voz del navegador no está disponible. Hay que añadir un plugin (por ejemplo `@capacitor-community/speech-recognition` en móvil). La voz de salida del profe sí funciona.
- **Instaladores sin firmar:** Windows mostrará SmartScreen y macOS pedirá abrir con clic derecho > Abrir. Firmarlos requiere certificados de pago.
- **APK de depuración:** se instala directamente. Para Google Play hay que generar una versión firmada.
- **Seguridad:** no subas tu clave API al repositorio; cada usuario introduce la suya.
