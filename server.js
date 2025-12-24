// ==============================
// Termux Fullstack App Backend
// Persistent version
// ==============================

// Modules
const express = require('express');
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const app = express();

// ------------------------------
// Middleware
// ------------------------------
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ------------------------------
// Serve frontend files
// ------------------------------
const publicPath = path.join(__dirname, 'public');
console.log('Serving static files from:', publicPath);

// Check if public folder exists
if (!fs.existsSync(publicPath)) {
    console.error('ERROR: public directory not found at:', publicPath);
    process.exit(1);
}

app.use(express.static(publicPath));

// ------------------------------
// Data storage
// ------------------------------
const dataFile = path.join(__dirname, 'data.json');
let items = [];

// Load existing items from data.json
if (fs.existsSync(dataFile)) {
    try {
        items = JSON.parse(fs.readFileSync(dataFile, 'utf-8'));
    } catch (err) {
        console.error('Error reading data.json, starting with empty array');
        items = [];
    }
} else {
    fs.writeFileSync(dataFile, JSON.stringify(items, null, 2));
}

// ------------------------------
// API Routes
// ------------------------------
app.get('/api/items', (req, res) => {
    console.log('GET /api/items');
    res.json(items);
});

app.post('/api/items', (req, res) => {
    console.log('POST /api/items:', req.body);
    const newItem = {
        id: Date.now(),
        text: req.body.text,
        date: new Date().toISOString()
    };
    items.push(newItem);

    fs.writeFileSync(dataFile, JSON.stringify(items, null, 2));
    res.json(newItem);
});

app.delete('/api/items/:id', (req, res) => {
    console.log('DELETE /api/items:', req.params.id);
    const id = parseInt(req.params.id);
    items = items.filter(item => item.id !== id);

    fs.writeFileSync(dataFile, JSON.stringify(items, null, 2));
    res.json({ message: 'Item deleted' });
});

// ------------------------------
// Explicit SPA routes (avoid Node 25+ wildcard bug)
// ------------------------------
app.get('/', (req, res) => {
    res.sendFile(path.join(publicPath, 'index.html'));
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(publicPath, 'index.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(publicPath, 'index.html'));
});

// ------------------------------
// Start server
// ------------------------------
const PORT = 5000;
app.listen(PORT, '0.0.0.0', () => {
    console.log('✅ Server running on:');
    console.log(`   http://127.0.0.1:${PORT}`);
    console.log(`   http://localhost:${PORT}`);
    console.log('📁 Serving from:', __dirname);
});
