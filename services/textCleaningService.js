class TextCleaningService {
 
  static removeFillers(text) {
    const fillerWords = [
      'um', 'uh', 'ah', 'er', 'hmm', 'mm', 'uhh',
      'like', 'you know', 'actually', 'basically', 
      'literally', 'so', 'well', 'just', 'sort of',
      'kind of', 'i mean', 'you see', 'right'
    ];
    
    let cleanedText = text;
    
    fillerWords.forEach(filler => {
      const regex = new RegExp(`\\b${filler}\\b`, 'gi');
      cleanedText = cleanedText.replace(regex, '');
    });
    
    
    cleanedText = cleanedText.replace(/\s+/g, ' ').trim();
    
    return cleanedText;
  }
  
  
  static capitalizeSentences(text) {
    let capitalized = text.replace(/([.!?]\s+)([a-z])/g, (match, p1, p2) => {
      return p1 + p2.toUpperCase();
    });
    
  
    if (capitalized.length > 0) {
      capitalized = capitalized.charAt(0).toUpperCase() + capitalized.slice(1);
    }
    
    return capitalized;
  }
  
  
  static fixPunctuation(text) {
    let fixed = text;
    
  
    fixed = fixed.replace(/\s+([.!?,;:])/g, '$1');
    
  
    fixed = fixed.replace(/([.!?,;:])([a-zA-Z0-9])/g, '$1 $2');
    
  
    fixed = fixed.replace(/([.!?]){2,}/g, '$1');
    
      if (!fixed.match(/[.!?]$/)) {
      fixed += '.';
    }
    
    return fixed;
  }
  
 
  static removeRepeatedWords(text) {
    const words = text.split(/\s+/);
    const cleaned = [];
    
    for (let i = 0; i < words.length; i++) {
      if (i === 0 || words[i].toLowerCase() !== words[i-1].toLowerCase()) {
        cleaned.push(words[i]);
      }
    }
    
    return cleaned.join(' ');
  }
  
  
  static clean(text) {
    if (!text || text.trim().length === 0) {
      return '';
    }
    
    let cleaned = text;
    
    
    cleaned = this.removeFillers(cleaned);
    

    cleaned = this.removeRepeatedWords(cleaned);
    
    
    cleaned = this.fixPunctuation(cleaned);

    cleaned = this.capitalizeSentences(cleaned);
    
    return cleaned;
  }
}

module.exports = TextCleaningService;