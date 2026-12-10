# Checklist previo a publicar NEXORA

## Marca (importante)

El nombre «Nexora Browser» ya se utiliza en otros proyectos, incluyendo aplicaciones para Android/iOS y un repositorio independiente de un navegador Electron. Esto no prueba necesariamente que exista un conflicto jurídico en tu jurisdicción, **pero sí justifica una investigación de marcas, dominios y denominaciones antes de publicar o cobrar**.

Comprobar registros de marca aplicables (por ejemplo, ONAPI en República Dominicana, y los países de distribución prevista), búsqueda de nombres y dominios, icono y software de terceros. Considera cambiar la marca comercial si un experto lo recomienda.

## Lanzamiento seguro

- [ ] Firma de código confiable y editor verificado.
- [ ] Pruebas del instalador, desinstalación y actualizaciones en varios PC Windows.
- [ ] Revisión de seguridad: Electron/Chromium actualizado, permisos, descargas y navegación privada.
- [ ] Análisis antivirus y revisión de derechos/licencias de Electron, Chromium y demás dependencias.
- [ ] SHA-256 confirmado del EXE final (recalcular si se recompila o firma).
- [ ] Alojar EXE en repositorio/control de dominio legítimo con HTTPS.
- [ ] Soporte, política de privacidad y términos definitivos adaptados al editor y jurisdicciones.
- [ ] Activar descarga en `config.js` solo entonces.
- [ ] Personalizar y publicar la web bajo un dominio cuya titularidad controles.

## Información comercial

No anunciar sincronización cifrada, VPN, navegación anónima, motor de IA ni una edición de pago: **no se han implementado** en la candidata 0.9.0 RC. Ahorro de RAM es una opción de gestión, no una comparación acreditada contra Chrome o Edge.

## Fuentes útiles

- https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation
- https://learn.microsoft.com/windows/apps/package-and-deploy/code-signing-options
- https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository
