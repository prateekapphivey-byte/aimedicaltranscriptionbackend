const multer = require('multer');
const path = require('path');
const fs = require('fs');


const uploadDir = path.join(__dirname, '../uploads');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    
    const source = req.body.source === 'mic' ? 'mic_' : 'upload_';
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname) || '.mp3';
    cb(null, source + uniqueSuffix + ext);
  }
});


const fileFilter = (req, file, cb) => {
  const allowedMimes = [
    'audio/mpeg', 
    'audio/wav',  
    'audio/mp4',   
    'audio/x-m4a',  
    'audio/mp3',    
    'audio/webm'    
  ];
  
  const allowedExts = ['.mp3', '.wav', '.m4a', '.mp4', '.webm'];
  const ext = path.extname(file.originalname).toLowerCase();
  
  if (allowedMimes.includes(file.mimetype) || allowedExts.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only audio files are allowed.'), false);
  }
};


const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE) || 25 * 1024 * 1024, 
    files: 1
  }
});


const cleanupFile = (filePath) => {
  if (filePath && fs.existsSync(filePath)) {
    fs.unlink(filePath, (err) => {
      if (err) {
        console.error('Error deleting file:', err);
      } else {
        console.log('🧹 File cleaned up:', path.basename(filePath));
      }
    });
  }
};

module.exports = { upload, cleanupFile };