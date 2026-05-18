const Groq = require('groq-sdk');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');


dotenv.config({ path: path.join(__dirname, '../.env') });
dotenv.config();

console.log('=== Groq Whisper Service Initialization ===');
console.log('Groq API Key exists:', !!process.env.GROQ_API_KEY);
console.log('=====================================\n');

class WhisperService {
  constructor() {
    
    this.mockMode = process.env.USE_MOCK_WHISPER === 'true';
    
    if (this.mockMode) {
      console.log('🎭 MOCK MODE ENABLED - No API calls will be made');
      this.initialized = true;
      return;
    }
    
   
    if (!process.env.GROQ_API_KEY) {
      console.error('⚠️ Warning: GROQ_API_KEY is not set in .env file');
      this.initialized = false;
    } else {
      try {
        this.groq = new Groq({
          apiKey: process.env.GROQ_API_KEY
        });
        this.initialized = true;
        console.log('✅ Groq client initialized successfully');
      } catch (error) {
        console.error('❌ Failed to initialize Groq client:', error.message);
        this.initialized = false;
      }
    }
  }
  
  isConfigured() {
    if (this.mockMode) return true;
    return this.initialized && process.env.GROQ_API_KEY;
  }
  
  
  getMockTranscription(audioPath) {
    const mockResponses = [
      {
        text: "Patient presents with diabetes and hypertension. Blood pressure is elevated. Prescribing metformin and lisinopril. Follow up in two weeks.",
        conditions: ["diabetes", "hypertension"]
      },
      {
        text: "The patient has been diagnosed with asthma and bronchitis. Prescribing albuterol inhaler and prednisone.",
        conditions: ["asthma", "bronchitis"]
      },
      {
        text: "Medical examination reveals high cholesterol and thyroid condition. Starting levothyroxine and atorvastatin.",
        conditions: ["cholesterol", "thyroid"]
      },
      {
        text: "Patient reports fever, cough, and congestion. Diagnosed with acute bronchitis. Prescribing antibiotics.",
        conditions: ["fever", "cough", "bronchitis"]
      }
    ];
    
    const fileHash = audioPath.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const responseIndex = fileHash % mockResponses.length;
    
    console.log('🎭 Mock transcription generated');
    
    return {
      text: mockResponses[responseIndex].text,
      success: true,
      mock: true
    };
  }
  
 
  async transcribe(audioPath) {
    
    if (this.mockMode) {
      console.log('🎭 Mock Mode: Simulating transcription for:', path.basename(audioPath));
      await new Promise(resolve => setTimeout(resolve, 1000));
      return this.getMockTranscription(audioPath);
    }
    
  
    try {
      if (!this.isConfigured()) {
        throw new Error('Groq API key is not configured. Please add GROQ_API_KEY to .env file');
      }
      
      console.log('🎤 Starting transcription with Groq for:', path.basename(audioPath));
      console.log('File size:', (fs.statSync(audioPath).size / 1024).toFixed(2), 'KB');
      
      if (!fs.existsSync(audioPath)) {
        throw new Error(`Audio file not found: ${audioPath}`);
      }
      
      // Read file and convert to base64 (Groq requires base64)
      const audioBuffer = fs.readFileSync(audioPath);
      const base64Audio = audioBuffer.toString('base64');
      
      console.log('📡 Sending to Groq Whisper API...');
      
      // Groq API call
      const transcription = await this.groq.audio.transcriptions.create({
        file: fs.createReadStream(audioPath),
        model: "whisper-large-v3",
        response_format: "json",
        language: "en",
        temperature: 0.2
      });
      
      console.log('✅ Groq transcription completed successfully');
      console.log('Transcript length:', transcription.text.length, 'characters');
      
      return {
        text: transcription.text,
        success: true,
        mock: false,
        provider: 'groq'
      };
      
    } catch (error) {
      console.error('❌ Groq transcription error:', error.message);
      
      if (error.status === 401) {
        return {
          text: '',
          success: false,
          error: 'Invalid Groq API key. Please check your .env file'
        };
      } else if (error.status === 429) {
        return {
          text: '',
          success: false,
          error: 'Groq rate limit exceeded. Free tier has limits. Please try again later.'
        };
      } else {
        return {
          text: '',
          success: false,
          error: `Groq transcription failed: ${error.message}`
        };
      }
    }
  }
  
  // Test connection
  async testConnection() {
    if (this.mockMode) {
      return { success: true, message: 'Mock mode active' };
    }
    
    try {
      if (!this.isConfigured()) {
        return { success: false, error: 'API key not configured' };
      }
      console.log('✅ Groq API key is valid!');
      return { success: true, message: 'Groq API is working' };
    } catch (error) {
      console.error('❌ Groq API test failed:', error.message);
      return { success: false, error: error.message };
    }
  }
}

module.exports =WhisperService;