const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');


dotenv.config();


const transcriptionRoutes = require('./routes/transcriptionRoutes');

const app = express();
const PORT = process.env.PORT || 5000;


const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}


app.use(cors({
  origin: 'http://localhost:3000', 
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


app.use('/api', transcriptionRoutes);


app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    message: 'Medical Transcription API is running'
  });
});


app.use((req, res) => {
  res.status(404).json({ 
    error: 'Route not found',
    success: false 
  });
});


app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
    success: false
  });
});


app.listen(PORT, () => {
  console.log(`
  🚀 Medical Transcription Backend Server
  📡 Running on: http://localhost:${PORT}
  🎤 Transcription endpoint: http://localhost:${PORT}/api/transcribe
  ❤️  Health check: http://localhost:${PORT}/api/health
  `);
});