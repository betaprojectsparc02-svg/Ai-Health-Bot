/**
 * Phonetic name & term transliterater/translator for Indian languages.
 * Supports English -> Telugu, Hindi, Tamil, and Kannada.
 */

// A high-accuracy dictionary for common names, villages, cities, and brands
const termDictionary: Record<string, Record<string, string>> = {
  // Names
  john: { te: 'జాన్', hi: 'जॉन', ta: 'ஜான்', kn: 'ಜಾನ್' },
  prasad: { te: 'ప్రసాద్', hi: 'प्रसाद', ta: 'பிரசாத்', kn: 'ಪ್ರಸಾದ್' },
  ram: { te: 'రామ్', hi: 'राम', ta: 'ராம்', kn: 'ರಾಮ್' },
  krishna: { te: 'కృష్ణ', hi: 'कृष्णा', ta: 'கிருஷ்ணா', kn: 'ಕೃಷ್ಣ' },
  sita: { te: 'సీత', hi: 'सीता', ta: 'சீதா', kn: 'ಸೀತಾ' },
  hari: { te: 'హరి', hi: 'हरि', ta: 'ஹரி', kn: 'ಹರಿ' },
  ravi: { te: 'రవి', hi: 'रवि', ta: 'ரவி', kn: 'ರವಿ' },
  anitha: { te: 'అనిత', hi: 'अनीता', ta: 'அனிதா', kn: 'ಅನಿತಾ' },
  swetha: { te: 'శ్వేత', hi: 'श्वेता', ta: 'ஸ்வேதா', kn: 'ಶ್ವೇತಾ' },
  srinivasa: { te: 'శ్రీనివాస', hi: 'श्रीनिवास', ta: 'ஸ்ரீனிவாசா', kn: 'ಶ್ರೀನಿವಾಸ' },
  rao: { te: 'రావు', hi: 'राव', ta: 'ராவ்', kn: 'ರಾವ್' },
  reddy: { te: 'రెడ్డి', hi: 'रेड्डी', ta: 'ரெட்டி', kn: 'ರೆಡ್ಡಿ' },
  kumar: { te: 'కుమార్', hi: 'कुमार', ta: 'குமார்', kn: 'ಕುಮಾರ್' },
  sharma: { te: 'శర్మ', hi: 'शर्मा', ta: 'சர்மா', kn: 'ಶರ್ಮಾ' },
  singh: { te: 'సింగ్', hi: 'सिंह', ta: 'சிங்', kn: 'ಸಿಂಗ್' },
  patel: { te: 'పటేల్', hi: 'पटेल', ta: 'படேல்', kn: 'ಪಟೇಲ್' },
  devi: { te: 'దేవి', hi: 'देवी', ta: 'தேவி', kn: 'ದೇವಿ' },
  yadav: { te: 'యాదవ్', hi: 'यादव', ta: 'யாதவ்', kn: 'ಯಾದವ್' },

  // Villages & Cities
  kadapa: { te: 'కడప', hi: 'कडपा', ta: 'கடப்பா', kn: 'ಕಡಪ' },
  yerraguntla: { te: 'యర్రగుంట్ల', hi: 'यैरगुंटला', ta: 'எர்ரகுண்ட்லா', kn: 'ಯರಗುಂಟ್ಲ' },
  muddanur: { te: 'ముద్దనూరు', hi: 'मुद्दनूर', ta: 'முத்தனூர்', kn: 'ಮುದ್ದನೂರು' },
  vempalli: { te: 'వేంపల్లి', hi: 'वेमपल्ली', ta: 'வெம்பள்ளி', kn: 'ವೇಂಪಲ್ಲಿ' },
  pulivendula: { te: 'పులివెందుల', hi: 'पुलीवेंदुला', ta: 'புலிவெந்துலா', kn: 'ಪುಲಿವೆಂದುಲ' },
  proddatur: { te: 'ప్రొద్దుటూరు', hi: 'प्रोद्दतूर', ta: 'புரோத்ததூர்', kn: 'ಪ್ರೋದ್ದತೂರು' },
  kamanur: { te: 'కమలూరు', hi: 'कमनूर', ta: 'கமனூர்', kn: 'ಕಮನೂರು' },
  nandyal: { te: 'నంద్యాల', hi: 'नंद्याल', ta: 'நந்தியால்', kn: 'ನಂದ್ಯಾಲ್' },

  // Private Brands & Names
  apollo: { te: 'అపోలో', hi: 'अपोलो', ta: 'அப்போலோ', kn: 'ಅಪೋಲೋ' },
  kims: { te: 'కిమ్స్', hi: 'किम्स', ta: 'கிம்ஸ்', kn: 'ಕಿಮ್ಸ್' },
  sri: { te: 'శ్రీ', hi: 'श्री', ta: 'ஸ்ரீ', kn: 'ಶ್ರೀ' },
  sai: { te: 'సాయి', hi: 'साईं', ta: 'சாய்', kn: 'ಸಾಯಿ' },
  krupa: { te: 'కృప', hi: 'कृपा', ta: 'கிருபா', kn: 'ಕೃಪಾ' },
  deepthi: { te: 'దీప్తి', hi: 'दीप्ति', ta: 'தீப்தி', kn: 'ದೀಪ್ತಿ' },
  children: { te: 'చిల్డ్రన్', hi: 'चिल्ड्रेन', ta: 'குழந்தைகள்', kn: 'ಚಿಲ್ಡ್ರನ್' },
  siri: { te: 'సిరి', hi: 'सिरी', ta: 'சிரி', kn: 'ಸಿರಿ' },
  madan: { te: 'మదన్', hi: 'मदन', ta: 'மதன்', kn: 'ಮದನ್' },
  multi: { te: 'మల్టీ', hi: 'मल्टी', ta: 'பல்நோக்கு', kn: 'ಮಲ್ಟಿ' },
  speciality: { te: 'స్పెషాలిటీ', hi: 'स्पेशलिटी', ta: 'சிறப்பு', kn: 'ಸ್ಪೆಷಾಲಿಟಿ' },
  shree: { te: 'శ్రీ', hi: 'श्री', ta: 'ஸ்ரீ', kn: 'ಶ್ರೀ' },
  padmavathi: { te: 'పద్మావతి', hi: 'पद्मावती', ta: 'பத்மாவதி', kn: 'ಪದ್ಮಾವತಿ' },

  // Common Address Landmarks
  road: { te: 'రోడ్డు', hi: 'रोड', ta: 'சாலை', kn: 'ರಸ್ತೆ' },
  street: { te: 'వీధి', hi: 'मार्ग', ta: 'தெரு', kn: 'ಬೀದಿ' },
  near: { te: 'దగ్గర', hi: 'के पास', ta: 'அருகில்', kn: 'ಹತ್ತಿರ' },
  office: { te: 'ఆఫీస్', hi: 'कार्यालय', ta: 'அலுவலகம்', kn: 'ಕಚೇರಿ' },
  station: { te: 'స్టేషన్', hi: 'स्टेशन', ta: 'நிலையம்', kn: 'ನಿಲ್ದಾಣ' },
  bazar: { te: 'బజార్', hi: 'बाजार', ta: 'பஜார்', kn: 'ಬಜಾರ್' },
  nagar: { te: 'నగర్', hi: 'नगर', ta: 'நகர்', kn: 'ನಗರ' },
  ggh: { te: 'జి.జి.హెచ్', hi: 'जीजीएच', ta: 'ஜிஜிஹெச்', kn: 'ಜಿಜಿಎಚ್' },
  rto: { te: 'ఆర్.టి.ఓ', hi: 'आरटीओ', ta: 'ஆர்டிஓ', kn: 'ಆರ್‌ಟಿಒ' },
  andhra: { te: 'ఆంధ్ర', hi: 'आंध्र', ta: 'ஆந்திர', kn: 'ಆಂಧ್ರ' },
  pradesh: { te: 'ప్రదేశ్', hi: 'प्रदेश', ta: 'பிரதேசம்', kn: 'ಪ್ರದೇಶ' },
  india: { te: 'భారతదేశం', hi: 'भारत', ta: 'இந்தியா', kn: 'ಭಾರತ' },

  // Specialties & Clinical Terms (Fallbacks if needed)
  general: { te: 'జనరల్', hi: 'सामान्य', ta: 'பொது', kn: 'ಸಾಮಾನ್ಯ' },
  medicine: { te: 'మెడిసిన్', hi: 'चिकित्सा', ta: 'மருத்துவம்', kn: 'ಔಷಧ' },
  maternity: { te: 'ప్రసూతి', hi: 'प्रसूति', ta: 'மகப்பேறு', kn: 'ಹೆರಿಗೆ' },
  emergency: { te: 'అత్యవసర', hi: 'आपातकालीन', ta: 'அவசர', kn: 'ತುರ್ತು' },
  pediatrics: { te: 'పిల్లల వైద్యం', hi: 'बाल चिकित्सा', ta: 'குழந்தை மருத்துவம்', kn: 'ಮಕ್ಕಳ ಚಿಕಿತ್ಸೆ' },
  orthopedics: { te: 'ఎముకల వైద్యం', hi: 'अस्थि रोग विज्ञान', ta: 'எலும்பு மருத்துவம்', kn: 'ಅಸ್ಥಿ ಚಿಕಿತ್ಸೆ' },
  first: { te: 'ప్రథమ', hi: 'प्राथमिक', ta: 'முதல்', kn: 'ಪ್ರಥಮ' },
  aid: { te: 'చికిత్స', hi: 'उपचार', ta: 'உதவி', kn: 'ಚಿಕಿತ್ಸೆ' },
  care: { te: 'సంరక్షణ', hi: 'देखभाल', ta: 'சிகிச்சை', kn: 'ನಿಗಾ' }
};

