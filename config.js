/* config.js — lo único que cambia al desplegar. Sin modo demostración: con BACKEND_URL vacío la página solo avisa
   que no está conectada. En producción se pega aquí la URL /exec del Web App de Apps Script (backend/README.md, paso 9)
   y se vuelve a correr python tools/armar_web.py.
   CONTACTO: texto de ayuda que ve quien ingresa (por ejemplo, el correo de la Unidad de Planeación). Vacío = no se muestra. */
window.CONFIG = {
  BACKEND_URL: 'https://script.google.com/macros/s/AKfycbz_4-f8OoC0qVjsejOFwlxuMw-38j6lkKBK8ycOt2IhXmhPLZUkOCyggM_e5iH5Qiy4/exec',
  CONTACTO: ''
};
