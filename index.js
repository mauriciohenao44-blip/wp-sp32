const express = require('express');
const aplicacion = express();

aplicacion.use(express.json());

aplicacion.get('/webhook', (req, res) => {
  const modo = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const desafio = req.query['hub.challenge'];

  if (modo && token === '3711') {
    res.status(200).type('text/plain').send(desafio);
  } else {
    res.sendStatus(403);
  }
});

aplicacion.post('/webhook', (req, res) => {
  const body = req.body;

  if (body.object === 'page' && body.entry && body.entry[0].changes) {
    const value = body.entry[0].changes[0].value;
    if (value.messages) {
      const message = value.messages[0];
      if (message.type === 'image') {
        console.log('Es una foto. Listo para verificar el pago.');
      }
    }
  }

  res.status(200).send('EVENTO_RECIBIDO');
});

aplicacion.listen(3000, '0.0.0.0', () => {
  console.log('Servidor escuchando');
});
