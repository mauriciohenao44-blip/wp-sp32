const express = require('express');
const axios = require('axios');

const app = express();
app.use(express.json());

const VERIFY_TOKEN = process.env.VERIFY_TOKEN || '3711';

// Verificación del webhook por parte de Meta
app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    return res.status(200).type('text/plain').send(challenge);
  }
  return res.sendStatus(403);
});

// Recepción de eventos de WhatsApp Cloud API
app.post('/webhook', async (req, res) => {
  console.log('Webhook recibido:', JSON.stringify(req.body));

  // Responde 200 de inmediato para evitar reintentos de Meta
  res.sendStatus(200);

  const body = req.body;

  if (
    body?.object === 'whatsapp_business_account' &&
    Array.isArray(body.entry) &&
    body.entry[0]?.changes?.[0]?.value
  ) {
    const value = body.entry[0].changes[0].value;

    if (Array.isArray(value.messages) && value.messages.length > 0) {
      const message = value.messages[0];

      if (message.type === 'image') {
        try {
          // Aquí iría tu OCR y validación usando message.image.id
          console.log('Imagen recibida, media ID:', message.image?.id);
        } catch (err) {
          console.error('Error procesando imagen:', err.message);
        }
      }
    }
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
