const path = require('path');
const express = require('express');

const app = express();

app.get('/', (_req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/health', (_req, res) => {
    res.json({ message: 'If you see this, your app is running well!' });
});

const port = Number(process.env.app_port || process.env.PORT || 3000);
app.listen(port, '0.0.0.0', () => {
    console.log(`Node.js sample listening on 0.0.0.0:${port}`);
});
