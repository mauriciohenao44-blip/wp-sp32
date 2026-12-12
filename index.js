 const body = req.body;

  if (body.object === 'page' && body.entry && body.entry[0].changes) {
    const value = body.entry[0].changes[0].value;
    if (value.messages) {
      const message = value.messages[0];
      console.log('Nuevo mensaje recibido:', JSON.stringify(message, null, 2));

      // Aquí identificamos si es texto o imagen
      if (message.type === 'image') {
        console.log('Es una foto. Listo para verificar el pago.');
        // Aquí agregarás el aviso a tu ESP32
      }
    }
  }

  res.status(200).send('EVENT_RECEIVED');
});
