const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB Connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Routes
const designRoutes = require('./routes/designRoutes');
app.use('/api/designs', designRoutes);

app.get('/', (req, res) => {
    res.send('Design Studio API is running');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
