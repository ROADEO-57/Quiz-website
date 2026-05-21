const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const userRoutes = require('./routes/users');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(userRoutes);

// Serve frontend files from the correct src directory
app.use(express.static(path.join(__dirname, '../mini/src')));
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../mini/src', 'lmj.html'));
});

const Feedback = require('./models/Feedback');

app.post('/api/feedback', async (req, res) => {
    try {
        const { email, message } = req.body;
        const feedback = new Feedback({ email, message });
        await feedback.save();
        res.status(201).json({ message: "Feedback received" });
    } catch (err) {
        res.status(500).json({ message: "Error saving feedback" });
    }
});

mongoose.connect('mongodb://localhost:27017/kindnessApp', { })
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));

const PORT = process.env.PORT || 6711;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));