// Consonant phonetic mappings
const consonants: Record<string, Record<string, string>> = {
  bh: { te: 'భ', hi: 'भ', ta: 'ப', kn: 'ಭ' },
  ch: { te: 'చ', hi: 'च', ta: 'ச', kn: 'ಚ' },
  dh: { te: 'ధ', hi: 'ध', ta: 'த', kn: 'ಧ' },
  gh: { te: 'ఘ', hi: 'घ', ta: 'க', kn: 'ಘ' },
  kh: { te: 'ఖ', hi: 'ख', ta: 'க', kn: 'ಖ' },
  ph: { te: 'ఫ', hi: 'फ', ta: 'ப', kn: 'ఫ' },
  sh: { te: 'శ', hi: 'श', ta: 'ஷ', kn: 'ಶ' },
  th: { te: 'థ', hi: 'थ', ta: 'த', kn: 'ಥ' },
  b: { te: 'బ', hi: 'ब', ta: 'ப', kn: 'ಬ' },
  c: { te: 'చ', hi: 'च', ta: 'ச', kn: 'ಚ' },
  d: { te: 'ద', hi: 'द', ta: 'த', kn: 'ದ' },
  f: { te: 'ఫ', hi: 'फ़', ta: 'ப', kn: 'ಫ' },
  g: { te: 'గ', hi: 'ग', ta: 'க', kn: 'ಗ' },
  h: { te: 'హ', hi: 'ह', ta: 'ஹ', kn: 'ಹ' },
  j: { te: 'జ', hi: 'ज', ta: 'ஜ', kn: 'ಜ' },
  k: { te: 'క', hi: 'क', ta: 'க', kn: 'ಕ' },
  l: { te: 'ల', hi: 'ल', ta: 'ல', kn: 'ಲ' },
  m: { te: 'మ', hi: 'म', ta: 'ம', kn: 'మ' },
  n: { te: 'న', hi: 'न', ta: 'ந', kn: 'ನ' },
  p: { te: 'ప', hi: 'प', ta: 'ப', kn: 'ಪ' },
  r: { te: 'ర', hi: 'र', ta: 'ர', kn: 'ರ' },
  s: { te: 'స', hi: 'स', ta: 'ஸ', kn: 'ಸ' },
  t: { te: 'త', hi: 'त', ta: 'த', kn: 'ತ' },
  v: { te: 'వ', hi: 'व', ta: 'வ', kn: 'ವ' },
  w: { te: 'వ', hi: 'व', ta: 'வ', kn: 'ವ' },
  y: { te: 'య', hi: 'य', ta: 'ய', kn: 'ಯ' },
  z: { te: 'జ', hi: 'ज़', ta: 'ஜ', kn: 'ಜ' }
};

