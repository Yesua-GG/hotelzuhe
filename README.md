# Proyecto Web SEO - Hotel Zuhe Paipa (Astro)

## Cómo ejecutar en local
1. Asegúrate de tener instalado Node.js (v18 o superior).
2. Abre una terminal en esta carpeta y ejecuta:
   ```bash
   npm install
   npm run dev
   ```
3. Abre `http://localhost:4321` en tu navegador.

## Qué debes reemplazar antes de subir a producción
1. Abre `src/data/hotel.ts` y actualiza:
   - `cloudbedsBookingUrl`: Pon la URL real del motor de reservas de Cloudbeds del hotel (o `https://reservas.hotelzuhe.com`).
   - `whatsapp` y `telefono`: Pon el número real de recepción.
   - `rnt`: Pon el Registro Nacional de Turismo real.
   - `cloudbedsRoomTypeId`: Reemplaza `ID_ESTANDAR`, `ID_SUPERIOR`, `ID_SUITE` por los IDs reales de cada categoría en Cloudbeds.
2. Reemplaza las URLs de imágenes de ejemplo por las fotografías reales en formato `.webp` del hotel.
