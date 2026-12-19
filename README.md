# humanospace

Sitio web de [Humanospace](https://humanospace.com), agencia de diseño y desarrollo web en Otavalo, Ecuador.

## Vista local

En Windows con Node.js 22 o posterior, ejecuta `npm ci` y después `npm start`. Abre [la portada local](http://127.0.0.1:4173/). El servidor de vista previa solo sirve archivos estáticos y no envía correos.

## Publicación

Cada cambio entra por un pull request. Al fusionarlo en `main`, GitHub Actions (`.github/workflows/sitio.yml`) ejecuta las pruebas y copia la carpeta `site/` como raíz de la rama `production`. Hostinger (hPanel → humanospace.com → Avanzado → GIT) despliega esa rama en `public_html/` (PHP 8.3 con la función de correo). No subas archivos a mano: se sobrescriben en el siguiente despliegue.

La portada, las páginas de servicios y los dos formularios de cotización envían consultas a `soporte@humanospace.com`. El servidor acepta solicitudes de `https://humanospace.com` y `https://www.humanospace.com`. El botón de WhatsApp abre la conversación por separado. Las compras siguen en modo de demostración.

## Pruebas y generación

- `npm test` comprueba las páginas generadas.
- `node --test tests/seo.cjs` verifica la respuesta 404, los metadatos, las imágenes adaptables y el mapa del sitio. Incluye `site/.htaccess` al publicar para servir la página personalizada en Hostinger.
- `node --test tests/contact.cjs` verifica los formularios en Chrome con un servidor PHP local y correo simulado. Requiere `php` en el PATH o la variable `PHP_BINARY` con la ruta al ejecutable.
- `npm run build` regenera las páginas desde los generadores y los diccionarios de traducción. Requiere los insumos locales `reference.html` y `cache/`, excluidos del repositorio. Los cambios directos a los HTML se sobrescriben al regenerar.
