const express = require('express');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static frontend
app.use(express.static('public'));

// Routes
const postRoutes = require('./Routes/post');
app.use('/api/posts', postRoutes);

// Test
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// Start
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
}); 