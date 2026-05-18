
const medicalTerms = {
  
  'diabities': 'diabetes',
  'diabetis': 'diabetes',
  'diabeties': 'diabetes',
  'hypertansion': 'hypertension',
  'hyper tension': 'hypertension',
  'hipertension': 'hypertension',
  'colestrol': 'cholesterol',
  'cholestrol': 'cholesterol',
  'colesterol': 'cholesterol',
  'thyriod': 'thyroid',
  'thyriodism': 'thyroidism',
  'asthama': 'asthma',
  'bronkitis': 'bronchitis',
  'bronchitits': 'bronchitis',
  'artheritis': 'arthritis',
  'arthriris': 'arthritis',
  'migrane': 'migraine',
  'depresion': 'depression',
  'depresson': 'depression',
  'anziety': 'anxiety',
  'neumonia': 'pneumonia',
  'gastritus': 'gastritis',
  'ulser': 'ulcer',
  'infeksion': 'infection',
  'prescripion': 'prescription',
  'medicaton': 'medication',
  'symtoms': 'symptoms',
  'symptons': 'symptoms',
  'dianosis': 'diagnosis',
  'tretment': 'treatment',
  'theraphy': 'therapy',
  'surgury': 'surgery',
  'feaver': 'fever',
  'couph': 'cough',
  'colde': 'cold'
};

// Complete medical conditions list
const medicalConditions = [
  'diabetes', 'hypertension', 'asthma', 'bronchitis', 'arthritis',
  'migraine', 'depression', 'anxiety', 'pneumonia', 'gastritis',
  'ulcer', 'infection', 'thyroid', 'cholesterol', 'allergy',
  'fever', 'cough', 'cold', 'flu', 'cancer', 'tumor', 'stroke',
  'heart attack', 'kidney disease', 'liver disease', 'hepatitis',
  'tuberculosis', 'malaria', 'dengue', 'typhoid', 'cholera',
  'covid', 'pneumonia', 'bronchitis', 'asthma', 'allergy'
];

class MedicalCorrectionService {
 
  static correctMedicalTerms(text) {
    let correctedText = text;
    const words = text.split(/(\s+|[.,!?;:])/);
    
    for (let i = 0; i < words.length; i++) {
      const word = words[i].toLowerCase();
      if (medicalTerms[word]) {
        const originalWord = words[i];
        const correctedWord = medicalTerms[word];
        
       
        if (originalWord[0] === originalWord[0].toUpperCase()) {
          words[i] = correctedWord.charAt(0).toUpperCase() + correctedWord.slice(1);
        } else {
          words[i] = correctedWord;
        }
      }
    }
    
    correctedText = words.join('');
    return correctedText;
  }
  
  
  static extractMedicalConditions(text) {
    const foundConditions = new Set();
    const lowerText = text.toLowerCase();
    
    for (const condition of medicalConditions) {
     
      const regex = new RegExp(`\\b${condition.replace(' ', '\\s')}\\b`, 'gi');
      if (regex.test(lowerText)) {
        foundConditions.add(condition.toLowerCase());
      }
    }
    
    return Array.from(foundConditions);
  }
  
  static determineConfidence(originalText, correctedText) {
    const corrections = this.countCorrections(originalText, correctedText);
    const conditionsCount = this.extractMedicalConditions(correctedText).length;
    const wordCount = correctedText.split(' ').length;
    
    if (corrections === 0 && conditionsCount > 0 && wordCount > 10) {
      return 'high';
    } else if (corrections <= 3 && conditionsCount > 0) {
      return 'medium';
    } else if (wordCount < 5) {
      return 'low';
    } else {
      return 'low';
    }
  }
  
  
  static countCorrections(original, corrected) {
    let count = 0;
    const originalWords = original.toLowerCase().split(/\s+/);
    const correctedWords = corrected.toLowerCase().split(/\s+/);
    
    for (let i = 0; i < Math.min(originalWords.length, correctedWords.length); i++) {
      if (originalWords[i] !== correctedWords[i] && medicalTerms[originalWords[i]]) {
        count++;
      }
    }
    return count;
  }
}

module.exports = MedicalCorrectionService;