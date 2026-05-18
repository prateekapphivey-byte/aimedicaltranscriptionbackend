const FormData = require('form-data');
const fs = require('fs');
const axios = require('axios');

async function testTranscription() {
  console.log('🧪 Testing Transcription API...\n');
  
  const formData = new FormData();
  const audioFile = process.argv[2];
  
  if (!audioFile) {
    console.log('❌ Please provide audio file path:');
    console.log('   node test-transcription.js "path/to/audio.mp3"');
    return;
  }
  
  if (!fs.existsSync(audioFile)) {
    console.log(`❌ File not found: ${audioFile}`);
    return;
  }
  
  console.log(`📁 Using file: ${audioFile}`);
  console.log(`📊 File size: ${(fs.statSync(audioFile).size / 1024).toFixed(2)} KB`);
  console.log('📡 Sending to API...\n');
  
  formData.append('audio', fs.createReadStream(audioFile));
  
  try {
    const response = await axios.post('http://localhost:5000/api/transcribe', formData, {
      headers: {
        ...formData.getHeaders(),
        'Content-Type': 'multipart/form-data'
      },
      timeout: 60000
    });
    
    console.log('✅ SUCCESS!\n');
    console.log('📝 Transcript:');
    console.log(response.data.transcript);
    console.log('\n🏥 Detected Conditions:', response.data.conditions);
    console.log('\n📊 Confidence:', response.data.confidence);
    console.log('\n📈 Metadata:');
    console.log(`   - Provider: ${response.data.metadata.provider}`);
    console.log(`   - Corrections: ${response.data.metadata.correctionsMade}`);
    console.log(`   - Time: ${response.data.metadata.processingTime}`);
    
  } catch (error) {
    console.error('❌ ERROR:', error.response?.data?.error || error.message);
  }
}

testTranscription();