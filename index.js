const express = require('express');
const axios = require('axios');

const app = express();
app.use(express.json());

app.get('/webhook', (req, res) => {
const mode = req.query['hub.mode'];
const token = req.query['hub.verify_token'];
const challenge = req.query['hub.challenge'];

if (mode && token === 'TU_TOKEN_DE_VERIFICACION') {
res.status(200).type('text/plain').send(challenge);
} else {
res.sendStatus(403);
}
});

app.post('/webhook', async (req, res) => {
const body = req.body;

if (body.object === 'página' && body.entry && body.entry[0].changes) {
const value = body.entry[0].changes[0].value;
if (value.messages) {
const message = value.messages[0];
if (message.type === 'image')




