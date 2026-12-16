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

## Motores de IA disponibles
- **Servicio o servidor** (el más práctico en móvil): Google Gemini, Groq, OpenRouter, OpenAI, Mistral, y servidores propios compatibles con OpenAI (Ollama, LM Studio, Off Grid AI Desktop u otros en tu PC o red). Gemini, Groq y OpenRouter tienen plan gratuito con clave propia.
- **Gratis en este dispositivo**: modelo local con WebGPU (solo navegadores y equipos compatibles).
- **Anthropic**: con clave API de pago.

La app de Gemini del móvil no se puede conectar a otras apps; se usa la API de Gemini con una clave gratuita de https://aistudio.google.com/apikey.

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

## Qué incluye
- Ruta de aprendizaje por niveles A1–C2 con unidades, seguimiento de lecciones y progreso por habilidad.
- Prueba de nivel inicial, test de unidad, examen para subir de nivel y simulacro con formato inspirado en exámenes oficiales (Cambridge, DELF/DALF, Goethe, JLPT, etc.). Son orientativos y no emiten certificados.
- Práctica de escucha (audios), dictado, pronunciación y tarjetas de vocabulario con repaso espaciado.
- Vídeo-lecciones narradas y material de estudio descargable.
- Compatible con muchos proveedores de IA (Gemini, Groq, OpenRouter, OpenAI, Mistral, DeepSeek, xAI, Together, Cerebras, Ollama, LM Studio, Anthropic…).
- Seguridad: ver `SECURITY.md`.

## Todas las materias y OpenMAIC
- Además de idiomas, puedes estudiar matemáticas, física, química, biología, historia, programación, economía… o escribir cualquier otra materia. La IA genera el temario por niveles, y hay tests, simulacros, problemas, audios explicativos y tarjetas de conceptos.
- **OpenMAIC** (https://github.com/THU-MAIC/OpenMAIC) genera aulas interactivas con diapositivas, cuestionarios, simulaciones y profesores de IA. En la pestaña *Material* puedes pedir un aula de tu unidad actual a un servidor OpenMAIC (el público https://open.maic.chat o el tuyo, p. ej. http://localhost:3000). Profe IA solo se conecta a su API; no incluye su código. OpenMAIC usa licencia AGPL-3.0.
- Si el servidor no permite la conexión desde la app (por ejemplo desde la web, por CORS), Profe IA te da el texto preparado y el enlace para hacerlo a mano.
