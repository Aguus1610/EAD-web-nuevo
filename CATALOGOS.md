# Catálogos PALFINGER en EAD

Las piezas de difusión están en marketing/palfinger-2026. Las imágenes para redes y el PDF con enlaces de WhatsApp quedan fuera del sitio público.

El sitio Astro incorpora la sección en Productos y Servicios. Inicio y el pie enlazan a Productos. Las fichas de servicio enlazan a las dos familias. El número junto al enlace de cada producto es la página del archivo PDF, que puede incluir dos páginas impresas. Algunos visores móviles ignoran el salto de página.

Los PDF se guardan en recursos/palfinger en partes de 8 MB. npm run dev y npm run build los reconstruyen en public/catalogos/palfinger junto con las imágenes y verifican su SHA-256. Para cambiar un PDF, sustituí sus partes con split -b 8000000 -d y actualizá el hash en scripts/catalogos.mjs. El contenido está en src/data/palfinger.ts y la presentación en src/components/sections/PalfingerCatalogs.astro. Para actualizar la edición, revisar páginas, imágenes, pesos y límites individuales en scripts/check-build.mjs. Los PDF se solicitan solo al abrir o descargar. El presupuesto del resto del sitio se mantiene en 10 MB.

Para probar el sitio completo con Node 22.12 o posterior, ejecutá npm ci y npm run dev. La ruta es http://localhost:4321/EAD-web-nuevo/. Para validar, instalá Chromium con npx playwright install chromium y ejecutá npm run quality.

El flujo original de GitHub Pages despliega la rama main después de las pruebas. No subas node_modules ni dist al repositorio.
