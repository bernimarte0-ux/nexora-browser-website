# NEXORA Browser Pro — Sitio oficial (plantilla de prelanzamiento)

**Versión del sitio:** 1.0 · 10 de diciembre de 2026  
**Navegador presentado:** NEXORA Browser Pro 0.9.0 RC (Windows 10/11 x64)

Sitio estático en español, sin Node.js, sin bases de datos, sin fuentes CDN y sin rastreadores integrados. Se reutiliza el logotipo creado para el proyecto del navegador. **No incluye el instalador EXE**; no se inventa una descarga inexistente ni un enlace de pago.

## Ver la página

1. Extrae el ZIP.
2. Abre `index.html` con Chrome, Edge o NEXORA.
3. Revisa la página en tu PC y en un teléfono.

También puedes usar `python -m http.server 8000` desde esta carpeta y visitar `http://localhost:8000`.

## Habilitar una descarga verdadera

1. **Antes de publicar:** completa la validación de seguridad, verifica la marca NEXORA y prepara un instalador firmado desde una fuente que controles.
2. Sube el EXE a un alojamiento HTTPS de confianza (por ejemplo, un archivo adjunto a la sección *Releases* de un repositorio GitHub que tú controles), o copia el EXE en `downloads/` dentro del sitio.
3. Calcula su SHA-256 con PowerShell:

   ```powershell
   Get-FileHash -Algorithm SHA256 "C:\ruta\NEXORA_Setup_0.9.0.exe"
   ```

4. Edita `config.js` y rellena **downloadUrl**, **installerFileName**, **sha256** (64 dígitos hexadecimales), y opcionalmente **installerSize**. No escribas un hash de ejemplo como si fuera real.
5. Si usas ruta local, `downloadUrl` debe ser como `./downloads/NEXORA_Setup_0.9.0.exe`; el archivo realmente debe estar dentro de la carpeta `downloads/`. Para URL externa, utiliza solamente **HTTPS**.
6. Ejecuta `python scripts/validar.py`. El validador comprueba enlaces locales, configuración y, si encuentra el EXE local, su hash real.
7. Para publicación real cambia las etiquetas `<meta name="robots" content="noindex, nofollow">` por `index, follow` **solo cuando el nombre, el dominio, la política de privacidad y los términos estén validados**; actualiza o elimina el `robots.txt` de preparación.

La web habilita el botón solo cuando hay URL, nombre de archivo y hash con formato válido; **esto no sustituye una comprobación independiente de que el archivo remoto existe o está firmado**.

## Publicar en un hosting estático

Sube **todo el contenido de esta carpeta**, respetando su estructura, a un servicio de hosting estático con HTTPS (GitHub Pages, Cloudflare Pages, Netlify o hosting propio). No publiques el repositorio original del navegador con credenciales u otros archivos internos por accidente.

Para usar GitHub Pages: crea un repositorio exclusivo del sitio, sube aquí los archivos al directorio raíz y configura *Settings → Pages* para publicar desde la rama. Para el EXE, la sección *Releases* permite adjuntar binarios. No se configuró ningún repositorio ni dominio en tu cuenta.

## Qué contiene

- `index.html`: web de inicio, funciones, rendimiento, privacidad, sección de descarga y preguntas frecuentes.
- `styles.css`: diseño responsive sin bibliotecas externas.
- `app.js`: navegación móvil, preguntas frecuentes, lógica de descarga y copia SHA-256.
- `config.js`: único lugar para definir versión, descarga, hash, tamaño y datos del editor.
- `privacidad.html` y `terminos.html`: **borradores**, no documentos jurídicos finales.
- `notas.html`: novedades reales de 0.9.0 RC.
- `assets/nexora.png`: logotipo ya usado por el proyecto.
- `robots.txt`: impide indexación en la fase de preparación (se modifica antes del lanzamiento).
- `scripts/validar.py`: comprobación offline de integridad y coherencia de archivos.
- `MARCA_Y_PUBLICACION.md`: checklist de publicación y advertencia sobre otros productos con el mismo nombre.

## Importante

La configuración inicial mantiene la descarga deshabilitada porque el instalador está en el PC del autor y no hay URL pública verificable. **No se han configurado cobros, dominio, correo de soporte, analítica ni un sistema de licencias**. Este sitio es una plantilla lista para personalizar y publicar cuando se cumplan los requisitos.