// Initial independent vowels
const initialVowels: Record<string, Record<string, string>> = {
  aa: { te: 'ఆ', hi: 'आ', ta: 'ஆ', kn: 'ಆ' },
  ee: { te: 'ఈ', hi: 'ई', ta: 'ஈ', kn: 'ಈ' },
  oo: { te: 'ఊ', hi: 'ऊ', ta: 'ஊ', kn: 'ಊ' },
  a: { te: 'అ', hi: 'अ', ta: 'அ', kn: 'ಅ' },
  e: { te: 'ఎ', hi: 'ए', ta: 'எ', kn: 'ಎ' },
  i: { te: 'ఇ', hi: 'इ', ta: 'இ', kn: 'ಇ' },
  o: { te: 'ఒ', hi: 'ओ', ta: 'ஒ', kn: 'ಒ' },
  u: { te: 'ఉ', hi: 'उ', ta: 'உ', kn: 'ಉ' }
};

// Dependent vowel signs (matras)
const dependentVowels: Record<string, Record<string, string>> = {
  aa: { te: 'ా', hi: 'ा', ta: 'ா', kn: 'ಾ' },
  ee: { te: 'ీ', hi: 'ी', ta: 'ீ', kn: 'ೀ' },
  oo: { te: 'ూ', hi: 'ू', ta: 'ூ', kn: 'ೂ' },
  a: { te: 'ా', hi: 'ा', ta: 'ா', kn: 'ಾ' },
  e: { te: 'ే', hi: 'े', ta: 'ே', kn: 'ೇ' },
  i: { te: 'ి', hi: 'ी', ta: 'ி', kn: 'ಿ' },
  o: { te: 'ో', hi: 'ो', ta: 'ோ', kn: 'ೋ' },
  u: { te: 'ు', hi: 'ु', ta: 'ು', kn: 'ು' }
};

