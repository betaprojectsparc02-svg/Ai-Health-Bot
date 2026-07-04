import React, { useState, useEffect, useRef } from 'react';
import { Mic, MessageSquare, FileText, AlertTriangle, PhoneCall, BookOpen, Heart, Shield, User, Wifi, WifiOff, LogOut, Compass, Globe } from 'lucide-react';
import { LanguageSelector } from './LanguageSelector';
import { transliterateName } from '../utils/transliteration';

interface DashboardLayoutProps {
  children: React.ReactNode;
  activeTab: 'voice' | 'chat' | 'prescription' | 'alerts' | 'hospitals' | 'glossary';
  setActiveTab: (tab: 'voice' | 'chat' | 'prescription' | 'alerts' | 'hospitals' | 'glossary') => void;
  language: 'en' | 'te' | 'hi' | 'ta' | 'kn';
  setLanguage: (lang: 'en' | 'te' | 'hi' | 'ta' | 'kn') => void;
  isOffline: boolean;
  setIsOffline: (state: boolean) => void;
  onLogout: () => void;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  activeTab,
  setActiveTab,
  language,
  setLanguage,
  isOffline,
  setIsOffline,
  onLogout
}) => {
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Load user data on mount
  const [userData] = useState(() => {
    const saved = localStorage.getItem('health_assistant_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return null;
  });

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowProfileDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const t = {
    en: {
      userProfile: "User Profile",
      name: "Name",
      age: "Age",
      gender: "Gender",
      village: "Village",
      language: "Language",
      location: "Location",
      enabled: "Enabled",
      disabled: "Disabled",
      logout: "Logout",
      cancel: "Cancel",
      confirmTitle: "Confirm Logout",
      confirmMsg: "Are you sure you want to logout?",
      roleWorker: "Role: Health Worker",
      genderMale: "Male",
      genderFemale: "Female",
      genderOther: "Other",
      genderNotSpecified: "Not Specified",
      voiceAssistant: "Voice Assistant",
      symptomChecker: "Symptom Checker",
      prescriptionAnalysis: "Prescription Analysis",
      nearbyHospitals: "Nearby Hospitals",
      translationGlossary: "Translation & Glossary",
      emergencyAlerts: "Emergency Alerts",
      logOutBtn: "Log Out",
      secureOffline: "Secure Offline System",
      secureOfflineSub: "Encrypted SQLite local database cache active. SQLite sync logs are safely cached.",
      langNames: {
        en: "English",
        te: "Telugu",
        hi: "Hindi",
        ta: "Tamil",
        kn: "Kannada"
      },
      offlineMode: "Offline Mode",
      onlineSync: "Online Sync Active",
      guestUser: "Guest User"
    },
    te: {
      userProfile: "వినియోగదారు ప్రొఫైల్",
      name: "పేరు",
      age: "వయస్సు",
      gender: "లింగము",
      village: "గ్రామం",
      language: "భాష",
      location: "స్థానం",
      enabled: "సక్రియం చేయబడింది",
      disabled: "నిష్క్రియం చేయబడింది",
      logout: "లాగ్ అవుట్",
      cancel: "రద్దు చేయి",
      confirmTitle: "లాగ్ అవుట్ నిర్ధారణ",
      confirmMsg: "మీరు ఖచ్చితంగా లాగ్ అవుట్ చేయాలనుకుంటున్నారా?",
      roleWorker: "పాత్ర: ఆరోగ్య కార్యకర్త",
      genderMale: "పురుషుడు",
      genderFemale: "స్త్రీ",
      genderOther: "ఇతర",
      genderNotSpecified: "పేర్కొనలేదు",
      voiceAssistant: "వాయిస్ సహాయకుడు",
      symptomChecker: "లక్షణాల చాట్‌బాట్",
      prescriptionAnalysis: "ప్రిస్క్రిప్షన్ విశ్లేషణ",
      nearbyHospitals: "సమీప ఆసుపత్రులు",
      translationGlossary: "భాషా నిఘంటువు",
      emergencyAlerts: "అత్యవసర అలర్ట్‌లు",
      logOutBtn: "లాగ్ అవుట్",
      secureOffline: "సురక్షిత ఆఫ్‌లైన్ సిస్టమ్",
      secureOfflineSub: "ఎన్‌క్రిప్ట్ చేసిన SQLite లోకల్ డేటాబేస్ యాక్టివ్‌గా ఉంది.",
      langNames: {
        en: "ఇంగ్లీష్ (English)",
        te: "తెలుగు (Telugu)",
        hi: "హిందీ (Hindi)",
        ta: "తమిళం (Tamil)",
        kn: "ಕನ್ನಡ (Kannada)"
      },
      offlineMode: "ఆఫ్‌లైన్ మోడ్",
      onlineSync: "ఆన్‌లైన్ లో ఉంది",
      guestUser: "అతిథి వినియోగదారు"
    },
    hi: {
      userProfile: "उपयोगकर्ता प्रोफ़ाइल",
      name: "नाम",
      age: "उम्र",
      gender: "लिंग",
      village: "गांव",
      language: "भाषा",
      location: "स्थान",
      enabled: "सक्षम",
      disabled: "अक्षम",
      logout: "लॉग आउट",
      cancel: "रद्द करें",
      confirmTitle: "लॉग आउट की पुष्टि करें",
      confirmMsg: "क्या आप निश्चित रूप से लॉग आउट करना चाहते हैं?",
      roleWorker: "भूमिका: स्वास्थ्य कार्यकर्ता",
      genderMale: "पुरुष",
      genderFemale: "महिला",
      genderOther: "अन्य",
      genderNotSpecified: "निर्दिष्ट नहीं",
      voiceAssistant: "आवाज सहायक",
      symptomChecker: "लक्षण जांचकर्ता",
      prescriptionAnalysis: "पर्ची विश्लेषण",
      nearbyHospitals: "नजदीकी अस्पताल",
      translationGlossary: "अनुवाद और शब्दावली",
      emergencyAlerts: "आपातकालीन अलर्ट",
      logOutBtn: "लॉग आउट",
      secureOffline: "सुरक्षित ऑफ़लाइन सिस्टम",
      secureOfflineSub: "एन्क्रिप्टेड SQLite स्थानीय डेटाबेस कैश सक्रिय है।",
      langNames: {
        en: "अंग्रेजी (English)",
        te: "तेलुगु (Telugu)",
        hi: "हिन्दी (Hindi)",
        ta: "तमिल (Tamil)",
        kn: "कन्नड़ (Kannada)"
      },
      offlineMode: "ऑफ़लाइन मोड",
      onlineSync: "ऑनलाइन सिंक सक्रिय",
      guestUser: "अतिथि उपयोगकर्ता"
    },
    ta: {
      userProfile: "பயனர் சுயவிவரம்",
      name: "பெயர்",
      age: "வயது",
      gender: "பாலினம்",
      village: "கிராமம்",
      language: "மொழி",
      location: "இருப்பிடம்",
      enabled: "இயக்கப்பட்டது",
      disabled: "முடக்கப்பட்டது",
      logout: "வெளியேறு",
      cancel: "ரத்து செய்",
      confirmTitle: "வெளியேறுவதை உறுதிப்படுத்து",
      confirmMsg: "நீங்கள் நிச்சயமாக வெளியேற விரும்புகிறீர்களா?",
      roleWorker: "பங்கு: சுகாதார ஊழியர்",
      genderMale: "ஆண்",
      genderFemale: "பெண்",
      genderOther: "இதர",
      genderNotSpecified: "குறிப்பிடப்படவில்லை",
      voiceAssistant: "குரல் உதவியாளர்",
      symptomChecker: "அறிகுறி பரிசோதனை",
      prescriptionAnalysis: "மருந்துச்சீட்டு பகுப்பாய்வு",
      nearbyHospitals: "அருகிலுள்ள மருத்துவமனைகள்",
      translationGlossary: "மொழிபெயர்ப்பு & விளக்கம்",
      emergencyAlerts: "அவசர எச்சரிக்கைகள்",
      logOutBtn: "வெளியேறு",
      secureOffline: "பாதுகாப்பான ஆஃப்லைன் சிஸ்டம்",
      secureOfflineSub: "மறைகுறியாக்கப்பட்ட SQLite உள்ளூர் தரவுத்தளம் செயலில் உள்ளது.",
      langNames: {
        en: "ஆங்கிலம் (English)",
        te: "தெலுங்கு (Telugu)",
        hi: "இந்தி (Hindi)",
        ta: "தமிழ் (Tamil)",
        kn: "கன்னடம் (Kannada)"
      },
      offlineMode: "ஆஃப்லைன் பயன்முறை",
      onlineSync: "ஆன்லைன் ஒத்திசைவு செயலில் உள்ளது",
      guestUser: "விருந்தினர் பயனர்"
    },
    kn: {
      userProfile: "ಬಳಕೆದಾರರ ಪ್ರೊಫೈಲ್",
      name: "ಹೆಸರು",
      age: "ವಯಸ್ಸು",
      gender: "ಲಿಂಗ",
      village: "ಹಳ್ಳಿ",
      language: "ಭಾಷೆ",
      location: "ಸ್ಥಳ",
      enabled: "ಸಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ",
      disabled: "ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ",
      logout: "ಲಾಗ್ ಔಟ್",
      cancel: "ರದ್ದುಮಾಡು",
      confirmTitle: "ಲಾಗ್ ಔಟ್ ಖಚಿತಪಡಿಸಿ",
      confirmMsg: "ನೀವು ಖಚಿತವಾಗಿ ಲಾಗ್ ಔಟ್ ಮಾಡಲು ಬಯಸುವಿರಾ?",
      roleWorker: "ಪಾತ್ರ: ಆರೋಗ್ಯ ಕಾರ್ಯಕರ್ತ",
      genderMale: "ಪುರುಷ",
      genderFemale: "ಮಹಿಳೆ",
      genderOther: "ಇತರೆ",
      genderNotSpecified: "ಉಲ್ಲೇಖಿಸಿಲ್ಲ",
      voiceAssistant: "ಧ್ವನಿ ಸಹಾಯಕ",
      symptomChecker: "ರೋಗಲಕ್ಷಣ ತಪಾಸಕ",
      prescriptionAnalysis: "ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ವಿಶ್ಲೇಷಣೆ",
      nearbyHospitals: "ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗಳು",
      translationGlossary: "ಅನುವಾದ ಮತ್ತು ಶಬ್ದಕೋಶ",
      emergencyAlerts: "ತುರ್ತು ಅಲರ್ಟ್‌ಗಳು",
      logOutBtn: "ಲಾಗ್ ಔಟ್",
      secureOffline: "ಸುರಕ್ಷಿತ ಆಫ್‌ಲೈನ್ ಸಿಸ್ಟಮ್",
      secureOfflineSub: "ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಲಾದ SQLite ಸ್ಥಳೀಯ ಡೇಟಾಬೇಸ್ ಸಕ್ರಿಯವಾಗಿದೆ.",
      langNames: {
        en: "ಇಂಗ್ಲಿಷ್ (English)",
        te: "ತೆಲುಗು (Telugu)",
        hi: "ಹಿಂದಿ (Hindi)",
        ta: "ತಮಿಳು (Tamil)",
        kn: "ಕನ್ನಡ (Kannada)"
      },
      offlineMode: "ಆಫ್‌ಲೈನ್ ಮೋಡ್",
      onlineSync: "ಆನ್‌ಲೈನ್ ಸಿಂಕ್ ಸಕ್ರಿಯವಾಗಿದೆ",
      guestUser: "ಅತಿಥಿ ಬಳಕೆದಾರ"
    }
  };

  const labels = t[language] || t.en;

  const menuItems = [
    { id: 'voice', label: labels.voiceAssistant, icon: Mic },
    { id: 'chat', label: labels.symptomChecker, icon: MessageSquare },
    { id: 'prescription', label: labels.prescriptionAnalysis, icon: FileText },
    { id: 'hospitals', label: labels.nearbyHospitals, icon: PhoneCall },
    { id: 'glossary', label: labels.translationGlossary, icon: BookOpen },
    { id: 'alerts', label: labels.emergencyAlerts, icon: AlertTriangle, danger: true }
  ];

  // Resolve user details
  const rawName = userData?.name || labels.guestUser || 'Guest User';
  const displayUserName = userData?.name ? transliterateName(rawName, language) : rawName;
  
  const rawVillage = userData?.villageName || '';
  const displayVillage = rawVillage ? transliterateName(rawVillage, language) : '';

  const displayAge = userData?.age || '';
  
  // Resolve Gender string
  let displayGender = userData ? labels.genderNotSpecified : '';
  if (userData?.gender === 'Male') displayGender = labels.genderMale;
  else if (userData?.gender === 'Female') displayGender = labels.genderFemale;
  else if (userData?.gender === 'Other') displayGender = labels.genderOther;

  // Resolve Location Status
  const isLocationEnabled = userData?.latitude !== undefined && userData?.latitude !== null && userData?.longitude !== null;
  const locationStatusText = isLocationEnabled ? labels.enabled : labels.disabled;

  const handleConfirmLogout = () => {
    localStorage.removeItem('health_assistant_user');
    sessionStorage.removeItem('health_assistant_auth');
    onLogout();
    setShowLogoutConfirm(false);
  };

  return (
    <div className="dashboard-container" style={{ display: 'flex', flexDirection: 'column', width: '100vw', height: '100vh', background: 'var(--color-bg-primary)', overflow: 'hidden' }}>
      
      {/* Top Navigation Bar */}
      <header className="dashboard-header" style={{
        height: '70px',
        background: 'rgba(255, 255, 255, 0.9)',
        borderBottom: '1px solid var(--color-glass-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        zIndex: 100,
        backdropFilter: 'blur(12px)'
      }}>
        
        {/* Logo Section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Heart size={20} style={{ color: 'white', fill: 'white' }} />
          </div>
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: '800', letterSpacing: '-0.02em', background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: 0 }}>
              Rural AI Health Assistant
            </h1>
            <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', display: 'block', marginTop: '-2px' }}>
              {language === 'en' ? 'Clinical Offline Mesh System' : 'ఆఫ్‌లైన్ వైద్యాధికారి సిస్టమ్'}
            </span>
          </div>
        </div>

        {/* Global Controls & Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          
          {/* Online/Offline Status and Switch */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: '#f1f5f9', padding: '6px 14px', borderRadius: '10px', border: '1px solid var(--color-glass-border)' }}>
            {isOffline ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-accent)' }}>
                <WifiOff size={16} />
                <span style={{ fontSize: '12px', fontWeight: '700' }}>
                  {labels.offlineMode}
                </span>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-primary)' }}>
                <Wifi size={16} className="animate-pulse" />
                <span style={{ fontSize: '12px', fontWeight: '700' }}>
                  {labels.onlineSync}
                </span>
              </div>
            )}
            
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={!isOffline} 
                onChange={(e) => setIsOffline(!e.target.checked)} 
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          {/* Integrated Language Selection Bar */}
          <LanguageSelector language={language} setLanguage={setLanguage} />

          {/* Clickable Profile Section Wrapper */}
          <div style={{ position: 'relative' }} ref={dropdownRef}>
            <div 
              onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                borderLeft: '1px solid var(--color-glass-border)',
                paddingLeft: '20px',
                cursor: 'pointer',
                userSelect: 'none',
                paddingRight: '8px',
                paddingTop: '4px',
                paddingBottom: '4px',
                borderRadius: '8px',
                transition: 'background-color 0.2s',
                backgroundColor: showProfileDropdown ? 'rgba(0,0,0,0.03)' : 'transparent'
              }}
              title={labels.userProfile}
            >
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                border: '1px solid var(--color-glass-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 8px rgba(2, 132, 199, 0.15)'
              }}>
                <User size={16} style={{ color: 'white' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--color-text-primary)' }}>
                  {displayUserName}
                </span>
                {userData && (
                  <span style={{ fontSize: '10px', color: 'var(--color-text-muted)' }}>
                    {displayVillage ? `${displayVillage}${displayAge ? ` (${displayAge})` : ''}` : labels.roleWorker}
                  </span>
                )}
              </div>
            </div>

            {/* Clickable Profile Dropdown Card */}
            {showProfileDropdown && (
              <div style={{
                position: 'absolute',
                top: '52px',
                right: 0,
                width: '320px',
                background: '#ffffff',
                border: '1px solid var(--color-glass-border)',
                borderRadius: '16px',
                boxShadow: '0 20px 40px rgba(15, 23, 42, 0.12), 0 0 20px rgba(15, 23, 42, 0.04)',
                padding: '24px',
                zIndex: 200,
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                animation: 'slide-down 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
              }}>
                {/* Top Profile Avatar Header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid var(--color-bg-tertiary)', paddingBottom: '16px' }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(2, 132, 199, 0.2)'
                  }}>
                    <User size={22} style={{ color: 'white' }} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '15px', fontWeight: '800', color: 'var(--color-text-primary)', margin: 0 }}>
                      {displayUserName}
                    </h4>
                    {userData && displayAge && (
                      <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontWeight: '600' }}>
                        {labels.age}: {displayAge}
                      </span>
                    )}
                  </div>
                </div>

                {/* Profile Details List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #f1f5f9', paddingBottom: '6px' }}>
                    <span style={{ color: 'var(--color-text-muted)', fontWeight: '600' }}>{labels.name}:</span>
                    <strong style={{ color: 'var(--color-text-primary)' }}>{displayUserName}</strong>
                  </div>
                  {userData && displayAge && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #f1f5f9', paddingBottom: '6px' }}>
                      <span style={{ color: 'var(--color-text-muted)', fontWeight: '600' }}>{labels.age}:</span>
                      <strong style={{ color: 'var(--color-text-primary)' }}>{displayAge}</strong>
                    </div>
                  )}
                  {userData && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #f1f5f9', paddingBottom: '6px' }}>
                      <span style={{ color: 'var(--color-text-muted)', fontWeight: '600' }}>{labels.gender}:</span>
                      <strong style={{ color: 'var(--color-text-primary)' }}>{displayGender}</strong>
                    </div>
                  )}
                  {userData && displayVillage && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #f1f5f9', paddingBottom: '6px' }}>
                      <span style={{ color: 'var(--color-text-muted)', fontWeight: '600' }}>{labels.village}:</span>
                      <strong style={{ color: 'var(--color-text-primary)' }}>{displayVillage}</strong>
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #f1f5f9', paddingBottom: '6px' }}>
                    <span style={{ color: 'var(--color-text-muted)', fontWeight: '600' }}>{labels.language}:</span>
                    <strong style={{ color: 'var(--color-text-primary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Globe size={12} style={{ color: 'var(--color-secondary)' }} />
                      {labels.langNames[language] || language}
                    </strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #f1f5f9', paddingBottom: '6px' }}>
                    <span style={{ color: 'var(--color-text-muted)', fontWeight: '600' }}>{labels.location}:</span>
                    <strong style={{
                      color: isLocationEnabled ? 'var(--color-secondary)' : 'var(--color-danger)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      <Compass size={12} />
                      {locationStatusText}
                    </strong>
                  </div>
                </div>

                {/* Logout Button */}
                <button
                  onClick={() => {
                    setShowProfileDropdown(false);
                    setShowLogoutConfirm(true);
                  }}
                  className="btn btn-danger"
                  style={{
                    padding: '10px 16px',
                    borderRadius: '12px',
                    fontSize: '13px',
                    fontWeight: '700',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    marginTop: '8px'
                  }}
                >
                  <LogOut size={14} />
                  <span>{labels.logout}</span>
                </button>
              </div>
            )}
          </div>

        </div>

      </header>

      {/* Main Grid: Sidebar + Workspace */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        
        {/* Sidebar Nav */}
        <aside className="dashboard-sidebar" style={{
          width: '260px',
          background: 'rgba(255, 255, 255, 0.75)',
          borderRight: '1px solid var(--color-glass-border)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '20px 12px'
        }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                
                let activeBg = 'rgba(2, 132, 199, 0.08)';
                let activeColor = 'var(--color-primary)';
                if (item.danger) {
                  activeBg = 'rgba(225, 29, 72, 0.08)';
                  activeColor = 'var(--color-danger)';
                }

                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '12px',
                      border: 'none',
                      background: isActive ? activeBg : 'transparent',
                      color: isActive ? activeColor : 'var(--color-text-secondary)',
                      cursor: 'pointer',
                      fontSize: '13px',
                      fontWeight: isActive ? '700' : '500',
                      textAlign: 'left',
                      transition: 'var(--transition-smooth)'
                    }}
                    className="sidebar-btn"
                  >
                    <Icon size={18} style={{ color: isActive ? activeColor : 'var(--color-text-muted)' }} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {/* Sidebar Log Out Button */}
            <button
              onClick={() => setShowLogoutConfirm(true)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                width: '100%',
                padding: '10px 16px',
                borderRadius: '12px',
                border: '1px solid var(--color-glass-border)',
                background: 'rgba(225, 29, 72, 0.05)',
                color: 'var(--color-danger)',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: '600',
                transition: 'var(--transition-smooth)'
              }}
              className="sidebar-btn-danger"
            >
              <LogOut size={16} />
              <span>{labels.logOutBtn}</span>
            </button>

            {/* Sidebar Footer Info */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.5)',
              border: '1px solid var(--color-glass-border)',
              borderRadius: '12px',
              padding: '12px',
              fontSize: '11px',
              color: 'var(--color-text-muted)',
              lineHeight: '1.4'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-primary)', fontWeight: 'bold', marginBottom: '4px' }}>
                <Shield size={12} />
                <span>{labels.secureOffline}</span>
              </div>
              <span>{labels.secureOfflineSub}</span>
            </div>
          </div>

        </aside>

        {/* Content Workspace */}
        <main className="dashboard-content" style={{
          flex: 1,
          overflowY: 'auto',
          background: 'radial-gradient(at 50% 50%, rgba(241, 245, 249, 0.4) 0px, transparent 100%)',
          position: 'relative'
        }}>
          {children}
        </main>

      </div>

      {/* Localized Logout Confirmation Dialog Modal overlay */}
      {showLogoutConfirm && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(15, 23, 42, 0.45)',
          backdropFilter: 'blur(8px)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px'
        }}>
          <div className="glass-card" style={{
            width: '100%',
            maxWidth: '380px',
            padding: '28px 24px',
            borderRadius: '20px',
            boxShadow: '0 20px 50px rgba(15, 23, 42, 0.2)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '20px',
            backgroundColor: '#ffffff',
            animation: 'scale-up 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
          }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              backgroundColor: 'rgba(225, 29, 72, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-danger)'
            }}>
              <AlertTriangle size={28} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--color-text-primary)', margin: 0 }}>
                {labels.confirmTitle}
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', lineHeight: '1.5', margin: 0 }}>
                {labels.confirmMsg}
              </p>
            </div>

            <div style={{ display: 'flex', width: '100%', gap: '10px', marginTop: '4px' }}>
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="btn btn-secondary"
                style={{ flex: 1, padding: '12px', borderRadius: '12px' }}
              >
                {labels.cancel}
              </button>
              <button
                onClick={handleConfirmLogout}
                className="btn btn-danger"
                style={{ flex: 1, padding: '12px', borderRadius: '12px' }}
              >
                {labels.logout}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CSS Animation Keyframes */}
      <style>{`
        @keyframes slide-down {
          from { opacity: 0; transform: translateY(-10px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes scale-up {
          from { opacity: 0; transform: scale(0.92); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>

    </div>
  );
};
