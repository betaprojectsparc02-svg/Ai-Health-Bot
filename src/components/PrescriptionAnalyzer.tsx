import React, { useState } from 'react';
import { Upload, FileText, Pill, Calendar, Clock, Apple, Check, ShieldAlert } from 'lucide-react';

interface PrescriptionAnalyzerProps {
  language: 'en' | 'te' | 'hi' | 'ta' | 'kn';
}

interface MedicineInfo {
  name: string;
  nameLocal?: string;
  type: string;
  dosage: string;
  dosageSchedule: { morning: number; noon: number; evening: number; night: number };
  timing: string; // before/after food
  timingLocal?: string;
  duration: string;
  durationLocal?: string;
  sideEffects: string;
  sideEffectsLocal?: string;
  foodAdvice: string;
  foodAdviceLocal?: string;
}

export const PrescriptionAnalyzer: React.FC<PrescriptionAnalyzerProps> = ({ language }) => {
  const [fileAttached, setFileAttached] = useState(false);
  const [fileName, setFileName] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [reminderSet, setReminderSet] = useState(false);
  const [reminderDate, setReminderDate] = useState('');
  const [prescriptionIndex, setPrescriptionIndex] = useState(0);

  const t = {
    en: {
      title: 'Doctor Prescription Analysis',
      subtitle: 'Upload a clear image of a doctor\'s handwritten or printed prescription to extract medicines, timing details, precautions, and dietary recommendations.',
      uploadBox: 'Click to upload or drag & drop prescription image (JPG, PNG)',
      sampleBtn: 'Load Sample Prescription',
      analyzingText: 'Processing image and running OCR analysis...',
      extractedOcr: 'Prescription OCR (Extracted Text)',
      extractedMed: 'Extracted Medications',
      dosageTitle: 'Medication Dosage Schedule',
      sideEffectsTitle: 'Precautions & Side Effects',
      foodTitle: 'Dietary & Food Recommendations',
      reminderTitle: 'Set Follow-up Visit Reminder',
      reminderBtn: 'Set Reminder',
      reminderSuccess: 'Reminder set successfully!',
      medicines: 'Medicines',
      schedule: 'Schedule',
      timing: 'Timing',
      duration: 'Duration',
      morning: 'Morning',
      noon: 'Noon',
      evening: 'Evening',
      night: 'Night',
      beforeFood: 'Before Food',
      afterFood: 'After Food',
      chooseFile: 'Choose File',
      uploadPrescription: 'Upload Prescription'
    },
    te: {
      title: 'డాక్టర్ ప్రిస్క్రిప్షన్ విశ్లేషణ',
      subtitle: 'వైద్యులు రాసిచ్చిన ప్రిస్క్రిప్షన్ ఫొటోను అప్‌లోడ్ చేసి మందులు, వాడాల్సిన వేళలు, జాగ్రత్తలు మరియు ఆహార నియమాలను తెలుసుకోండి.',
      uploadBox: 'ప్రిస్క్రిప్షన్ ఫొటోను అప్‌లోడ్ చేయడానికి ఇక్కడ క్లిక్ చేయండి (JPG, PNG)',
      sampleBtn: 'నమూనా ప్రిస్క్రిప్షన్ చూడండి',
      analyzingText: 'ఫొటోను స్కాన్ చేసి విశ్లేషిస్తున్నాము...',
      extractedOcr: 'ప్రిస్క్రిప్షన్ లోని రాత (గుర్తించిన వచనం)',
      extractedMed: 'గుర్తించబడిన మందులు',
      dosageTitle: 'మందులు వేసుకోవాల్సిన సమయ పట్టిక',
      sideEffectsTitle: 'జాగ్రత్తలు & దుష్ప్రభావాలు (Side Effects)',
      foodTitle: 'ఆహార మరియు పథ్య నియమాలు',
      reminderTitle: 'డాక్టర్ తదుపరి సందర్శన రిమైండర్',
      reminderBtn: 'రిమైండర్ సెట్ చేయి',
      reminderSuccess: 'Reminder set successfully!',
      medicines: 'మందులు',
      schedule: 'సమయాలు',
      timing: 'ఎప్పుడు వేసుకోవాలి',
      duration: 'ఎన్ని రోజులు',
      morning: 'ఉదయం',
      noon: 'మధ్యాహ్నం',
      evening: 'సాయంత్రం',
      night: 'రాత్రి',
      beforeFood: 'ఆహారానికి ముందు',
      afterFood: 'ఆహారం తర్వాత',
      chooseFile: 'ఫైల్ ఎంచుకోండి',
      uploadPrescription: 'ప్రిస్క్రిప్షన్ అప్లోడ్ చేయండి'
    },
    hi: {
      title: 'डॉक्टर पर्ची (प्रिस्क्रिप्शन) विश्लेषण',
      subtitle: 'दवाइयों, खुराक के समय, सावधानियों और आहार संबंधी सिफारिशों को निकालने के लिए डॉक्टर के पर्चे की एक स्पष्ट छवि अपलोड करें।',
      uploadBox: 'अपलोड करने के लिए क्लिक करें या प्रिस्क्रिप्शन छवि खींचकर लाएं (JPG, PNG)',
      sampleBtn: 'नमूना पर्ची लोड करें',
      analyzingText: 'छवि का प्रसंस्करण और ओसीआर विश्लेषण चल रहा है...',
      extractedOcr: 'पर्ची ओसीआर (निकाला गया टेक्स्ट)',
      extractedMed: 'निकाली गई दवाएं',
      dosageTitle: 'दवा खुराक अनुसूची',
      sideEffectsTitle: 'सावधानियां और दुष्प्रभाव',
      foodTitle: 'आहार और भोजन संबंधी सिफारिशें',
      reminderTitle: 'फॉलो-अप विज़िट अनुस्मारक सेट करें',
      reminderBtn: 'अनुस्मारक सेट करें',
      reminderSuccess: 'अनुस्मारक सफलतापूर्वक सेट किया गया!',
      medicines: 'दवाइयां',
      schedule: 'अनुसूची',
      timing: 'समय',
      duration: 'अवधि',
      morning: 'सुबह',
      noon: 'दोपहर',
      evening: 'शाम',
      night: 'रात',
      beforeFood: 'भोजन से पहले',
      afterFood: 'भोजन के बाद',
      chooseFile: 'फ़ाइल चुनें',
      uploadPrescription: 'प्रिस्क्रिप्शन अपलोड करें'
    },
    ta: {
      title: 'மருந்துச்சீட்டு பகுப்பாய்வு',
      subtitle: 'மருந்துச்சீட்டின் தெளிவான புகைப்படத்தைப் பதிவேற்றி, மருந்துகள், உட்கொள்ளும் நேரங்கள், எச்சரிக்கைகள் மற்றும் உணவுப் பரிந்துரைகளைப் பெறுங்கள்.',
      uploadBox: 'மருந்துச்சீட்டு புகைப்படத்தைப் பதிவேற்ற கிளிக் செய்யவும் (JPG, PNG)',
      sampleBtn: 'மாதிரி மருந்துச்சீட்டைப் பார்க்கவும்',
      analyzingText: 'புகைப்படத்தை ஸ்கேன் செய்து பகுப்பாய்வு செய்கிறது...',
      extractedOcr: 'மருந்துச்சீட்டு உரை (கண்டறியப்பட்ட சொற்கள்)',
      extractedMed: 'கண்டறியப்பட்ட மருந்துகள்',
      dosageTitle: 'மருந்து உட்கொள்ளும் கால அட்டவணை',
      sideEffectsTitle: 'முன்னெச்சரிக்கைகள் & பக்கவிளைவுகள்',
      foodTitle: 'உணவு மற்றும் பத்தியப் பரிந்துரைகள்',
      reminderTitle: 'அடுத்த மருத்துவ வருகை நினைவூட்டல்',
      reminderBtn: 'நினைவூட்டல் அமை',
      reminderSuccess: 'நினைவூட்டல் வெற்றிகரமாக அமைக்கப்பட்டது!',
      medicines: 'மருந்துகள்',
      schedule: 'அட்டவணை',
      timing: 'நேரம்',
      duration: 'கால அளவு',
      morning: 'காலை',
      noon: 'மதியம்',
      evening: 'மாலை',
      night: 'இரவு',
      beforeFood: 'உணவுக்கு முன்',
      afterFood: 'உணவுக்குப் பின்',
      chooseFile: 'கோப்பைத் தேர்ந்தெடு',
      uploadPrescription: 'மருந்துச்சீட்டைப் பதிவேற்றவும்'
    },
    kn: {
      title: 'ವೈದ್ಯರ ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ವಿಶ್ಲೇಷಣೆ',
      subtitle: 'ಔಷಧಿಗಳು, ಸೇವನೆಯ ಸಮಯ, ಮುನ್ನೆಚ್ಚರಿಕೆಗಳು ಮತ್ತು ಆಹಾರ ಪಥ್ಯದ ವಿವರಗಳನ್ನು ಪಡೆಯಲು ವೈದ್ಯರು ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
      uploadBox: 'ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಇಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಿ (JPG, PNG)',
      sampleBtn: 'ಮಾದರಿ ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ಲೋಡ್ ಮಾಡಿ',
      analyzingText: 'ಚಿತ್ರವನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...',
      extractedOcr: 'ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ಪಠ್ಯ (ಚಿತ್ರದಿಂದ ಪಡೆದದ್ದು)',
      extractedMed: 'ಗುರುತಿಸಲಾದ ಔಷಧಿಗಳು',
      dosageTitle: 'ಔಷಧಿ ಸೇವನೆಯ ವೇಳಾಪಟ್ಟಿ',
      sideEffectsTitle: 'ಮುನ್ನೆಚ್ಚರಿಕೆಗಳು ಮತ್ತು ಅಡ್ಡಪರಿಣಾಮಗಳು',
      foodTitle: 'ಆಹಾರ್ ಮತ್ತು ಪಥ್ಯದ ಶಿಫಾರಸುಗಳು',
      reminderTitle: 'ವೈದ್ಯರ ಮುಂದಿನ ಭೇಟಿಗಾಗಿ ಜ್ಞಾಪನೆ',
      reminderBtn: 'ಜ್ಞಾಪನೆ ಹೊಂದಿಸಿ',
      reminderSuccess: 'ಜ್ಞಾಪನೆಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಹೊಂದಿಸಲಾಗಿದೆ!',
      medicines: 'ಔಷಧಿಗಳು',
      schedule: 'ವೇಳಾಪಟ್ಟಿ',
      timing: 'ಸಮಯ',
      duration: 'ಅವಧಿ',
      morning: 'ಬೆಳಗ್ಗೆ',
      noon: 'ಮಧ್ಯಾಹ್ನ',
      evening: 'ಸಂಜೆ',
      night: 'ರಾತ್ರಿ',
      beforeFood: 'ಊಟಕ್ಕೆ ಮುಂಚೆ',
      afterFood: 'ಊಟದ ನಂತರ',
      chooseFile: 'ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ',
      uploadPrescription: 'ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ಅಪ್ಲೋಡ್ ಮಾಡಿ'
    }
  };

  const labels = t[language] || t.en;

  const getPrescriptionData = (index: number): { ocrText: string; medicines: MedicineInfo[] } => {
    const db = [
      {
        ocrText: `APEX FAMILY CLINIC
Dr. A. K. Sharma, MD (Medicine)
Reg No: 58291-A
Date: 18-06-2026

Patient Name: Ramesh G.    Age: 48    Gender: M

Diagnosis: Hypertension, Mild Upper Respiratory Infection

Rx:
1. Tab. Telmisartan 40mg ------ 1 - 0 - 0 ------ After Breakfast (30 Days)
2. Cap. Amoxicillin 500mg ----- 1 - 1 - 1 ------ After Food (5 Days)
3. Tab. Cetirizine 10mg ------- 0 - 0 - 1 ------ Before Bedtime (5 Days)
4. Syrup CoughRelief ---------- 1 tsp ---------- Thrice daily (5 Days)

Follow up in 10 Days.`,
        medicines: [
          {
            name: 'Telmisartan 40mg',
            nameLocal: language === 'te' ? 'టెల్మిసార్టాన్ 40mg (రక్తపోటు మందు)' : language === 'hi' ? 'टेल्मिसार्टन 40mg (ब्लड प्रेशर की दवा)' : language === 'ta' ? 'டெல்மிசார்டன் 40mg (இரத்த அழுத்த மருந்து)' : language === 'kn' ? 'ಟೆಲ್ಮಿಸಾರ್ಟನ್ 40mg (ರಕ್ತದೊತ್ತಡದ ಔಷಧಿ)' : 'Telmisartan 40mg (BP Medication)',
            type: 'Tablet',
            dosage: '40mg',
            dosageSchedule: { morning: 1, noon: 0, evening: 0, night: 0 },
            timing: labels.afterFood,
            timingLocal: language === 'te' ? 'ఉదయం టిఫిన్ తర్వాత' : language === 'hi' ? 'सुबह नाश्ते के बाद' : language === 'ta' ? 'காலை உணவுக்குப் பின்' : language === 'kn' ? 'ಬೆಳಗ್ಗಿನ ಉಪಾಹಾರದ ನಂತರ' : 'After Breakfast',
            duration: '30 Days',
            durationLocal: language === 'te' ? '30 రోజులు' : language === 'hi' ? '30 दिन' : language === 'ta' ? '30 நாட்கள்' : language === 'kn' ? '30 ದಿನಗಳು' : '30 Days',
            sideEffects: 'Dizziness, headache, mild fatigue. Do not stop suddenly.',
            sideEffectsLocal: language === 'te' ? 'తలతిరగడం, తలనొప్పి, స్వల్ప అలసట. ఒక్కసారిగా ఆపకూడదు.' : language === 'hi' ? 'चक्कर आना, सिरदर्द, हल्की थकान। दवा अचानक बंद न करें।' : language === 'ta' ? 'தலைச்சுற்றல், தலைவலி, லேசான சோர்வு. திடீரென நிறுத்தக் கூடாது.' : language === 'kn' ? 'ತಲೆತಿರುಗುವಿಕೆ, ತಲೆನೋವು, ಸೌಮ್ಯ ಆಯಾಸ. ತಕ್ಷಣ ನಿಲ್ಲಿಸಬೇಡಿ.' : undefined,
            foodAdvice: 'Take at a fixed time daily. Avoid high potassium foods like bananas in excessive quantities.',
            foodAdviceLocal: language === 'te' ? 'ప్రతిరోజు ఒకే సమయానికి వేసుకోండి. అరటిపండ్లు వంటి పొటాషియం ఎక్కువ గల ఆహారం పరిమితంగా తీసుకోండి.' : language === 'hi' ? 'प्रतिदिन एक निश्चित समय पर लें। केले जैसी उच्च पोटेशियम वाली चीजों का अधिक सेवन न करें।' : language === 'ta' ? 'தினமும் ఒక குறிப்பிட்ட நேரத்தில் உட்கொள்ளவும். வாழைப்பழம் போன்ற பொட்டாசியம் அதிகம் உள்ள உணவுகளைத் தவிர்க்கவும்.' : language === 'kn' ? 'ಪ್ರತಿದಿನ ಒಂದೇ ನಿಗದಿತ ಸಮಯಕ್ಕೆ ತೆಗೆದುಕೊಳ್ಳಿ. ಬಾಳೆಹಣ್ಣಿನಂತಹ ಪೊಟ್ಯಾಸಿಯಮ್ ಹೆಚ್ಚಿರುವ ಆಹಾರವನ್ನು ಮಿತವಾಗಿ ಸೇವಿಸಿ.' : undefined
          },
          {
            name: 'Amoxicillin 500mg',
            nameLocal: language === 'te' ? 'అమోక్సిసిలిన్ 500mg (యాంటీబయాటిక్)' : language === 'hi' ? 'अमोक्सिसिलिन 500mg (एंटीबायोटिक)' : language === 'ta' ? 'அமோக்சிசிலின் 500mg (ஆன்டிபயாடிக்)' : language === 'kn' ? 'ಅಮೋಕ್ಸಿಸಿಲಿನ್ 500mg (ಆಂಟಿಬಯೋಟಿಕ್)' : 'Amoxicillin 500mg (Antibiotic)',
            type: 'Capsule',
            dosage: '500mg',
            dosageSchedule: { morning: 1, noon: 1, evening: 0, night: 1 },
            timing: labels.afterFood,
            timingLocal: language === 'te' ? 'ఆహారం తర్వాత' : language === 'hi' ? 'भोजन के बाद' : language === 'ta' ? 'உணவுக்குப் பின்' : language === 'kn' ? 'ಊಟದ ನಂತರ' : 'After Food',
            duration: '5 Days',
            durationLocal: language === 'te' ? '5 రోజులు' : language === 'hi' ? '5 दिन' : language === 'ta' ? '5 நாட்கள்' : language === 'kn' ? '5 ದಿನಗಳು' : '5 Days',
            sideEffects: 'Mild diarrhea, nausea, stomach upset. Finish the full 5-day course.',
            sideEffectsLocal: language === 'te' ? 'విరేచనాలు, వికారం, కడుపు ఉబ్బరం. 5 రోజుల కోర్సు పూర్తిగా వాడాలి.' : language === 'hi' ? 'हल्के दस्त, मतली, पेट खराब होना। 5 दिनों का पूरा कोर्स समाप्त करें।' : language === 'ta' ? 'லேசான வயிற்றுப்போக்கு, குமட்டல், வயிறு கோளாறு. 5 நாட்கள் முழுமையாக எடுத்துக்கொள்ள வேண்டும்.' : language === 'kn' ? 'ಸೌಮ್ಯ ಅತಿಸಾರ, ವಾಕರಿಕೆ. 5 ದಿನಗಳ ಕೋರ್ಸ್ ಅನ್ನು ಸಂಪೂರ್ಣವಾಗಿ ಮುಗಿಸಿ.' : undefined,
            foodAdvice: 'Take with plenty of water. Yoghurt or buttermilk helps protect stomach lining.',
            foodAdviceLocal: language === 'te' ? 'ఎక్కువ మంచి నీటితో మింగండి. మజ్జిగ లేదా పెరుగు తోడుగా తీసుకుంటే కడుపుకు మంచిది.' : language === 'hi' ? 'खूब पानी के साथ लें। दही या छाछ पेट की परत की रक्षा करने में मदद करती है।' : language === 'ta' ? 'அதிக அளவு தண்ணீருடன் எடுத்துக் கொள்ளவும். தயிர் அல்லது மோர் குடிப்பது வயிற்றுக்கு நல்லது.' : language === 'kn' ? 'ಸಾಕಷ್ಟು ನೀರಿನೊಂದಿಗೆ ತೆಗೆದುಕೊಳ್ಳಿ. ಮೊಸರು ಅಥವಾ ಮಜ್ಜಿಗೆ ಸೇವನೆ ಹೊಟ್ಟೆಗೆ ಒಳ್ಳೆಯದು.' : undefined
          },
          {
            name: 'Cetirizine 10mg',
            nameLocal: language === 'te' ? 'సెటిరిజిన్ 10mg (జలుబు/అలర్జీ మందు)' : language === 'hi' ? 'सिटिरिज़िन 10mg (एलर्जी की दवा)' : language === 'ta' ? 'செட்டிரிசின் 10mg (அலற்சி மருந்து)' : language === 'kn' ? 'ಸೆಟಿರಿಜಿನ್ 10mg (అలర్ಜಿ ಔಷಧಿ)' : 'Cetirizine 10mg (Anti-Allergic)',
            type: 'Tablet',
            dosage: '10mg',
            dosageSchedule: { morning: 0, noon: 0, evening: 0, night: 1 },
            timing: labels.beforeFood,
            timingLocal: language === 'te' ? 'రాత్రి పడుకునే ముందు' : language === 'hi' ? 'रात सोने से पहले' : language === 'ta' ? 'இரவு தூங்குவதற்கு முன்' : language === 'kn' ? 'ರಾತ್ರಿ ಮಲಗುವ ಮುನ್ನ' : 'Before Bedtime',
            duration: '5 Days',
            durationLocal: language === 'te' ? '5 రోజులు' : language === 'hi' ? '5 दिन' : language === 'ta' ? '5 நாட்கள்' : language === 'kn' ? '5 ದಿನಗಳು' : '5 Days',
            sideEffects: 'Causes sleepiness/drowsiness, dry mouth. Avoid operating machines.',
            sideEffectsLocal: language === 'te' ? 'మగత (నిద్రమబ్బు), నోరు ఎండిపోవడం. బండి నడపడం చేయొద్దు.' : language === 'hi' ? 'नींद आना, मुंह सूखना। भारी मशीनरी चलाने या ड्राइविंग से बचें।' : language === 'ta' ? 'தூக்கக் கலக்கம், வாய் வறட்சி ஏற்படும். வாகனம் ஓட்டுவதைத் தவிர்க்கவும்.' : language === 'kn' ? 'ಮಂಪರು (ನಿದ್ದೆ ಮಜ್ಜಿಗೆ), ಬಾಯಿ ಒಣಗುವುದು. ಚಾಲನೆ ಮಾಡುವುದನ್ನು ತಪ್ಪಿಸಿ.' : undefined,
            foodAdvice: 'Take with or without food. Avoid alcohol completely.',
            foodAdviceLocal: language === 'te' ? 'ఆహారంతో సంబంధం లేదు. ఆల్కహాల్/మద్యం అలవాటు ఉంటే అస్సలు తీసుకోకూడదు.' : language === 'hi' ? 'भोजन के साथ या बिना लिया जा सकता है। शराब के सेवन से पूरी तरह बचें।' : language === 'ta' ? 'உணவுடனோ அல்லது இல்லாமলো எடுத்துக்கொள்ளலாம். மது அருந்துவதைத் தவிர்க்கவும்.' : language === 'kn' ? 'ಆಹಾರದೊಂದಿಗೆ ಅಥವಾ ಇಲ್ಲದೆ ತೆಗೆದುಕೊಳ್ಳಬಹುದು. ಮದ್ಯಪಾನವನ್ನು ಸಂಪೂರ್ಣವಾಗಿ ತಪ್ಪಿಸಿ.' : undefined
          }
        ]
      },
      {
        ocrText: `METROPOLIS HEALTHCARE
Dr. S. K. Rao, MD (Endocrinology)
Reg No: 48290-B
Date: 19-06-2026

Patient Name: Sita Devi    Age: 52    Gender: F

Diagnosis: Type 2 Diabetes Mellitus

Rx:
1. Tab. Metformin 500mg -------- 1 - 0 - 1 ------ With Food (30 Days)
2. Tab. Glimepiride 2mg --------- 1 - 0 - 0 ------ 30 Mins Before Breakfast (30 Days)
3. Tab. Atorvastatin 10mg ------ 0 - 0 - 1 ------ Before Bedtime (30 Days)`,
        medicines: [
          {
            name: 'Metformin 500mg',
            nameLocal: language === 'te' ? 'మెట్‌ఫార్మిన్ 500mg (మధుమేహం మందు)' : language === 'hi' ? 'मेटफॉर्मिन 500mg (मधुमेह की दवा)' : language === 'ta' ? 'மெட்ஃபார்மின் 500mg (சர்க்கரை நோய் மருந்து)' : language === 'kn' ? 'మెಟ್‌ಫಾರ್ಮಿನ್ 500mg (ಮಧುಮೇಹದ ಔಷಧಿ)' : 'Metformin 500mg (Diabetes Medication)',
            type: 'Tablet',
            dosage: '500mg',
            dosageSchedule: { morning: 1, noon: 0, evening: 0, night: 1 },
            timing: labels.afterFood,
            timingLocal: language === 'te' ? 'భోజనంతో పాటు లేదా భోజనం తర్వాత' : language === 'hi' ? 'भोजन के साथ या तुरंत बाद' : language === 'ta' ? 'உணவுடன் அல்லது உணவுக்குப் பின்' : language === 'kn' ? 'ಊಟದೊಂದಿಗೆ ಅಥವಾ ತಕ್ಷಣ ನಂತರ' : 'With or After Food',
            duration: '30 Days',
            durationLocal: language === 'te' ? '30 రోజులు' : language === 'hi' ? '30 दिन' : language === 'ta' ? '30 நாட்கள்' : language === 'kn' ? '30 ದಿನಗಳು' : '30 Days',
            sideEffects: 'Metabolism adjustments, metallic taste, nausea or mild stomach cramps.',
            sideEffectsLocal: language === 'te' ? 'నోటిలో లోహపు రుచి, వికారం లేదా కడుపు తిప్పడం.' : language === 'hi' ? 'मुंह का स्वाद बदलना, मतली या पेट दर्द।' : language === 'ta' ? 'வாயில் உலோகச் சுவை, குமட்டல் அல்லது லேசான வயிற்று வலி.' : language === 'kn' ? 'ಲೋಹದ ರುಚಿ, ವಾಕರಿಕೆ ಅಥವಾ ಸೌಮ್ಯ ಹೊಟ್ಟೆ ನೋವು.' : undefined,
            foodAdvice: 'Always take with food to minimize stomach side effects.',
            foodAdviceLocal: language === 'te' ? 'కడుపు సమస్యలను తగ్గించడానికి ఎల్లప్పుడూ ఆహారంతో కలిపి తీసుకోండి.' : language === 'hi' ? 'पेट की खराबी से बचने के लिए हमेशा भोजन के साथ लें।' : language === 'ta' ? 'வயிற்று உபாதைகளைத் தவிர்க்க எப்போதும் உணவுடன் எடுத்துக்கொள்ளவும்.' : language === 'kn' ? 'ಹೊಟ್ಟೆಯ ತೊಂದರೆ ತಪ್ಪಿಸಲು ಯಾವಾಗಲೂ ಆಹಾರದೊಂದಿಗೆ ಸೇವಿಸಿ.' : undefined
          },
          {
            name: 'Glimepiride 2mg',
            nameLocal: language === 'te' ? 'గ్లిమిపిరైడ్ 2mg (షుగర్ మందు)' : language === 'hi' ? 'గ్लाइमपिराइड 2mg (शुगर की दवा)' : language === 'ta' ? 'கிளிமிபிரைட் 2mg (சர்க்கரை மருந்து)' : language === 'kn' ? 'ಗ್ಲಿಮಿಪಿರೈಡ್ 2mg (ಸಕ್ಕರೆ ಕಾಯಿಲೆಯ ಔಷಧಿ)' : 'Glimepiride 2mg (Diabetes Medication)',
            type: 'Tablet',
            dosage: '2mg',
            dosageSchedule: { morning: 1, noon: 0, evening: 0, night: 0 },
            timing: labels.beforeFood,
            timingLocal: language === 'te' ? 'ఉదయం అల్పాహారానికి 30 నిమిషాల ముందు' : language === 'hi' ? 'सुबह नाश्ते से 30 मिनट पहले' : language === 'ta' ? 'காலை உணவுக்கு 30 நிமிடங்களுக்கு முன்' : language === 'kn' ? 'ಬೆಳಗ್ಗಿನ ಉಪಾಹಾರಕ್ಕೆ 30 ನಿಮಿಷಗಳ ಮೊದಲು' : '30 Mins Before Breakfast',
            duration: '30 Days',
            durationLocal: language === 'te' ? '30 రోజులు' : language === 'hi' ? '30 दिन' : language === 'ta' ? '30 நாட்கள்' : language === 'kn' ? '30 ದಿನಗಳು' : '30 Days',
            sideEffects: 'Hypoglycemia risk (low blood sugar), sweating, shakiness if meals skipped.',
            sideEffectsLocal: language === 'te' ? 'షుగర్ లెవెల్ పడిపోవడం, విపరీతమైన చెమటలు. ఆహారం సరిగ్గా తినాలి.' : language === 'hi' ? 'रक्त शर्करा कम होना (हाइपोग्लाइसीमिया), पसीना आना, कंपन।' : language === 'ta' ? 'சர்க்கரை அளவு குறைதல், வியர்வை, உணவு தவிர்க்கப்பட்டால் நடுக்கம்.' : language === 'kn' ? 'ರಕ್ತದಲ್ಲಿನ ಸಕ್ಕರೆ ಪ್ರಮಾಣ ಇಳಿಕೆ, ಬೆವರುವುದು, ನಡುಕ.' : undefined,
            foodAdvice: 'Do not skip breakfast after taking this medication.',
            foodAdviceLocal: language === 'te' ? 'ఈ మందు వేసుకున్న తర్వాత అల్పాహారం తినడం మర్చిపోవద్దు.' : language === 'hi' ? 'यह दवा लेने के बाद सुबह का नाश्ता कभी न छोड़ें।' : language === 'ta' ? 'இந்த மருந்தை உட்கொண்ட பிறகு காலை உணவைத் தவிர்க்க வேண்டாம்.' : language === 'kn' ? 'ಈ ಔಷಧಿ ತೆಗೆದುಕೊಂಡ ನಂತರ ಬೆಳಗ್ಗಿನ ಉಪಾಹಾರವನ್ನು ತಪ್ಪಿಸಬೇಡಿ.' : undefined
          },
          {
            name: 'Atorvastatin 10mg',
            nameLocal: language === 'te' ? 'అటోర్వాస్టాటిన్ 10mg (కొలెస్ట్రాల్ మందు)' : language === 'hi' ? 'अटोर्वास्टेटिन 10mg (कोलेस्ट्रॉल की दवा)' : language === 'ta' ? 'அடோர்வாஸ்டடின் 10mg (கொலஸ்ட்ரால் மருந்து)' : language === 'kn' ? 'ಅಟೋರ್ವಾಸ್ಟಾಟಿನ್ 10mg (ಕೊಲೆಸ್ಟ್ರಾಲ್ ಔಷಧಿ)' : 'Atorvastatin 10mg (Cholesterol Med)',
            type: 'Tablet',
            dosage: '10mg',
            dosageSchedule: { morning: 0, noon: 0, evening: 0, night: 1 },
            timing: labels.beforeFood,
            timingLocal: language === 'te' ? 'రాత్రి పడుకునే ముందు' : language === 'hi' ? 'रात को सोने से पहले' : language === 'ta' ? 'இரவு படுக்கைக்குச் செல்லும் முன்' : language === 'kn' ? 'ರಾತ್ರಿ ಮಲಗುವ ಮುನ್ನ' : 'Before Bedtime',
            duration: '30 Days',
            durationLocal: language === 'te' ? '30 రోజులు' : language === 'hi' ? '30 दिन' : language === 'ta' ? '30 நாட்கள்' : language === 'kn' ? '30 ದಿನಗಳು' : '30 Days',
            sideEffects: 'Mild muscle pain, headache. Report severe muscle pain to doctor.',
            sideEffectsLocal: language === 'te' ? 'కండరాల నొప్పులు, తలనొప్పి. ఎక్కువ నొప్పులుంటే డాక్టర్‌ని సంప్రదించండి.' : language === 'hi' ? 'मांसपेशियों में हल्का दर्द, सिरदर्द। गंभीर दर्द होने पर डॉक्टर को बताएं।' : language === 'ta' ? 'லேசான தசை வலி, தலைவலி. தசை வலி கடுமையாக இருந்தால் மருத்துவரிடம் கூறவும்.' : language === 'kn' ? 'ಸೌಮ್ಯ ಸ್ನಾಯು ನೋವು, ತಲೆನೋವು. ತೀವ್ರ ನೋವಿದ್ದಲ್ಲಿ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.' : undefined,
            foodAdvice: 'Take consistently at bedtime. Avoid excessive grapefruit juice.',
            foodAdviceLocal: language === 'te' ? 'రాత్రి పడుకునేటప్పుడు వేసుకోండి. బొప్పాయి లేదా ద్రాక్ష రసం ఎక్కువ తీసుకోవద్దు.' : language === 'hi' ? 'सोते समय नियमित रूप से लें। मोसंबी/चकोतरे के रस से बचें।' : language === 'ta' ? 'இரவில் தவறாமல் உட்கொள்ளவும். சாத்துக்குடி பழச்சாற்றைத் தவிர்க்கவும்.' : language === 'kn' ? 'ರಾತ್ರಿ ಮಲಗುವಾಗ ನಿಯಮಿತವಾಗಿ ತೆಗೆದುಕೊಳ್ಳಿ.' : undefined
          }
        ]
      },
      {
        ocrText: `DERMA CARE CLINIC
Dr. Priya Nair, DVD (Dermatology)
Reg No: 73921-C
Date: 17-06-2026

Patient Name: Raju Kumar    Age: 29    Gender: M

Diagnosis: Fungal Skin Infection (Tinea Corporis)

Rx:
1. Tab. Fluconazole 150mg ------ 0 - 0 - 1 ------ Once Weekly (4 Weeks)
2. Cream Luliconazole 1% ------- Apply local ---- Twice Daily (14 Days)
3. Tab. Levocetirizine 5mg ----- 0 - 0 - 1 ------ Before Bedtime (10 Days)`,
        medicines: [
          {
            name: 'Fluconazole 150mg',
            nameLocal: language === 'te' ? 'ఫ్లుకోనజోల్ 150mg (యాంటీ ఫంగల్)' : language === 'hi' ? 'फ्लुकोनाज़ोल 150mg (एंटी-फंगल)' : language === 'ta' ? 'புளுகோனசோல் 150mg (பூஞ்சை எதிர்ப்பு மருந்து)' : language === 'kn' ? 'ಫ್ಲುಕೋನಜೋಲ್ 150mg (ಶಿಲೀಂಧ್ರ ವಿರೋಧಿ)' : 'Fluconazole 150mg (Anti-Fungal)',
            type: 'Tablet',
            dosage: '150mg',
            dosageSchedule: { morning: 0, noon: 0, evening: 0, night: 1 },
            timing: labels.afterFood,
            timingLocal: language === 'te' ? 'వారానికి ఒక్కసారి రాత్రి భోజనం తర్వాత' : language === 'hi' ? 'सप्ताह में एक बार रात के भोजन के बाद' : language === 'ta' ? 'வாரத்திற்கு ஒரு முறை இரவு உணவுக்குப் பின்' : language === 'kn' ? 'ವಾರಕ್ಕೊಮ್ಮೆ ರಾತ್ರಿ ಊಟದ ನಂತರ' : 'Once Weekly After Dinner',
            duration: '4 Weeks',
            durationLocal: language === 'te' ? '4 వారాలు' : language === 'hi' ? '4 सप्ताह' : language === 'ta' ? '4 வாரங்கள்' : language === 'kn' ? '4 ವಾರಗಳು' : '4 Weeks',
            sideEffects: 'Mild nausea, stomach pain, headache. Take only on scheduled day.',
            sideEffectsLocal: language === 'te' ? 'వికారం, కడుపు నొప్పి, తలనొప్పి. నిర్దేశించిన రోజునే వాడాలి.' : language === 'hi' ? 'हल्की मतली, पेट दर्द, सिरदर्द। केवल निर्धारित दिन पर लें।' : language === 'ta' ? 'லேசான குமட்டல், வயிற்று வலி, தலைவலி. குறிப்பிட்ட நாளில் மட்டும் உட்கொள்ளவும்.' : language === 'kn' ? 'ಸೌಮ್ಯ ವಾಕರಿಕೆ, ಹೊಟ್ಟೆ ನೋವು, ತಲೆನೋವು. ನಿಗದಿತ ದಿನದಂದೇ ತೆಗೆದುಕೊಳ್ಳಿ.' : undefined,
            foodAdvice: 'Take with food to prevent stomach irritation.',
            foodAdviceLocal: language === 'te' ? 'కడుపు మంట నివారించడానికి ఆహారంతో కలిపి తీసుకోండి.' : language === 'hi' ? 'पेट की जलन से बचने के लिए भोजन के साथ लें।' : language === 'ta' ? 'வயிற்று எரிச்சலைத் தவிர்க்க உணவோடு சேர்த்து உட்கொள்ளவும்.' : language === 'kn' ? 'ಹೊಟ್ಟೆಯುರಿ ತಡೆಯಲು ಆಹಾರದೊಂದಿಗೆ ತೆಗೆದುಕೊಳ್ಳಿ.' : undefined
          },
          {
            name: 'Luliconazole 1% Cream',
            nameLocal: language === 'te' ? 'లులికోనజోల్ 1% క్రీమ్ (చర్మ లేపనం)' : language === 'hi' ? 'लुलीकोनाज़ोल 1% क्रीम (त्वचा पर लगाने की क्रीम)' : language === 'ta' ? 'லூலிகோனசோல் 1% கிரீம் (பூஞ்சை காளான் களிம்பு)' : language === 'kn' ? 'ಲುಲಿಕೋನಜೋಲ್ 1% ಕ್ರೀಮ್ (ಚರ್ಮಕ್ಕೆ ಹಚ್ಚುವ ಮುಲಾಮು)' : 'Luliconazole 1% Cream (Topical)',
            type: 'Cream',
            dosage: 'Apply local',
            dosageSchedule: { morning: 0, noon: 0, evening: 0, night: 0 },
            timing: 'External Apply',
            timingLocal: language === 'te' ? 'బాహ్య చర్మంపై పూయాలి' : language === 'hi' ? 'त्वचा पर बाहरी रूप से लगाएं' : language === 'ta' ? '외부ப்புறமாக தடவவும்' : language === 'kn' ? 'ಚರ್ಮದ ಮೇಲ್ಭಾಗಕ್ಕೆ ಹಚ್ಚಬೇಕು' : 'External Application',
            duration: '14 Days',
            durationLocal: language === 'te' ? '14 రోజులు' : language === 'hi' ? '14 दिन' : language === 'ta' ? '14 நாட்கள்' : language === 'kn' ? '14 ದಿನಗಳು' : '14 Days',
            sideEffects: 'Mild burning, itching, or redness at application site.',
            sideEffectsLocal: language === 'te' ? 'రాసిన చోట స్వల్ప మంట, దురద లేదా ఎరుపుదనం రావచ్చు.' : language === 'hi' ? 'लगाए गए स्थान पर हल्की जलन, खुजली या लालिमा।' : language === 'ta' ? 'தடவிய இடத்தில் லேசான எரிச்சல், அரிப்பு அல்லது சிவத்தல்.' : language === 'kn' ? 'ಹಚ್ಚಿದ ಜಾಗದಲ್ಲಿ ಸೌಮ್ಯ ಉರಿ ಅಥವಾ ತುರಿಕೆ ಕಾಣಿಸಬಹುದು.' : undefined,
            foodAdvice: 'Wash hands before and after application. Apply thin layer.',
            foodAdviceLocal: language === 'te' ? 'మందు రాసే ముందు మరియు రాసిన తర్వాత చేతులు కడుక్కోండి. సన్నని పొరలా రాయండి.' : language === 'hi' ? 'लगाने से पहले और बाद में हाथ धोएं। पतली परत लगाएं।' : language === 'ta' ? 'களிம்பைத் தடவுவதற்கு முன்னும் பின்னும் கைகளைக் கழுவவும். மெல்லியதாகத் தடவவும்.' : language === 'kn' ? 'ಹಚ್ಚುವ ಮುನ್ನ ಮತ್ತು ನಂತರ ಕೈಗಳನ್ನು ತೊಳೆದುಕೊಳ್ಳಿ.' : undefined
          },
          {
            name: 'Levocetirizine 5mg',
            nameLocal: language === 'te' ? 'లెవోసెటిరిజిన్ 5mg (దురద నివారణ మందు)' : language === 'hi' ? 'लेवोसिटिरिज़िन 5mg (एंटी-एलर्जी)' : language === 'ta' ? 'லெவோசெட்டிரிசின் 5mg (அரிப்பு எதிர்ப்பு மருந்து)' : language === 'kn' ? 'ಲೆವೊಸೆಟಿರಿಜಿನ್ 5mg (ತುರಿಕೆ ನಿವಾರಕ)' : 'Levocetirizine 5mg (Antihistamine)',
            type: 'Tablet',
            dosage: '5mg',
            dosageSchedule: { morning: 0, noon: 0, evening: 0, night: 1 },
            timing: labels.beforeFood,
            timingLocal: language === 'te' ? 'రాత్రి పడుకునే ముందు' : language === 'hi' ? 'रात सोने से पहले' : language === 'ta' ? 'இரவு தூங்குவதற்கு முன்' : language === 'kn' ? 'ರಾತ್ರಿ ಮಲಗುವ ಮುನ್ನ' : 'Before Bedtime',
            duration: '10 Days',
            durationLocal: language === 'te' ? '10 రోజులు' : language === 'hi' ? '10 दिन' : language === 'ta' ? '10 நாட்கள்' : language === 'kn' ? '10 ದಿನಗಳು' : '10 Days',
            sideEffects: 'Drowsiness, dry mouth, mild sleepiness. Avoid driving.',
            sideEffectsLocal: language === 'te' ? 'మగత, నోరు ఎండిపోవడం. బండి నడపడం చేయకూడదు.' : language === 'hi' ? 'नींद आना, मुंह सूखना। ड्राइविंग करने से बचें।' : language === 'ta' ? 'தூக்கக் கலக்கம், வாய் வறட்சி. வாகனம் ஓட்டுவதைத் தவிர்க்கவும்.' : language === 'kn' ? 'ಮಂಪರು, ಬಾಯಿ ಒಣಗುವುದು. ಚಾಲನೆ ಮಾಡಬೇಡಿ.' : undefined,
            foodAdvice: 'Take with or without food. Rest well after taking.',
            foodAdviceLocal: language === 'te' ? 'ఆహారంతో పనిలేదు. వేసుకున్న తర్వాత విశ్రాంతి తీసుకోండి.' : language === 'hi' ? 'भोजन के साथ या बिना लें। दवा लेने के बाद अच्छी नींद लें।' : language === 'ta' ? 'உணவுடனோ அல்லது இல்லாமলো எடுத்துக்கொள்ளலாம். நன்றாக ஓய்வெடுக்கவும்.' : language === 'kn' ? 'ಆಹಾರದೊಂದಿಗೆ ಅಥವಾ ಇಲ್ಲದೆ ತೆಗೆದುಕೊಳ್ಳಬಹುದು. ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ.' : undefined
          }
        ]
      },
      {
        ocrText: `SWASTHYA CLINIC
Dr. Vinay Kumar, MBBS
Reg No: 62910-D
Date: 19-06-2026

Patient Name: Kalyani B.    Age: 34    Gender: F

Diagnosis: Acute Gastroenteritis, Dehydration

Rx:
1. Cap. Ofloxacin + Ornidazole --- 1 - 0 - 1 ------ After Food (5 Days)
2. Tab. Pantoprazole 40mg -------- 1 - 0 - 0 ------ 30 Mins Before Food (5 Days)
3. ORS (Oral Rehydration Sol) ---- Dissolve 1 pack - Drink Frequently (3 Days)`,
        medicines: [
          {
            name: 'Ofloxacin + Ornidazole',
            nameLocal: language === 'te' ? 'ఓఫ్లాక్సాసిన్ + ఆర్నిడజోల్ (విరేచనాల మందు)' : language === 'hi' ? 'ओफ़्लॉक्सासिन + ओर्निडाज़ोल (पेचिश की दवा)' : language === 'ta' ? 'ஓஃப்லோக்சாசின் + ஆர்னிடசோல் (வயிற்றுப்போக்கு மருந்து)' : language === 'kn' ? 'ಓಫ್ಲೋಕ್ಸಾಸಿನ್ + ಆರ್ನಿಡಾಜೋಲ್ (ಅತಿಸಾರ ನಿವಾರಕ)' : 'Ofloxacin + Ornidazole (Anti-Diarrheal)',
            type: 'Tablet',
            dosage: '1 Tab',
            dosageSchedule: { morning: 1, noon: 0, evening: 0, night: 1 },
            timing: labels.afterFood,
            timingLocal: language === 'te' ? 'ఉదయం మరియు రాత్రి భోజనం తర్వాత' : language === 'hi' ? 'सुबह और रात के भोजन के बाद' : language === 'ta' ? 'காலை மற்றும் இரவு உணவுக்குப் பின்' : language === 'kn' ? 'ಬெಳಗ್ಗೆ ಮತ್ತು రాత్రి ಊಟದ ನಂತರ' : 'After Meals',
            duration: '5 Days',
            durationLocal: language === 'te' ? '5 రోజులు' : language === 'hi' ? '5 दिन' : language === 'ta' ? '5 நாட்கள்' : language === 'kn' ? '5 ದಿನಗಳು' : '5 Days',
            sideEffects: 'Bitter taste, headache, nausea or metallic sensation in mouth.',
            sideEffectsLocal: language === 'te' ? 'చేదు రుచి, తలనొప్పి, వికారం.' : language === 'hi' ? 'कड़वा स्वाद, सिरदर्द, मतली।' : language === 'ta' ? 'கசப்பான சுவை, தலைவலி, குமட்டல்.' : language === 'kn' ? 'ಕಹಿ ರುಚಿ, ತಲೆನೋವು, ವಾಕರಿಕೆ.' : undefined,
            foodAdvice: 'Do not skip doses. Complete the course to kill infection.',
            foodAdviceLocal: language === 'te' ? 'మధ్యలో ఆపవద్దు. ఇన్ఫెక్షన్ తగ్గడానికి 5 రోజులు పూర్తిగా వాడండి.' : language === 'hi' ? 'खुराक न छोड़ें। संक्रमण खत्म करने के लिए पूरा कोर्स करें।' : language === 'ta' ? 'மருந்தைத் தவிர்க்க வேண்டாம். தொற்று நீங்க முழுமையாக உட்கொள்ளவும்.' : language === 'kn' ? 'ಔಷಧಿ ತಪ್ಪಿಸಬೇಡಿ. ಸೋಂಕು ಪೂರ್ಣ ನಿವಾರಣೆಗೆ ಕೋರ್ಸ್ ಮುಗಿಸಿ.' : undefined
          },
          {
            name: 'Pantoprazole 40mg',
            nameLocal: language === 'te' ? 'పాంటోప్రజోల్ 40mg (గ్యాస్ మందు)' : language === 'hi' ? 'पेंटोप्राजोल 40mg (एसिडिटी की दवा)' : language === 'ta' ? 'பான்டோபிரசோல் 40mg (வயிற்று எரிச்சல் மருந்து)' : language === 'kn' ? 'ಪ್ಯಾಂಟೊಪ್ರಜೋಲ್ 40mg (ಆಸಿಡಿಟಿ ನಿವಾರಕ)' : 'Pantoprazole 40mg (Antacid)',
            type: 'Tablet',
            dosage: '40mg',
            dosageSchedule: { morning: 1, noon: 0, evening: 0, night: 0 },
            timing: labels.beforeFood,
            timingLocal: language === 'te' ? 'ఉదయం బ్రష్ చేసిన వెంటనే, తిండికి 30 నిమిషాల ముందు' : language === 'hi' ? 'सुबह खाली पेट, भोजन से 30 मिनट पहले' : language === 'ta' ? 'காலை உணவுக்கு 30 நிமிடங்களுக்கு முன் खाली पेट' : language === 'kn' ? 'ಬೆಳಗ್ಗೆ ಖಾಲಿ ಹೊಟ್ಟೆಯಲ್ಲಿ, ಉಪಾಹಾರಕ್ಕೆ 30 ನಿಮಿಷ ಮುನ್ನ' : '30 Mins Before Breakfast',
            duration: '5 Days',
            durationLocal: language === 'te' ? '5 రోజులు' : language === 'hi' ? '5 दिन' : language === 'ta' ? '5 நாட்கள்' : language === 'kn' ? '5 ದಿನಗಳು' : '5 Days',
            sideEffects: 'Mild headache or stomach upset, relatively safe.',
            sideEffectsLocal: language === 'te' ? 'స్వల్ప తలనొప్పి లేదా కడుపు తిప్పడం, చాలా సురక్షితమైనది.' : language === 'hi' ? 'हल्का सिरदर्द या पेट दर्द, सामान्यतः सुरक्षित।' : language === 'ta' ? 'லேசான தலைவலி, மிகவும் பாதுகாப்பானது.' : language === 'kn' ? 'ಸೌಮ್ಯ ತಲೆನೋವು, ಇದು ಸುರಕ್ಷಿತವಾದ ಔಷಧಿ.' : undefined,
            foodAdvice: 'Must take on an empty stomach first thing in morning.',
            foodAdviceLocal: language === 'te' ? 'ఉదయాన్నే ఖాలి కడుపుతో మాత్రమే వేసుకోవాలి.' : language === 'hi' ? 'सुबह उठकर सबसे पहले खाली पेट ही लें।' : language === 'ta' ? 'காலையில் வெறும் வயிற்றில் மட்டுமே உட்கொள்ள வேண்டும்.' : language === 'kn' ? 'ಬೆಳಗ್ಗೆ ಎದ್ದ ತಕ್ಷಣ ಖಾಲಿ ಹೊಟ್ಟೆಯಲ್ಲಿ ತೆಗೆದುಕೊಳ್ಳಿ.' : undefined
          },
          {
            name: 'ORS Powder',
            nameLocal: language === 'te' ? 'ORS పౌడర్ (నిర్జలీకరణ లవణాలు)' : language === 'hi' ? 'ओआरएस पाउडर (पुनर्जलीकरण लवण)' : language === 'ta' ? 'ORS பவுடர் (உடலில் நீர்சத்து அதிகரிக்க)' : language === 'kn' ? 'ORS ಪುಡಿ (ನಿರ್ಜಲೀಕರಣ ನಿವಾರಕ ಲವಣ)' : 'ORS Powder (Rehydration)',
            type: 'Powder',
            dosage: 'Drink frequently',
            dosageSchedule: { morning: 0, noon: 0, evening: 0, night: 0 },
            timing: 'Drink hourly',
            timingLocal: language === 'te' ? 'రోజంతా తరచూ తాగుతూ ఉండాలి' : language === 'hi' ? 'दिनभर थोड़े-थोड़े अंतराल पर पिएं' : language === 'ta' ? 'நாள் முழுவதும் அடிக்கடி பருகவும்' : language === 'kn' ? 'ದಿನವಿಡೀ ಆಗಾಗ್ಗೆ ಕುಡಿಯುತ್ತಿರಿ' : 'Throughout the day',
            duration: '3 Days',
            durationLocal: language === 'te' ? '3 రోజులు' : language === 'hi' ? '3 दिन' : language === 'ta' ? '3 நாட்கள்' : language === 'kn' ? '3 ದಿನಗಳು' : '3 Days',
            sideEffects: 'No side effects. Helps replenish body salts.',
            sideEffectsLocal: language === 'te' ? 'ఎటువంటి దుష్ప్రభావాలు లేవు. శరీరంలో లవణాలను పెంచుతుంది.' : language === 'hi' ? 'कोई दुष्प्रभाव नहीं। शरीर में लवणों की कमी पूरी करता है।' : language === 'ta' ? 'பக்கவிளைவுகள் இல்லை. உடலில் உப்பின் அளவைச் சமநிலைப்படுத்தும்.' : language === 'kn' ? 'ಯಾವುದೇ ಅಡ್ಡಪರಿಣಾಮಗಳಿಲ್ಲ. ಲವಣಾಂಶವನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ.' : undefined,
            foodAdvice: 'Dissolve 1 whole packet in 1 litre of clean drinking water.',
            foodAdviceLocal: language === 'te' ? '1 ప్యాకెట్ పొడిని 1 లీటరు తాగునీటిలో పూర్తిగా కరిగించి తాగాలి.' : language === 'hi' ? '1 पूरा पैकेट 1 लीटर साफ पीने के पानी में घोलें।' : language === 'ta' ? '1 பாக்கெட் பவுடரை 1 லிட்டர் தூய்மையான குடிநீரில் கரைக்கவும்.' : language === 'kn' ? '೧ ಪ್ಯಾಕೆಟ್ ಪುಡಿಯನ್ನು ೧ ಲೀಟರ್ ಶುದ್ಧ ನೀರಿನಲ್ಲಿ ಕರಗಿಸಿ.' : undefined
          }
        ]
      }
    ];
    return db[index] || db[0];
  };

  const { ocrText, medicines } = getPrescriptionData(prescriptionIndex);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFileName(file.name);
      setFileAttached(true);

      // Dynamically select prescription template based on filename character sum
      let sum = 0;
      for (let i = 0; i < file.name.length; i++) {
        sum += file.name.charCodeAt(i);
      }
      setPrescriptionIndex(sum % 4);

      triggerAnalysis();
    }
  };

  const triggerAnalysis = () => {
    setAnalyzing(true);
    setShowResults(false);
    setTimeout(() => {
      setAnalyzing(false);
      setShowResults(true);
    }, 2500); // simulate network/local parsing latency
  };

  const handleReminderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reminderDate) {
      setReminderSet(true);
      setTimeout(() => setReminderSet(false), 4000);
    }
  };


  return (
    <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Introduction Header */}
      <div>
        <h2 style={{ fontSize: '22px', marginBottom: '6px', color: 'var(--color-primary)' }}>
          {labels.title}
        </h2>
        <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', lineHeight: '1.5', maxWidth: '800px' }}>
          {labels.subtitle}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', alignItems: 'start' }}>
        
        {/* Upload Container Panel */}
        <div className="glass-card" style={{ padding: '30px', textAlign: 'center', borderStyle: 'dashed', borderWidth: '2px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '220px', gap: '16px' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--color-primary)' }}>
            <Upload style={{ color: 'var(--color-primary)' }} size={28} />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--color-text-primary)' }}>
              {labels.uploadPrescription}
            </span>
            <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '4px' }}>
              {fileAttached ? fileName : labels.uploadBox}
            </span>
            <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Supports JPG, PNG, PDF up to 10MB</span>
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
            <label style={{ display: 'inline-block', background: 'var(--color-primary)', color: 'white', padding: '8px 16px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer' }}>
              {labels.chooseFile}
              <input type="file" onChange={handleFileUpload} accept="image/*" style={{ display: 'none' }} />
            </label>
            
            <button className="btn btn-secondary" style={{ width: 'auto', padding: '8px 16px', fontSize: '12px' }} onClick={() => {
              const nextIndex = (prescriptionIndex + 1) % 4;
              setPrescriptionIndex(nextIndex);
              const sampleNames = [
                'sample_hypertension.png',
                'sample_diabetes.png',
                'sample_dermatology.png',
                'sample_gastroenteritis.png'
              ];
              setFileName(sampleNames[nextIndex]);
              setFileAttached(true);
              triggerAnalysis();
            }}>
              {labels.sampleBtn}
            </button>
          </div>
        </div>

        {/* Analyzing / Simulated OCR Panel */}
        <div>
          {analyzing ? (
            <div className="glass-card" style={{ padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '220px', gap: '12px' }}>
              <Clock className="animate-spin" style={{ color: 'var(--color-secondary)' }} size={32} />
              <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--color-text-secondary)' }}>{labels.analyzingText}</span>
              <div style={{ width: '200px', height: '6px', background: 'rgba(0,0,0,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ width: '60%', height: '100%', background: 'var(--color-primary)', borderRadius: '3px' }} className="animate-pulse"></div>
              </div>
            </div>
          ) : showResults ? (
            <div className="glass-card" style={{ padding: '16px', background: 'var(--color-bg-secondary)', border: '1px solid var(--color-glass-border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: '700', color: 'var(--color-secondary)', marginBottom: '8px', textTransform: 'uppercase' }}>
                <FileText size={14} />
                <span>{labels.extractedOcr}</span>
              </div>
              <pre style={{
                fontFamily: 'monospace',
                fontSize: '11px',
                color: 'var(--color-text-primary)',
                lineHeight: '1.4',
                overflowX: 'auto',
                whiteSpace: 'pre-wrap',
                maxHeight: '180px',
                padding: '10px',
                background: '#f8fafc',
                borderRadius: '6px',
                border: '1px solid var(--color-glass-border)'
              }}>
                {ocrText}
              </pre>
            </div>
          ) : (
            <div className="glass-card" style={{ padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '220px', color: 'var(--color-text-muted)' }}>
              <FileText size={48} style={{ opacity: 0.3, marginBottom: '10px' }} />
              <span style={{ fontSize: '13px' }}>Upload a prescription to display the extraction results</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Results Grid Container */}
      {showResults && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Medications schedule card */}
          <div className="glass-card" style={{ padding: '20px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--color-primary)' }}>
              <Pill size={18} />
              <span>{labels.dosageTitle}</span>
            </h3>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--color-glass-border)', color: 'var(--color-text-muted)', textAlign: 'left' }}>
                    <th style={{ padding: '12px' }}>{labels.medicines}</th>
                    <th style={{ padding: '12px', textAlign: 'center' }}>{labels.morning}</th>
                    <th style={{ padding: '12px', textAlign: 'center' }}>{labels.noon}</th>
                    <th style={{ padding: '12px', textAlign: 'center' }}>{labels.evening}</th>
                    <th style={{ padding: '12px', textAlign: 'center' }}>{labels.night}</th>
                    <th style={{ padding: '12px' }}>{labels.timing}</th>
                    <th style={{ padding: '12px' }}>{labels.duration}</th>
                  </tr>
                </thead>
                <tbody>
                  {medicines.map((m, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid var(--color-glass-border)' }}>
                      <td style={{ padding: '12px', fontWeight: '700' }}>{m.nameLocal || m.name}</td>
                      <td style={{ padding: '12px', textAlign: 'center', color: m.dosageSchedule.morning ? 'var(--color-primary)' : 'var(--color-text-muted)', fontWeight: 'bold' }}>
                        {m.dosageSchedule.morning ? '1' : '-'}
                      </td>
                      <td style={{ padding: '12px', textAlign: 'center', color: m.dosageSchedule.noon ? 'var(--color-primary)' : 'var(--color-text-muted)', fontWeight: 'bold' }}>
                        {m.dosageSchedule.noon ? '1' : '-'}
                      </td>
                      <td style={{ padding: '12px', textAlign: 'center', color: m.dosageSchedule.evening ? 'var(--color-primary)' : 'var(--color-text-muted)', fontWeight: 'bold' }}>
                        {m.dosageSchedule.evening ? '1' : '-'}
                      </td>
                      <td style={{ padding: '12px', textAlign: 'center', color: m.dosageSchedule.night ? 'var(--color-primary)' : 'var(--color-text-muted)', fontWeight: 'bold' }}>
                        {m.dosageSchedule.night ? '1' : '-'}
                      </td>
                      <td style={{ padding: '12px' }}>{m.timingLocal || m.timing}</td>
                      <td style={{ padding: '12px', fontWeight: '600' }}>{m.durationLocal || m.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            
            {/* Side Effects / Warnings Panel */}
            <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid var(--color-danger)' }}>
              <h3 style={{ fontSize: '15px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px', color: 'var(--color-danger)' }}>
                <ShieldAlert size={18} />
                <span>{labels.sideEffectsTitle}</span>
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {medicines.map((m, i) => (
                  <div key={i} style={{ fontSize: '12px', lineHeight: '1.4', padding: '10px', background: 'rgba(225, 29, 72, 0.05)', border: '1px solid rgba(225, 29, 72, 0.1)', borderRadius: '8px' }}>
                    <strong style={{ display: 'block', color: 'var(--color-text-primary)', marginBottom: '2px' }}>{m.nameLocal || m.name}</strong>
                    <span style={{ color: 'var(--color-text-secondary)' }}>{m.sideEffectsLocal || m.sideEffects}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Food Recommendations Panel */}
            <div className="glass-card" style={{ padding: '20px', borderLeft: '4px solid var(--color-secondary)' }}>
              <h3 style={{ fontSize: '15px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px', color: 'var(--color-secondary)' }}>
                <Apple size={18} />
                <span>{labels.foodTitle}</span>
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {medicines.map((m, i) => (
                  <div key={i} style={{ fontSize: '12px', lineHeight: '1.4', padding: '10px', background: 'rgba(13, 148, 136, 0.05)', border: '1px solid rgba(13, 148, 136, 0.1)', borderRadius: '8px' }}>
                    <strong style={{ display: 'block', color: 'var(--color-text-primary)', marginBottom: '2px' }}>{m.nameLocal || m.name}</strong>
                    <span style={{ color: 'var(--color-text-secondary)' }}>{m.foodAdviceLocal || m.foodAdvice}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Follow-up Reminder setting card */}
          <div className="glass-card" style={{ padding: '20px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px', color: 'var(--color-accent)' }}>
              <Calendar size={18} />
              <span>{labels.reminderTitle}</span>
            </h3>

            <form onSubmit={handleReminderSubmit} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <input
                type="date"
                required
                value={reminderDate}
                onChange={(e) => setReminderDate(e.target.value)}
                style={{
                  background: 'var(--color-bg-tertiary)',
                  color: 'var(--color-text-primary)',
                  border: '1px solid var(--color-glass-border)',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  fontSize: '13px',
                  outline: 'none'
                }}
              />
              <button type="submit" className="btn btn-primary" style={{ width: 'auto', padding: '8px 20px', fontSize: '13px' }}>
                {labels.reminderBtn}
              </button>

              {reminderSet && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#10b981', fontWeight: 'bold' }}>
                  <Check size={16} />
                  <span>{labels.reminderSuccess}</span>
                </div>
              )}
            </form>
          </div>

        </div>
      )}
    </div>
  );
};
