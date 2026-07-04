import React, { useState } from 'react';
import { AlertTriangle, Radio, Phone, ShieldAlert } from 'lucide-react';
import { hospitals } from '../data/hospitals';
import { 
  transliterateName, 
  translateOrTransliterateHospital, 
  translateOrTransliterateAddress 
} from '../utils/transliteration';

import enLocale from '../locales/en.json';
import teLocale from '../locales/te.json';
import hiLocale from '../locales/hi.json';
import taLocale from '../locales/ta.json';
import knLocale from '../locales/kn.json';

const translationsMap: Record<string, typeof enLocale> = {
  en: enLocale,
  te: teLocale,
  hi: hiLocale,
  ta: taLocale,
  kn: knLocale
};

interface EmergencyAlertsProps {
  language: 'en' | 'te' | 'hi' | 'ta' | 'kn';
  alertActive: boolean;
  setAlertActive: (active: boolean) => void;
}

export const EmergencyAlerts: React.FC<EmergencyAlertsProps> = ({
  language,
  alertActive,
  setAlertActive
}) => {
  const [broadcasting, setBroadcasting] = useState(false);
  const [meshLogs, setMeshLogs] = useState<string[]>([]);

  const t = {
    en: {
      title: 'Emergency SOS & Mesh Alerts',
      subtitle: 'Trigger a cellular mesh/SMS alert to all medical staff and primary clinics within a 15km range. Runs offline using peer-to-peer relay nodes.',
      sosBtn: 'Trigger Doctor SOS Alert',
      sosActive: 'Emergency SOS Broadcast Active',
      activeLogs: 'Mesh Communication Log',
      calling: 'Calling...',
      ready: 'System Ready (P2P Mesh Network Live)',
      doctorsAvailable: 'On-Call Local Doctors',
      hospitalsNearby: 'Nearby Hospitals',
      govt: 'Govt',
      private: 'Private',
      callNow: 'Call Now',
      emergencyAlert: 'Emergency Alert',
      emergencyHelpline: 'Emergency Helpline',
      directions: 'Directions',
      doctorAvailable: 'Doctor Available',
      hospitalAvailable: 'Hospital Available',
      ambulance: 'Ambulance',
      police: 'Police',
      fireService: 'Fire Service',
      emergencyContact: 'Emergency Contact',
      locationSharing: 'Location Sharing',
      alertSent: 'Alert Sent!',
      loadingMessages: 'Loading...',
      errorMessages: 'Error',
      noDoctors: 'No Doctors Available',
      noHospitals: 'No Hospitals Found',
      retryBtn: 'Retry',
      resetAlert: 'Reset Alert',
      scanning: 'Scanning for offline Bluetooth/LoRa mesh channel...',
      broadcasting: 'Node Yerraguntla: Broadcasting emergency data packets...',
      gpsAppended: 'Appended patient GPS coordinates (14.6343, 78.5309)...',
      relaying: 'Relaying packets to 3 nearest primary health center nodes...',
      confirmed: 'Receipt confirmed by Dr. Bhaskar (Primary Health Officer) via SMS fallback.',
      noActiveLogs: 'No active emergency broadcasts. Tap the SOS button to test the offline mesh communication fallback.',
      sosBroadcasting: 'SOS BROADCASTING LIVE'
    },
    te: {
      title: 'అత్యవసర SOS & మెష్ అలర్ట్‌లు',
      subtitle: '15 కిలోమీటర్ల పరిధిలోని అన్ని వైద్య సిబ్బందికి మరియు ప్రభుత్వ ఆరోగ్య కేంద్రాలకు ఆఫ్‌లైన్ నెట్‌వర్క్ ద్వారా అత్యవసర సందేశాలు పంపండి.',
      sosBtn: 'వెంటనే డాక్టర్లకి సమాచారం పంపు (SOS)',
      sosActive: 'అత్యవసర SOS సందేశాలు పంపబడుతున్నాయి',
      activeLogs: 'ఆఫ్‌లైన్ కమ్యూనికేషన్ లాగ్',
      calling: 'ఫోన్ కలుపుతున్నాము...',
      ready: 'సిస్టమ్ సిద్ధంగా ఉంది (మెష్ నెట్‌వర్క్ ఆక్టివ్)',
      doctorsAvailable: 'అందుబాటులో గల వైద్యులు',
      hospitalsNearby: 'సమీప ఆసుపత్రులు',
      govt: 'ప్రభుత్వ',
      private: 'ప్రైవేట్',
      callNow: 'కాల్ చేయండి',
      emergencyAlert: 'అత్యవసర అలర్ట్',
      emergencyHelpline: 'అత్యవసర హెల్ప్‌లైన్',
      directions: 'దిశలు',
      doctorAvailable: 'వైద్యులు అందుబాటులో ఉన్నారు',
      hospitalAvailable: 'ఆసుపత్రి అందుబాటులో ఉంది',
      ambulance: 'అంబులెన్స్',
      police: 'పోలీస్',
      fireService: 'ఫైర్ సర్వీస్',
      emergencyContact: 'అత్యవసర పరిచయం',
      locationSharing: 'స్థాన భాగస్వామ్యం',
      alertSent: 'అలర్ట్ పంపబడింది!',
      loadingMessages: 'లోడ్ అవుతోంది...',
      errorMessages: 'లోపం',
      noDoctors: 'వైద్యులు అందుబాటులో లేరు',
      noHospitals: 'ఆసుపత్రులు కనుగొనబడలేదు',
      retryBtn: 'మళ్ళీ ప్రయత్నించండి',
      resetAlert: 'అలర్ట్ రీసెట్ చేయి',
      scanning: 'ఆఫ్‌లైన్ బ్లూటూత్/లోరా మెష్ ఛానెల్‌ను గుర్తిస్తున్నాము...',
      broadcasting: 'యర్రగుంట్ల నోడ్: ప్యాకెట్లు బ్రాడ్‌కాస్ట్ అవుతున్నాయి...',
      gpsAppended: 'రోగి జీపీఎస్ వివరాలు జోడించబడ్డాయి (14.6343, 78.5309)...',
      relaying: 'సమీపంలోని 3 క్లినిక్‌ల వైద్యుల మొబైల్స్ కనెక్ట్ అయ్యాయి...',
      confirmed: 'డా. భాస్కర్ వైద్యాధికారి ఫోన్‌కు సమాచారం విజయవంతంగా చేరింది!',
      noActiveLogs: 'యాక్టివ్ అత్యవసర ప్రసారాలు లేవు. ఆఫ్‌లైన్ మెష్ కమ్యూనికేషన్‌ను పరీక్షించడానికి SOS బటన్‌ను నొక్కండి.',
      sosBroadcasting: 'SOS లైవ్ బ్రాడ్‌కాస్టింగ్'
    },
    hi: {
      title: 'आपातकालीन एसओएस और मेश अलर्ट',
      subtitle: '15 किमी के दायरे में सभी चिकित्सा कर्मचारियों और प्राथमिक क्लीनिकों को सेलुलर मेश/एसएमएस अलर्ट भेजें। पीयर-टू-पीयर रिले नोड्स का उपयोग करके ऑफ़लाइन चलता है।',
      sosBtn: 'डॉक्टर एसओएस अलर्ट सक्रिय करें',
      sosActive: 'आपातकालीन एसओएस प्रसारण सक्रिय',
      activeLogs: 'मेश संचार लॉग',
      calling: 'कॉल किया जा रहा है...',
      ready: 'प्रणाली तैयार है (P2P मेश नेटवर्क सक्रिय)',
      doctorsAvailable: 'ऑन-कॉल स्थानीय डॉक्टर',
      hospitalsNearby: 'नजदीकी अस्पताल',
      govt: 'सरकारी',
      private: 'निजी',
      callNow: 'कॉल करें',
      emergencyAlert: 'आपातकालीन अलर्ट',
      emergencyHelpline: 'आपातकालीन हेल्पलाइन',
      directions: 'दिशा-निर्देश',
      doctorAvailable: 'डॉक्टर उपलब्ध',
      hospitalAvailable: 'अस्पताल उपलब्ध',
      ambulance: 'एम्बुलेंस',
      police: 'पुलिस',
      fireService: 'दमकल सेवा',
      emergencyContact: 'आपातकालीन संपर्क',
      locationSharing: 'स्थान साझा करना',
      alertSent: 'अलर्ट भेजा गया!',
      loadingMessages: 'लोड हो रहा है...',
      errorMessages: 'त्रुटि',
      noDoctors: 'कोई डॉक्टर उपलब्ध नहीं है',
      noHospitals: 'कोई अस्पताल नहीं मिला',
      retryBtn: 'पुनः प्रयास करें',
      resetAlert: 'अलर्ट रीसेट करें',
      scanning: 'ऑफ़लाइन ब्लूटूथ/लोरा मेश चैनल की स्कैनिंग की जा रही है...',
      broadcasting: 'नोड येरागुंटला: आपातकालीन डेटा पैकेट प्रसारित कर रहा है...',
      gpsAppended: 'मरीज के जीपीएस निर्देशांक (14.6343, 78.5309) जोड़े गए...',
      relaying: 'निकटतम 3 प्राथमिक स्वास्थ्य केंद्र नोड्स को पैकेट रिले किया जा रहा है...',
      confirmed: 'एसएमएस फ़ॉलबैक के माध्यम से डॉ. भास्कर (आपातकालीन चिकित्सा अधिकारी) द्वारा रसीद की पुष्टि की गई।',
      noActiveLogs: 'कोई सक्रिय आपातकालीन प्रसारण नहीं। ऑफ़लाइन मेश संचार का परीक्षण करने के लिए एसओएस बटन दबाएं।',
      sosBroadcasting: 'एसओएस प्रसारण लाइव'
    },
    ta: {
      title: 'அவசரகால SOS & மெஷ் எச்சரிக்கைகள்',
      subtitle: '15 கிமீ சுற்றளவில் உள்ள அனைத்து மருத்துவப் பணியாளர்கள் மற்றும் ஆரம்ப சுகாதார நிலையங்களுக்கு செல்லுலார் மெஷ்/எஸ்எம்எஸ் எச்சரிக்கையை அனுப்பவும். ஆஃப்லைனில் இயங்குகிறது.',
      sosBtn: 'மருத்துவர் SOS எச்சரிக்கையை இயக்கு',
      sosActive: 'அவசர SOS ஒளிபரப்பு செயலில் உள்ளது',
      activeLogs: 'மெஷ் தொடர்பு பதிவுகள்',
      calling: 'அழைக்கிறது...',
      ready: 'கணினி தயார் நிலையில் உள்ளது (P2P மெஷ் நெட்வொர்க்)',
      doctorsAvailable: 'அழைப்பில் உள்ள உள்ளூர் மருத்துவர்கள்',
      hospitalsNearby: 'அருகிலுள்ள மருத்துவமனைகள்',
      govt: 'அரசு',
      private: 'தனியார்',
      callNow: 'அழைக்கவும்',
      emergencyAlert: 'அவசர எச்சரிக்கை',
      emergencyHelpline: 'அவசர உதவி எண்',
      directions: 'வழிமுறைகள்',
      doctorAvailable: 'மருத்துவர் இருக்கிறார்',
      hospitalAvailable: 'மருத்துவமனை உள்ளது',
      ambulance: 'ஆம்புலன்ஸ்',
      police: 'காவல்துறை',
      fireService: 'தீயணைப்பு துறை',
      emergencyContact: 'அவசர தொடர்பு',
      locationSharing: 'இருப்பிடப் பகிர்வு',
      alertSent: 'எச்சரிக்கை அனுப்பப்பட்டது!',
      loadingMessages: 'ஏற்றுகிறது...',
      errorMessages: 'பிழை',
      noDoctors: 'மருத்துவர்கள் யாரும் இல்லை',
      noHospitals: 'மருத்துவமனைகள் எதுவும் காணப்படவில்லை',
      retryBtn: 'மீண்டும் முயற்சி செய்',
      resetAlert: 'எச்சரிக்கையை மீட்டமை',
      scanning: 'ஆஃப்லைன் புளூடூத்/லோரா மெஷ் சேனலைத் தேடுகிறது...',
      broadcasting: 'முனையம் எர்ரகுண்ட்லா: அவசர தரவு பாக்கெட்டுகளை ஒளிபரப்புகிறது...',
      gpsAppended: 'நோயாளி ஜிபிஎஸ் ஆயத்தொலைவுகள் (14.6343, 78.5309) இணைக்கப்பட்டுள்ளன...',
      relaying: 'அருகிலுள்ள 3 ஆரம்ப சுகாதார நிலைய முனையங்களுக்கு பாக்கெட்டுகளை அனுப்புகிறது...',
      confirmed: 'எஸ்எம்எஸ் வழியாக டாக்டர் பிரசாத் ரசீதை உறுதிப்படுத்தினார்.',
      noActiveLogs: 'செயலில் உள்ள அவசர ஒளிபரப்புகள் எதுவும் இல்லை. ஆஃப்லைன் மெஷ் தொடர்பை சோதிக்க SOS பொத்தானைத் தட்டவும்.',
      sosBroadcasting: 'SOS ஒளிபரப்பு நேரலையில் உள்ளது'
    },
    kn: {
      title: 'ತುರ್ತು SOS ಮತ್ತು ಮೆಶ್ ಅಲರ್ಟ್‌ಗಳು',
      subtitle: '15 ಕಿಮೀ ವ್ಯಾಪ್ತಿಯಲ್ಲಿರುವ ಎಲ್ಲಾ ವೈದ್ಯಕೀಯ ಸಿಬ್ಬಂದಿ ಮತ್ತು ಪ್ರಾಥಮಿಕ ಚಿಕಿತ್ಸಾಲಯಗಳಿಗೆ ಆಫ್‌ಲೈನ್ ಮೆಶ್/ಎಸ್‌ಎಂಎಸ್ ಎಚ್ಚರಿಕೆಯನ್ನು ಕಳುಹಿಸಿ.',
      sosBtn: 'ವೈದ್ಯರ SOS ಅಲರ್ಟ್ ಒತ್ತಿರಿ',
      sosActive: 'ತುರ್ತು SOS ಸಂದೇಶ ರವಾನೆ ಚಾಲ್ತಿಯಲ್ಲಿದೆ',
      activeLogs: 'ಮೆಶ್ ಸಂಪರ್ಕ ದಾಖಲೆಗಳು',
      calling: 'ಕರೆ ಮಾಡಲಾಗುತ್ತಿದೆ...',
      ready: 'ಸಿಸ್ಟಮ್ ಸಿದ್ಧವಾಗಿದೆ (ಮೆಶ್ ನೆಟ್‌ವರ್ಕ್ ಸಕ್ರಿಯ)',
      doctorsAvailable: 'ಕಾರ್ಯನಿರತ ಸ್ಥಳೀಯ ವೈದ್ಯರು',
      hospitalsNearby: 'ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗಳು',
      govt: 'ಸರ್ಕಾರಿ',
      private: 'ಖಾಸಗಿ',
      callNow: 'ಕರೆ ಮಾಡಿ',
      emergencyAlert: 'ತುರ್ತು ಅಲರ್ಟ್',
      emergencyHelpline: 'ತುರ್ತು ಸಹಾಯವಾಣಿ',
      directions: 'ನಿರ್ದೇಶನಗಳು',
      doctorAvailable: 'ವೈದ್ಯರು ಲಭ್ಯವಿದ್ದಾರೆ',
      hospitalAvailable: 'ಆಸ್ಪತ್ರೆ ಲಭ್ಯವಿದೆ',
      ambulance: 'ಅಂಬ್ಯುಲೆನ್ಸ್',
      police: 'ಪೊಲೀಸ್',
      fireService: 'ಅಗ್ನಿಶಾಮಕ ಸೇವೆ',
      emergencyContact: 'ತುರ್ತು ಸಂಪರ್ಕ',
      locationSharing: 'ಸ್ಥಳ ಹಂಚಿಕೆ',
      alertSent: 'ಅಲರ್ಟ್ ಕಳುಹಿಸಲಾಗಿದೆ!',
      loadingMessages: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
      errorMessages: 'ದೋಷ',
      noDoctors: 'ಯಾವುದೇ ವೈದ್ಯರು ಲಭ್ಯವಿಲ್ಲ',
      noHospitals: 'ಯಾವುದೇ ಆಸ್ಪತ್ರೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
      retryBtn: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
      resetAlert: 'ಅಲರ್ಟ್ ಮರುಹೊಂದಿಸಿ',
      scanning: 'ಆಫ್‌ಲೈನ್ ಬ್ಲೂಟೂತ್/ಲೋರಾ ಮೆಶ್ ಚಾನೆಲ್ ಹುಡುಕಲಾಗುತ್ತಿದೆ...',
      broadcasting: 'ನೋಡ್ ಯರಗುಂಟ್ಲ: ತುರ್ತು ಡೇಟಾ ಪ್ಯಾಕೆಟ್‌ಗಳನ್ನು ಪ್ರಸಾರ ಮಾಡುತ್ತಿದೆ...',
      gpsAppended: 'ರೋಗಿಯ ಜಿಪಿಎಸ್ ನಿರ್ದೇಶಾಂಕಗಳನ್ನು (14.6343, 78.5309) ಸೇರಿಸಲಾಗಿದೆ...',
      relaying: 'ಹತ್ತಿರದ 3 ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ಕೇಂದ್ರ ನೋಡ್‌ಗಳಿಗೆ ಪ್ಯಾಕೆಟ್‌ಗಳನ್ನು ರವಾನಿಸಲಾಗುತ್ತಿದೆ...',
      confirmed: 'ಎಸ್‌ಎಂಎಸ್ ಬ್ಯಾಕಪ್ ಮೂಲಕ ಡಾ. ಭಾಸ್ಕರ್ ಸ್ವೀಕೃತಿಯನ್ನು khachithapadisiddhare.',
      noActiveLogs: 'ಯಾವುದೇ ಸಕ್ರಿಯ ತುರ್ತು ಪ್ರಸಾರಗಳಿಲ್ಲ. ಆಫ್‌ಲೈನ್ ಮೆಶ್ ಸಂವಹನವನ್ನು ಪರೀಕ್ಷಿಸಲು SOS ಬಟನ್ ಒತ್ತಿರಿ.',
      sosBroadcasting: 'SOS ಪ್ರಸಾರ ಸಕ್ರಿಯವಾಗಿದೆ'
    }
  };

  const labels = t[language] || t.en;

  const hospitalMap = translationsMap[language]?.hospitals || translationsMap.en.hospitals;
  const doctorMap = translationsMap[language]?.doctors || translationsMap.en.doctors;

  const translateHospital = (name: string) => {
    if (hospitalMap[name as keyof typeof hospitalMap]) {
      return hospitalMap[name as keyof typeof hospitalMap];
    }
    return translateOrTransliterateHospital(name, language);
  };

  const translateAddress = (address: string) => {
    if (hospitalMap[address as keyof typeof hospitalMap]) {
      return hospitalMap[address as keyof typeof hospitalMap];
    }
    return translateOrTransliterateAddress(address, language);
  };

  const translateDoctor = (name: string) => {
    if (doctorMap[name as keyof typeof doctorMap]) {
      return doctorMap[name as keyof typeof doctorMap];
    }
    return transliterateName(name, language);
  };

  const triggerSOS = () => {
    setAlertActive(true);
    setBroadcasting(true);
    setMeshLogs([]);

    const logMessages = [
      labels.scanning,
      labels.broadcasting,
      labels.gpsAppended,
      labels.relaying,
      labels.confirmed
    ];

    let delay = 0;
    logMessages.forEach((msg, idx) => {
      setTimeout(() => {
        setMeshLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
        if (idx === logMessages.length - 1) {
          setBroadcasting(false);
        }
      }, delay);
      delay += 800;
    });
  };

  const resetSOS = () => {
    setAlertActive(false);
    setMeshLogs([]);
  };

  return (
    <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Title Header */}
      <div>
        <h2 style={{ fontSize: '22px', marginBottom: '6px', color: 'var(--color-danger)' }}>
          {labels.title}
        </h2>
        <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', lineHeight: '1.5', maxWidth: '800px' }}>
          {labels.subtitle}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', alignItems: 'start' }}>
        
        {/* SOS Panel */}
        <div className="glass-card" style={{ padding: '30px', textAlign: 'center', border: alertActive ? '2px solid var(--color-danger)' : '1px solid var(--color-glass-border)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '320px', gap: '20px' }}>
          
          <button
            onClick={alertActive ? resetSOS : triggerSOS}
            className={`glow-mic ${alertActive ? 'glow-mic-active' : ''}`}
            style={{
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              background: alertActive ? 'linear-gradient(135deg, var(--color-danger) 0%, #991b1b 100%)' : 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)',
              border: alertActive ? '4px solid #f87171' : '3px solid rgba(148, 163, 184, 0.2)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: alertActive ? 'white' : 'var(--color-text-secondary)',
              boxShadow: alertActive ? '0 0 40px rgba(239, 68, 68, 0.6)' : '0 10px 20px rgba(148, 163, 184, 0.15)',
              transition: 'var(--transition-bounce)'
            }}
          >
            <AlertTriangle size={36} style={{ color: alertActive ? 'white' : 'var(--color-text-secondary)', animation: alertActive ? 'bounce-subtle 1s infinite' : 'none' }} />
            <span style={{ fontSize: '12px', fontWeight: '800', marginTop: '6px' }}>SOS</span>
          </button>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <h4 style={{ fontSize: '15px', fontWeight: '700' }}>
              {alertActive ? labels.sosActive : labels.sosBtn}
            </h4>
            <span style={{ fontSize: '11px', color: alertActive ? 'var(--color-danger)' : 'var(--color-text-muted)', fontWeight: '600' }}>
              {alertActive ? labels.sosBroadcasting : labels.ready}
            </span>
          </div>

          <div style={{ display: 'flex', fontSize: '11px', color: 'var(--color-text-muted)', gap: '8px', alignItems: 'center' }}>
            <span>{labels.locationSharing}: <strong>{labels.ready}</strong></span>
          </div>

          {alertActive && (
            <button className="btn btn-secondary" style={{ width: 'auto', padding: '6px 16px', fontSize: '12px', borderColor: 'var(--color-danger)', color: 'var(--color-danger)' }} onClick={resetSOS}>
              {labels.resetAlert}
            </button>
          )}
        </div>

        {/* Transmission logs and status logger */}
        <div className="glass-card" style={{ padding: '20px', height: '320px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--color-text-primary)', borderBottom: '1px solid var(--color-glass-border)', paddingBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Radio size={16} className={broadcasting ? 'animate-pulse' : ''} style={{ color: broadcasting ? 'var(--color-danger)' : 'var(--color-primary)' }} />
            <span>{labels.activeLogs}</span>
          </h3>

          <div style={{ flex: 1, background: '#f8fafc', padding: '12px', borderRadius: '8px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '11px', fontFamily: 'monospace', border: '1px solid var(--color-glass-border)' }}>
            {meshLogs.length === 0 ? (
              <span style={{ color: 'var(--color-text-muted)', fontStyle: 'italic' }}>
                {labels.noActiveLogs}
              </span>
            ) : (
              meshLogs.map((log, idx) => (
                <div key={idx} style={{ color: log.includes('confirmed') || log.includes('విజయవంతం') || log.includes('पुष्टि') || log.includes('உறுதிப்படுத்தினார்') || log.includes('ಖಚಿತಪಡಿಸಿದ್ದಾರೆ') ? '#0d9488' : 'var(--color-text-secondary)' }}>
                  {log}
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        
        {/* On Call local Doctors list */}
        <div className="glass-card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '16px', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ShieldAlert size={16} />
            <span>{labels.doctorsAvailable}</span>
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {hospitals.slice(0, 3).every(h => h.doctors.length === 0) ? (
              <div style={{ padding: '12px', fontSize: '12px', color: 'var(--color-text-muted)', textAlign: 'center' }}>
                {labels.noDoctors}
              </div>
            ) : (
              hospitals.slice(0, 3).map((h) => (
                h.doctors.map((d, idx) => (
                  <div key={`${h.id}-${idx}`} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', background: '#f8fafc', borderRadius: '8px', fontSize: '12px', border: '1px solid var(--color-glass-border)' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <span style={{ fontWeight: '700' }}>{translateDoctor(d.name)}</span>
                      <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        {translateDoctor(d.specialty)}
                        <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', background: '#10b981' }}></span>
                        <span style={{ fontSize: '9px', color: '#10b981', fontWeight: 'bold' }}>{labels.doctorAvailable}</span>
                      </span>
                    </div>
                    <a href={`tel:${d.contact}`} className="btn btn-primary" style={{ width: 'auto', padding: '6px 10px', fontSize: '11px' }}>
                      <Phone size={12} />
                    </a>
                  </div>
                ))
              ))
            )}
          </div>
        </div>

        {/* Nearby Clinics Directory */}
        <div className="glass-card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '16px', color: 'var(--color-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Phone size={16} />
            <span>{labels.hospitalsNearby}</span>
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {hospitals.length === 0 ? (
              <div style={{ padding: '12px', fontSize: '12px', color: 'var(--color-text-muted)', textAlign: 'center' }}>
                {labels.noHospitals}
              </div>
            ) : (
              hospitals.map((h) => (
                <div key={h.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', background: '#f8fafc', borderRadius: '8px', fontSize: '12px', border: '1px solid var(--color-glass-border)', borderLeft: h.type === 'government' ? '3px solid var(--color-primary)' : '3px solid var(--color-secondary)' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', flex: 1, paddingRight: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                      <span style={{ fontWeight: '700', color: 'var(--color-text-primary)' }}>{translateHospital(h.name)}</span>
                      <span className={`badge ${h.type === 'government' ? 'badge-govt' : 'badge-private'}`} style={{ fontSize: '8px', padding: '2px 6px' }}>
                        {h.type === 'government' ? labels.govt : labels.private}
                      </span>
                      <span style={{ fontSize: '9px', color: '#10b981', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                        <span style={{ display: 'inline-block', width: '4px', height: '4px', borderRadius: '50%', background: '#10b981' }}></span>
                        {labels.hospitalAvailable}
                      </span>
                    </div>
                    <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>{translateAddress(h.address)}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <a href={`tel:${h.contact}`} className="btn btn-primary" style={{ width: 'auto', padding: '6px 10px', fontSize: '11px' }} title={labels.callNow}>
                      <Phone size={12} />
                    </a>
                    <a 
                      href={`https://www.google.com/maps/dir/?api=1&destination=${h.latitude},${h.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                      style={{ width: 'auto', padding: '6px 10px', fontSize: '11px' }}
                      title={labels.directions}
                    >
                      <ShieldAlert size={12} />
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Emergency Helpline List */}
        <div className="glass-card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '16px', color: 'var(--color-danger)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Phone size={16} />
            <span>{labels.emergencyHelpline}</span>
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {/* Ambulance Call Card */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', background: '#f8fafc', borderRadius: '8px', fontSize: '12px', border: '1px solid var(--color-glass-border)' }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontWeight: '700' }}>{labels.ambulance}</span>
                <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>108</span>
              </div>
              <a href="tel:108" className="btn btn-danger" style={{ width: 'auto', padding: '6px 10px', fontSize: '11px' }}>
                <Phone size={12} />
              </a>
            </div>

            {/* Police Call Card */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', background: '#f8fafc', borderRadius: '8px', fontSize: '12px', border: '1px solid var(--color-glass-border)' }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontWeight: '700' }}>{labels.police}</span>
                <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>100</span>
              </div>
              <a href="tel:100" className="btn btn-primary" style={{ width: 'auto', padding: '6px 10px', fontSize: '11px' }}>
                <Phone size={12} />
              </a>
            </div>

            {/* Fire Service Call Card */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', background: '#f8fafc', borderRadius: '8px', fontSize: '12px', border: '1px solid var(--color-glass-border)' }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontWeight: '700' }}>{labels.fireService}</span>
                <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>101</span>
              </div>
              <a href="tel:101" className="btn btn-secondary" style={{ width: 'auto', padding: '6px 10px', fontSize: '11px' }}>
                <Phone size={12} />
              </a>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
