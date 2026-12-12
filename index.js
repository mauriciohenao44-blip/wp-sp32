const express = require('express');
const app = express();
app.use(express.json());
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
app.post('/webhook', (req, res) => {
res.sendStatus(200);
});
app.listen(3000, '0.0.0.0', () => {
console.log('Servidor escuchando');
});
