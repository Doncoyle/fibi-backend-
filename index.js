const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');
const projectRoutes = require('./routes/projectRoutes');

// Initialize App and DB
const app = express();
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/projects', projectRoutes);

app.get('/', (req, res) => {
    res.send("FIBI API is running securely...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server on port ${PORT}`));
const { errorHandler } = require('./middleware/errorMiddleware');

// This must be the very last middleware
app.use(errorHandler);