const virama: Record<string, string> = {
  te: '్',
  hi: '्',
  ta: '்',
  kn: '್'
};

/**
 * Transliterates a single word phonetically using dictionaries and fallback mapping.
 */
function transliterateWord(word: string, lang: 'en' | 'te' | 'hi' | 'ta' | 'kn'): string {
  if (lang === 'en') return word;

  const cleanWord = word.replace(/[,.()]/g, '').trim().toLowerCase();
  if (!cleanWord) return '';

  // 1. Check direct term dictionary lookup
  if (termDictionary[cleanWord] && termDictionary[cleanWord][lang]) {
    return termDictionary[cleanWord][lang];
  }

  // 2. Fallback rule-based phonetic engine
  let result = '';
  let i = 0;
  let lastWasConsonant = false;

  while (i < cleanWord.length) {
    const twoChars = cleanWord.substring(i, i + 2);
    const oneChar = cleanWord.charAt(i);

    if (initialVowels[twoChars] || initialVowels[oneChar]) {
      const vowelKey = initialVowels[twoChars] ? twoChars : oneChar;
      const step = vowelKey.length;

      if (i === 0) {
        result += initialVowels[vowelKey][lang] || '';
      } else {
        if (lastWasConsonant) {
          result += dependentVowels[vowelKey]?.[lang] || '';
        } else {
          result += initialVowels[vowelKey][lang] || '';
        }
      }
      lastWasConsonant = false;
      i += step;
      continue;
    }

    if (consonants[twoChars] || consonants[oneChar]) {
      const consKey = consonants[twoChars] ? twoChars : oneChar;
      const step = consKey.length;

      if (lastWasConsonant) {
        result += virama[lang] || '';
      }

      result += consonants[consKey][lang] || '';
      lastWasConsonant = true;
      i += step;
      continue;
    }

    result += oneChar;
    lastWasConsonant = false;
    i++;
  }

  if (lastWasConsonant && cleanWord.length > 2) {
    const lastChar = cleanWord.charAt(cleanWord.length - 1);
    if (['r', 'n', 'd', 's', 'm', 't', 'l'].includes(lastChar)) {
      result += virama[lang] || '';
    }
  }

  return result || word;
}

/**
 * Transliterates a full name or custom village name.
 */
export function transliterateName(name: string, lang: 'en' | 'te' | 'hi' | 'ta' | 'kn'): string {
  if (!name || !name.trim() || lang === 'en') return name;

  try {
    const parts = name.split(/\s+/);
    return parts.map(part => transliterateWord(part, lang)).join(' ');
  } catch (error) {
    console.error("Transliteration failed:", error);
    return name;
  }
}

/**
 * Handles translation of clinical keywords & translit of private entities.
 */
