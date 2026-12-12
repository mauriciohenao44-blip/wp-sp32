const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Verificación GET
app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode && token === '3711') {
    res.status(200).type('text/plain').send(challenge);
  } else {
    res.sendStatus(403);
  }
});

// Recepción POST
app.post('/webhook', (req, res) => {
  console.log('Evento recibido:', JSON.stringify(req.body, null, 2));
  res.sendStatus(200);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(Servidor escuchando en puerto ${PORT});
});
