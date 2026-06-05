# Impulso AI MVP

MVP de una plataforma para que negocios pequenos ingresen informacion y reciban un kit generado con IA: marca, marketing, operacion, documentos y automatizaciones.

## Abrir demo local

Abre `index.html` en el navegador. En local usa generacion demo para que puedas revisar el flujo sin API key.

## Publicar en Vercel

1. Crea una cuenta en Vercel.
2. Sube esta carpeta a un repositorio de GitHub.
3. Importa el repositorio desde Vercel.
4. Agrega estas variables de entorno:
   - `OPENAI_API_KEY`: tu clave de OpenAI.
   - `OPENAI_MODEL`: `gpt-5.4-mini` para buen balance de costo/calidad.
5. Publica el proyecto.

Cuando este publicado, el navegador llamara a `/api/generate` y la generacion demo sera reemplazada por IA real.

## Siguientes modulos recomendados

- Login y panel por cliente.
- Stripe para suscripciones.
- Base de datos para guardar kits e historial.
- Integraciones con WhatsApp Business, Google Sheets, Gmail, Make o Zapier.
- Limites por plan: creditos mensuales, exportaciones y automatizaciones activas.

## Precio sugerido

- Starter: USD $19 a $29/mes.
- Pro: USD $49 a $79/mes.
- Automatizacion: USD $149 a $299/mes.
- Setup unico opcional: USD $199 a $999 segun integraciones.
