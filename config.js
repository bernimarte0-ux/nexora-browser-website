/**
 * NEXORA — configuración de publicación
 * La descarga queda BLOQUEADA hasta que el responsable del sitio configure
 * una URL real y un SHA-256 del instalador verificado.
 * No se requiere infraestructura de backend ni dependencias externas.
 */
window.NEXORA_CONFIG = Object.freeze({
  version: '0.9.0 RC',
  plataforma: 'Windows 10 / 11 · 64 bits',
  canal: 'Candidata a lanzamiento · prueba privada',
  fecha: '10 de diciembre de 2026',
  downloadUrl: '', // Ej.: './downloads/NEXORA_Setup_0.9.0.exe' o una URL HTTPS propia
  installerFileName: 'NEXORA-Browser-Pro-0.9.0-Windows-x64.exe', // Ej.: 'NEXORA_Setup_0.9.0.exe'
  installerSize: '112.62 MB', // Ej.: '165 MB' (no inventar tamaño)
  sha256: '702540DD2C45F56C08C92A28F3664249699E3A5D1F23E3A9F19B490305F945D0', // SHA-256 completo del archivo publicado; 64 caracteres hexadecimales
  supportEmail: '', // Email real cuando esté habilitado
  publisherName: '' // Nombre del editor verificado
});
