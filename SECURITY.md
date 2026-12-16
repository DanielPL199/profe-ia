# Seguridad de Profe IA

- **Tus datos son locales.** El progreso se guarda solo en tu dispositivo. Puedes exportarlo, restaurarlo o borrarlo en «Ajustes».
- **Claves de IA.** Se guardan en tu dispositivo y solo se envían al proveedor que elijas. Puedes cifrarlas con una contraseña (AES-GCM, PBKDF2). Si la olvidas no se pueden recuperar.
- **Conexiones.** Solo se permiten direcciones `https://`; `http://` únicamente hacia tu propio equipo o red local.
- **OpenMAIC.** Solo se contacta con el servidor que tú indiques (https, o http en red local). Los enlaces de aulas se validan antes de mostrarse y se abren sin acceso a la app (`noopener`).
- **Contenido de la IA.** Todo texto generado se muestra como texto plano o escapado; nunca se ejecuta.
- **Escritorio (Electron).** Sandbox activado, sin acceso a Node desde la página, navegación y ventanas externas bloqueadas, y peticiones de red validadas.
- **Android.** Copias de seguridad automáticas desactivadas (`allowBackup=false`).
- **Dependencias.** Dependabot revisa semanalmente npm y GitHub Actions. Ejecuta `npm install` y sube `package-lock.json`; revisa `npm audit` de vez en cuando.
- Si usas GitHub Pages en `usuario.github.io`, otras páginas del mismo usuario comparten el almacenamiento del navegador. Para más aislamiento usa un dominio propio o la app instalada.

Para informar de una vulnerabilidad, abre un aviso privado en la pestaña *Security* del repositorio.
