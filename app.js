const express = require('express');
const cors = require('cors');
const profileRoutes = require('./routes/profiles');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/profiles', profileRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'GitHub Profile Analyzer API is running!' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