export function translateOrTransliterateHospital(
  name: string,
  lang: 'en' | 'te' | 'hi' | 'ta' | 'kn'
): string {
  if (!name || !name.trim() || lang === 'en') return name;

  const lowerName = name.toLowerCase();

  // Pre-translated standard hospitals for absolute accuracy
  const strictTranslations: Record<string, Record<string, string>> = {
    "government general hospital, kadapa": {
      te: "ప్రభుత్వ సర్వజన ఆసుపత్రి, కడప",
      hi: "सरकारी सामान्य अस्पताल, कडपा",
      ta: "அரசு பொது மருத்துவமனை, கடப்பா",
      kn: "ಸರ್ಕಾರಿ ಸಾಮಾನ್ಯ ಆಸ್ಪತ್ರೆ, ಕಡಪ"
    },
    "primary health centre, yerraguntla": {
      te: "ప్రభుత్వ ప్రాథమిక ఆరోగ్య కేంద్రం, యర్రగుంట్ల",
      hi: "प्राथमिक स्वास्थ्य केंद्र, यैरगुंटला",
      ta: "ஆரம்ப சுகாதார நிலையம், எர்ரகுண்ட்லா",
      kn: "ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ಕೇಂದ್ರ, ಯರಗುಂಟ್ಲ"
    },
    "community health centre, muddanur": {
      te: "ప్రభుత్వ సామాజిక ఆరోగ్య కేంద్రం, ముద్దనూరు",
      hi: "सामुदायिक स्वास्थ्य केंद्र, मुद्दनूर",
      ta: "சமூக சுகாதார நிலையம், முத்தனூர்",
      kn: "ಸಮುದಾಯ ಆರೋಗ್ಯ ಕೇಂದ್ರ, ಮುದ್ದನೂರು"
    },
    "government hospital, vempalli": {
      te: "ప్రభుత్వ ఆసుపత్రి, వేంపల్లి",
      hi: "सरकारी अस्पताल, वेमपल्ली",
      ta: "அரசு மருத்துவமனை, வெம்பள்ளி",
      kn: "ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆ, ವೇಂಪಲ್ಲಿ"
    },
    "government area hospital, pulivendula": {
      te: "ప్రభుత్వ ఏరియా ఆసుపత్రి, పులివెందుల",
      hi: "सरकारी क्षेत्र अस्पताल, पुलीवेंदुला",
      ta: "அரசு பகுதி மருத்துவமனை, புலிவெந்துலா",
      kn: "ಸರ್ಕಾರಿ ಪ್ರದೇಶ ಆಸ್ಪತ್ರೆ, ಪುಲಿವೆಂದುಲ"
    },
    "sri krishna private clinic, yerraguntla": {
      te: "శ్రీ కృష్ణ ప్రైవేట్ క్లినిక్, యర్రగుంట్ల",
      hi: "श्री कृष्णा प्राइवेट क्लिनिक, यैरगुंटला",
      ta: "ஸ்ரீ கிருஷ்ணா தனியார் கிளினிக், எர்ரகுண்ட்லா",
      kn: "ಶ್ರೀ ಕೃಷ್ಣ ಖಾಸಗಿ ಕ್ಲಿನಿಕ್, ಯರಗುಂಟ್ಲ"
    },
    "reddy emergency hospital, pulivendula": {
      te: "రెడ్డి ఎమర్జెన్సీ హాస్పిటల్ (ప్రైవేట్), పులివెందుల",
      hi: "रेड्डी आपातकालीन अस्पताल, पुलीवेंदुला",
      ta: "ரெட்டி அவசர சிகிச்சை மருத்துவமனை, புலிவெந்துலா",
      kn: "ರೆಡ್ಡಿ ತುರ್ತು ಆಸ್ಪತ್ರೆ, ಪುಲಿವೆಂದುಲ"
    },
    "padmavathi clinic, vempalli": {
      te: "పద్మావతి క్లినిక్ (ప్రైవేట్), వేంపల్లి",
      hi: "पद्मावती क्लिनिक, वेमपल्ली",
      ta: "பத்மாவதி கிளினிக், வெம்பள்ளி",
      kn: "ಪದ್ಮಾವತಿ ಕ್ಲಿನಿಕ್, ವೇಂಪಲ್ಲಿ"
    }
  };

  // 1. Direct match check
  for (const key of Object.keys(strictTranslations)) {
    if (lowerName === key || lowerName.includes(key)) {
      return strictTranslations[key][lang] || name;
    }
  }

  // 2. Synthesize translation word-by-word
  const wordTranslations: Record<string, Record<string, string>> = {
    "government general hospital": {
      te: "ప్రభుత్వ సర్వజన ఆసుపత్రి",
      hi: "सरकारी सामान्य अस्पताल",
      ta: "அரசு பொது மருத்துவமனை",
      kn: "ಸರ್ಕಾರಿ ಸಾಮಾನ್ಯ ಆಸ್ಪತ್ರೆ"
    },
    "primary health centre": {
      te: "ప్రభుత్వ ప్రాథమిక ఆరోగ్య కేంద్రం",
      hi: "प्राथमिक स्वास्थ्य केंद्र",
      ta: "ஆரம்ப சுகாதார நிலையம்",
      kn: "ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ಕೇಂದ್ರ"
    },
    "community health centre": {
      te: "ప్రభుత్వ సామాజిక ఆరోగ్య కేంద్రం",
      hi: "सामुदायिक स्वास्थ्य केंद्र",
      ta: "சமூக சுகாதார நிலையம்",
      kn: "ಸಮುದಾಯ ಆರೋಗ್ಯ ಕೇಂದ್ರ"
    },
    "government area hospital": {
      te: "ప్రభుత్వ ఏరియా ఆసుపత్రి",
      hi: "सरकारी क्षेत्र अस्पताल",
      ta: "அரசு பகுதி மருத்துவமனை",
      kn: "ಸರ್ಕಾರಿ ಪ್ರದೇಶ ಆಸ್ಪತ್ರೆ"
    },
    "government hospital": {
      te: "ప్రభుత్వ ఆసుపత్రి",
      hi: "सरकारी अस्पताल",
      ta: "அரசு மருத்துவமனை",
      kn: "ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆ"
    },
    "district hospital": {
      te: "జిల్లా ఆసుపత్రి",
      hi: "जिला अस्पताल",
      ta: "மாவட்ட மருத்துவமனை",
      kn: "ಜಿಲ್ಲಾ ಆಸ್ಪತ್ರೆ"
    },
    "general hospital": {
      te: "జనరల్ ఆసుపత్రి",
      hi: "सामान्य अस्पताल",
      ta: "பொது மருத்துவமனை",
      kn: "ಸಾಮಾನ್ಯ ಆಸ್ಪತ್ರೆ"
    },
    "private clinic": {
      te: "ప్రైవేట్ క్లినిక్",
      hi: "प्राइवेट क्लिनिक",
      ta: "தனியார் கிளினிக்",
      kn: "ಖಾಸಗಿ ಕ್ಲಿನಿಕ್"
    },
    "emergency hospital": {
      te: "అత్యవసర చికిత్స ఆసుపత్రి",
      hi: "आपातकालीन अस्पताल",
      ta: "அவசர சிகிச்சை மருத்துவமனை",
      kn: "ತುರ್ತು ಆಸ್ಪತ್ರೆ"
    }
  };

  let synthesized = name;

  // Replace compound government tags
  for (const tag of Object.keys(wordTranslations)) {
    const regex = new RegExp(tag, 'gi');
    if (regex.test(synthesized)) {
      synthesized = synthesized.replace(regex, wordTranslations[tag][lang]);
    }
  }

  // Tokenize other parts (commas, spaces) and transliterate/translate them
  const tokens = synthesized.split(/(,\s+|\s+)/);
  const processed = tokens.map(token => {
    // Skip spaces, commas, and raw Indic strings already processed
    if (token.match(/^\s+$/) || token === ',' || token === ', ') return token;
    
    // Check if word is already in Indic script
    if (token.match(/[\u0c00-\u0c7f\u0900-\u097f\u0b80-\u0bff\u0c80-\u0cff]/)) {
      return token;
    }

    const cleanToken = token.replace(/[,.()]/g, '').trim().toLowerCase();
    if (termDictionary[cleanToken]?.[lang]) {
      return termDictionary[cleanToken][lang];
    }

    // fallback to phonetic translit
    return transliterateWord(token, lang);
  });

  return processed.join('');
}

/**
 * Translates landmarks and details of address values.
 */
export function translateOrTransliterateAddress(
  address: string,
  lang: 'en' | 'te' | 'hi' | 'ta' | 'kn'
): string {
  return translateOrTransliterateHospital(address, lang);
}
