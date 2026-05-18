const GroqWhisperService = require('../services/whisperService.js');
const MedicalCorrectionService = require('../services/medicalCorrectionService');
const TextCleaningService = require('../services/textCleaningService');
const { cleanupFile } = require('../utils/fileHandler');

const whisperService = new GroqWhisperService();

exports.transcribeAudio = async (req, res) => {
  try {

    if (!req.file) {
      return res.status(400).json({
        error: 'No audio file provided. Please upload an audio file or use microphone recording.',
        success: false
      });
    }
    
    console.log(`📁 Processing file: ${req.file.originalname}`);
    console.log(`📊 File size: ${(req.file.size / 1024).toFixed(2)} KB`);
    console.log(`🎯 Source: ${req.body.source === 'mic' ? 'Microphone Recording' : 'File Upload'}`);
    

    const transcription = await whisperService.transcribe(req.file.path);
    
    if (!transcription.success) {
      cleanupFile(req.file.path);
      return res.status(500).json({
        error: transcription.error || 'Transcription failed',
        success: false
      });
    }
    
    const rawText = transcription.text;
    console.log(`📝 Raw transcription: "${rawText.substring(0, 100)}..."`);
    

    const cleanedText = TextCleaningService.clean(rawText);
    

    const correctedText = MedicalCorrectionService.correctMedicalTerms(cleanedText);
    

    const conditions = MedicalCorrectionService.extractMedicalConditions(correctedText);
    

    const confidence = MedicalCorrectionService.determineConfidence(rawText, correctedText);
    

    const correctionsCount = MedicalCorrectionService.countCorrections(rawText, correctedText);
    
    cleanupFile(req.file.path);
    

    res.json({
      transcript: correctedText,
      conditions: conditions,
      confidence: confidence,
      metadata: {
        rawText: rawText,
        correctionsMade: correctionsCount,
        processingTime: new Date().toISOString(),
        provider: transcription.provider || 'groq',
        mockMode: transcription.mock || false,
        source: req.body.source === 'mic' ? 'microphone' : 'file_upload',
        fileInfo: {
          originalName: req.file.originalname,
          size: req.file.size,
          duration: req.body.duration || null
        }
      },
      success: true
    });
    
  } catch (error) {
    console.error('❌ Transcription error:', error);
    
    if (req.file && req.file.path) {
      cleanupFile(req.file.path);
    }
    
    res.status(500).json({
      error: error.message || 'Internal server error during transcription',
      success: false
    });
  }
};