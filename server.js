const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Set up routes for the different pages
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/self-assessment', (req, res) => {
    res.sendFile(path.join(__dirname, 'self-assessment.html'));
});

app.get('/relaxation-tools', (req, res) => {
    res.sendFile(path.join(__dirname, 'relaxation-tools.html'));
});

app.get('/meditation-zone', (req, res) => {
    res.sendFile(path.join(__dirname, 'meditation-zone.html'));
});

app.get('/notifications', (req, res) => {
    res.sendFile(path.join(__dirname, 'notifications.html'));
});

app.get('/chatbot', (req, res) => {
    res.sendFile(path.join(__dirname, 'chatbot.html'));
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
