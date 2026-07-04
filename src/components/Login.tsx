import React, { useState } from 'react';
import { Heart, User, Calendar, MapPin, Languages, ArrowRight, AlertTriangle } from 'lucide-react';

interface LoginProps {
  onLoginSuccess: () => void;
  language: 'en' | 'te' | 'hi' | 'ta' | 'kn';
  setLanguage: (lang: 'en' | 'te' | 'hi' | 'ta' | 'kn') => void;
  latitude: number | null;
  longitude: number | null;
}

export const Login: React.FC<LoginProps> = ({
  onLoginSuccess,
  language,
  setLanguage,
  latitude,
  longitude
}) => {
  // Pre-load saved profile data if available
  const [name, setName] = useState(() => {
    const saved = localStorage.getItem('health_assistant_user');
    if (saved) {
      try {
        return JSON.parse(saved).name || '';
      } catch (e) {}
    }
    return '';
  });

  const [age, setAge] = useState<string>(() => {
    const saved = localStorage.getItem('health_assistant_user');
    if (saved) {
      try {
        return JSON.parse(saved).age?.toString() || '';
      } catch (e) {}
    }
    return '';
  });

  const [gender, setGender] = useState<string>(() => {
    const saved = localStorage.getItem('health_assistant_user');
    if (saved) {
      try {
        return JSON.parse(saved).gender || '';
      } catch (e) {}
    }
    return '';
  });

  const [villageName, setVillageName] = useState(() => {
    const saved = localStorage.getItem('health_assistant_user');
    if (saved) {
      try {
        return JSON.parse(saved).villageName || '';
      } catch (e) {}
    }
    return '';
  });

  const [errors, setErrors] = useState<{
    name?: string;
    age?: string;
    villageName?: string;
  }>({});

  const translations = {
    en: {
      title: "User Registration",
      subtitle: "Please enter your details to create your local healthcare profile.",
      nameLabel: "Full Name",
      namePlaceholder: "Enter your full name",
      ageLabel: "Age",
      agePlaceholder: "Enter age (1 - 120)",
      genderLabel: "Gender (Optional)",
      genderPlaceholder: "Select Gender",
      genderMale: "Male",
      genderFemale: "Female",
      genderOther: "Other",
      villageLabel: "Village Name",
      villagePlaceholder: "Enter village name",
      continueBtn: "Continue",
      validationName: "Full name cannot be empty.",
      validationAge: "Age must be a valid number between 1 and 120.",
      validationVillage: "Village name cannot be empty.",
      selectLang: "Select Language",
      footerNotice: "Secure registration. Healthcare records are stored locally on node hubs."
    },
    te: {
      title: "వినియోగదారు నమోదు",
      subtitle: "మీ స్థానిక ఆరోగ్య ప్రొఫైల్‌ను సృష్టించడానికి దయచేసి మీ వివరాలను నమోదు చేయండి.",
      nameLabel: "పూర్తి పేరు",
      namePlaceholder: "మీ పూర్తి పేరు నమోదు చేయండి",
      ageLabel: "వయస్సు",
      agePlaceholder: "వయస్సు నమోదు చేయండి (1 - 120)",
      genderLabel: "లింగము (ఐచ్ఛికం)",
      genderPlaceholder: "లింగమును ఎంచుకోండి",
      genderMale: "పురుషుడు",
      genderFemale: "స్త్రీ",
      genderOther: "ఇతర",
      villageLabel: "గ్రామం పేరు",
      villagePlaceholder: "గ్రామం పేరు నమోదు చేయండి",
      continueBtn: "కొనసాగించు",
      validationName: "పూర్తి పేరు ఖాళీగా ఉండకూడదు.",
      validationAge: "వయస్సు 1 నుండి 120 సంవత్సరాల మధ్య ఉండాలి.",
      validationVillage: "గ్రామం పేరు ఖాళీగా ఉండకూడదు.",
      selectLang: "భాషను ఎంచుకోండి",
      footerNotice: "సురక్షిత నమోదు. ఆరోగ్య రికార్డులు స్థానికంగా నిల్వ చేయబడతాయి."
    },
    hi: {
      title: "उपयोगकर्ता पंजीकरण",
      subtitle: "अपनी स्थानीय स्वास्थ्य प्रोफ़ाइल बनाने के लिए कृपया अपने विवरण दर्ज करें।",
      nameLabel: "पूरा नाम",
      namePlaceholder: "अपना पूरा नाम दर्ज करें",
      ageLabel: "उम्र",
      agePlaceholder: "उम्र दर्ज करें (1 - 120)",
      genderLabel: "लिंग (वैकल्पिक)",
      genderPlaceholder: "लिंग चुनें",
      genderMale: "पुरुष",
      genderFemale: "महिला",
      genderOther: "अन्य",
      villageLabel: "गांव का नाम",
      villagePlaceholder: "गांव का नाम दर्ज करें",
      continueBtn: "जारी रखें",
      validationName: "पूरा नाम खाली नहीं होना चाहिए।",
      validationAge: "उम्र 1 से 120 के बीच होनी चाहिए।",
      validationVillage: "गांव का नाम खाली नहीं होना चाहिए।",
      selectLang: "भाषा चुनें",
      footerNotice: "सुरक्षित पंजीकरण। स्वास्थ्य रिकॉर्ड स्थानीय रूप से संग्रहीत होते हैं।"
    },
    ta: {
      title: "பயனர் பதிவு",
      subtitle: "உங்கள் உள்ளூர் சுகாதார சுயவிவரத்தை உருவாக்க உங்கள் விவரங்களை உள்ளிடவும்.",
      nameLabel: "முழு பெயர்",
      namePlaceholder: "உங்கள் முழு பெயரை உள்ளிடவும்",
      ageLabel: "வயது",
      agePlaceholder: "வயதை உள்ளிடவும் (1 - 120)",
      genderLabel: "பாலினம் (விருப்பத்தேர்வு)",
      genderPlaceholder: "பாலினத்தைத் தேர்ந்தெடுக்கவும்",
      genderMale: "ஆண்",
      genderFemale: "பெண்",
      genderOther: "இதர",
      villageLabel: "கிராமத்தின் பெயர்",
      villagePlaceholder: "கிராமத்தின் பெயரை உள்ளிடவும்",
      continueBtn: "தொடரவும்",
      validationName: "முழு பெயர் காலியாக இருக்கக்கூடாது.",
      validationAge: "வயது 1 முதல் 120 வரை இருக்க வேண்டும்.",
      validationVillage: "கிராமத்தின் பெயர் காலியாக இருக்கக்கூடாது.",
      selectLang: "மொழியைத் தேர்ந்தெடுக்கவும்",
      footerNotice: "பாதுகாப்பான பதிவு. சுகாதார பதிவுகள் உள்நாட்டில் சேமிக்கப்படும்."
    },
    kn: {
      title: "ಬಳಕೆದಾರರ ನೋಂದಣಿ",
      subtitle: "ನಿಮ್ಮ ಸ್ಥಳೀಯ ಆರೋಗ್ಯ ಪ್ರೊಫೈಲ್ ರಚಿಸಲು ದಯವಿಟ್ಟು ನಿಮ್ಮ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.",
      nameLabel: "ಪೂರ್ಣ ಹೆಸರು",
      namePlaceholder: "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
      ageLabel: "ವಯಸ್ಸು",
      agePlaceholder: "ವಯಸ್ಸನ್ನು ನಮೂದಿಸಿ (1 - 120)",
      genderLabel: "ಲಿಂಗ (ಐಚ್ಛಿಕ)",
      genderPlaceholder: "ಲಿಂಗವನ್ನು ಆರಿಸಿ",
      genderMale: "ಪುರುಷ",
      genderFemale: "ಮಹಿಳೆ",
      genderOther: "ಇತರೆ",
      villageLabel: "ಹಳ್ಳಿಯ ಹೆಸರು",
      villagePlaceholder: "ಹಳ್ಳಿಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
      continueBtn: "ಮುಂದುವರಿಯಿರಿ",
      validationName: "ಪೂರ್ಣ ಹೆಸರು ಖಾಲಿ ಇರಬಾರದು.",
      validationAge: "ವಯಸ್ಸು 1 ಮತ್ತು 120 ರ ನಡುವೆ ಇರಬೇಕು.",
      validationVillage: "ಹಳ್ಳಿಯ ಹೆಸರು ಖಾಲಿ ಇರಬಾರದು.",
      selectLang: "ಭಾಷೆ ಆರಿಸಿ",
      footerNotice: "ಸುರಕ್ಷಿತ ನೋಂದಣಿ. ಆರೋಗ್ಯ ದಾಖಲೆಗಳನ್ನು ಸ್ಥಳೀಯವಾಗಿ ಸಂಗ್ರಹಿಸಲಾಗುತ್ತದೆ."
    }
  };

  const t = translations[language] || translations.en;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: typeof errors = {};

    // 1. Validation Name
    if (!name.trim()) {
      newErrors.name = t.validationName;
    }

    // 2. Validation Age
    const parsedAge = parseInt(age, 10);
    if (isNaN(parsedAge) || parsedAge < 1 || parsedAge > 120) {
      newErrors.age = t.validationAge;
    }

    // 3. Validation Village
    if (!villageName.trim()) {
      newErrors.villageName = t.validationVillage;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    // Secure Data Storage
    const userData = {
      name: name.trim(),
      age: parsedAge,
      gender: gender || null,
      villageName: villageName.trim(),
      latitude,
      longitude
    };

    localStorage.setItem('health_assistant_user', JSON.stringify(userData));
    sessionStorage.setItem('health_assistant_auth', 'true');
    onLoginSuccess();
  };

  const langs: { code: 'en' | 'te' | 'hi' | 'ta' | 'kn'; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'te', label: 'తెలుగు' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'ta', label: 'தமிழ்' },
    { code: 'kn', label: 'ಕನ್ನಡ' }
  ];

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      width: '100vw',
      height: '100vh',
      background: '#f0f4f8',
      position: 'relative',
      overflowX: 'hidden',
      overflowY: 'auto',
      padding: '24px 16px'
    }}>
      {/* Background glow filters */}
      <div style={{ position: 'absolute', top: '5%', left: '10%', width: '350px', height: '350px', borderRadius: '50%', background: 'rgba(2, 132, 199, 0.06)', filter: 'blur(80px)', pointerEvents: 'none' }}></div>
      <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: '400px', height: '400px', borderRadius: '50%', background: 'rgba(13, 148, 136, 0.05)', filter: 'blur(90px)', pointerEvents: 'none' }}></div>

      {/* Registration Card Wrapper */}
      <div className="glass-card" style={{
        width: '100%',
        maxWidth: '460px',
        padding: '28px 24px',
        boxShadow: '0 20px 40px rgba(148, 163, 184, 0.1), 0 0 40px rgba(2, 132, 199, 0.02)',
        borderRadius: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        zIndex: 10,
        backgroundColor: '#ffffff'
      }}>
        
        {/* Language selector section */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          borderBottom: '1px solid var(--color-glass-border)',
          paddingBottom: '12px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', fontWeight: '700', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            <Languages size={14} style={{ color: 'var(--color-primary)' }} />
            <span>{t.selectLang}</span>
          </div>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '4px',
            background: 'var(--color-bg-primary)',
            padding: '3px',
            borderRadius: '10px'
          }}>
            {langs.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLanguage(l.code)}
                style={{
                  flex: '1 1 auto',
                  padding: '6px 10px',
                  fontSize: '12px',
                  fontWeight: '600',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  backgroundColor: language === l.code ? 'var(--color-primary)' : 'transparent',
                  color: language === l.code ? 'white' : 'var(--color-text-secondary)',
                  transition: 'var(--transition-smooth)'
                }}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* Logo and Tagline */}
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px rgba(2, 132, 199, 0.15)',
          }}>
            <Heart size={24} style={{ color: 'white', fill: 'white' }} />
          </div>
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: '800', background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: 0 }}>
              {t.title}
            </h2>
            <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)', display: 'block', marginTop: '2px', fontWeight: '500', lineHeight: '1.4' }}>
              {t.subtitle}
            </span>
          </div>

          {/* SPARC Collaboration Tagline & Logo */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              marginTop: '4px',
              padding: '3px 10px',
              background: 'rgba(240, 244, 248, 0.6)',
              borderRadius: '16px',
              border: '1px solid rgba(2, 132, 199, 0.08)'
            }}
          >
            <img
              src="/sparc_logo.jpg"
              alt="SPARC Logo"
              style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                objectFit: 'cover'
              }}
            />
            <span
              style={{
                fontSize: '10px',
                fontWeight: '600',
                color: 'var(--color-text-secondary)'
              }}
            >
              Collaboration with <strong style={{ color: 'var(--color-primary)' }}>SPARC</strong>
            </span>
          </div>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Field 1: Full Name */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <label style={{ fontSize: '14px', fontWeight: '700', color: 'var(--color-text-primary)' }}>
              {t.nameLabel} <span style={{ color: 'var(--color-danger)' }}>*</span>
            </label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              background: 'var(--color-bg-primary)',
              border: errors.name ? '2px solid var(--color-danger)' : '1px solid var(--color-glass-border)',
              borderRadius: '12px',
              padding: '0 16px',
              transition: 'var(--transition-smooth)'
            }}>
              <User size={18} style={{ color: 'var(--color-text-muted)', marginRight: '10px' }} />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.namePlaceholder}
                style={{
                  flex: 1,
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-text-primary)',
                  fontSize: '15px',
                  padding: '14px 0',
                  outline: 'none',
                  fontWeight: '500'
                }}
              />
            </div>
            {errors.name && (
              <span style={{ fontSize: '11px', color: 'var(--color-danger)', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '600' }}>
                <AlertTriangle size={12} />
                {errors.name}
              </span>
            )}
          </div>

          {/* Row of Age and Gender */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            
            {/* Field 2: Age */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '14px', fontWeight: '700', color: 'var(--color-text-primary)' }}>
                {t.ageLabel} <span style={{ color: 'var(--color-danger)' }}>*</span>
              </label>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                background: 'var(--color-bg-primary)',
                border: errors.age ? '2px solid var(--color-danger)' : '1px solid var(--color-glass-border)',
                borderRadius: '12px',
                padding: '0 16px',
                transition: 'var(--transition-smooth)'
              }}>
                <Calendar size={18} style={{ color: 'var(--color-text-muted)', marginRight: '8px' }} />
                <input
                  type="number"
                  min="1"
                  max="120"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="1-120"
                  style={{
                    flex: 1,
                    background: 'none',
                    border: 'none',
                    color: 'var(--color-text-primary)',
                    fontSize: '15px',
                    padding: '14px 0',
                    outline: 'none',
                    fontWeight: '500'
                  }}
                />
              </div>
              {errors.age && (
                <span style={{ fontSize: '11px', color: 'var(--color-danger)', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '600' }}>
                  <AlertTriangle size={12} />
                  {errors.age}
                </span>
              )}
            </div>

            {/* Field 3: Gender (Optional Dropdown) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '14px', fontWeight: '700', color: 'var(--color-text-primary)' }}>
                {t.genderLabel}
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                style={{
                  width: '100%',
                  background: 'var(--color-bg-primary)',
                  color: 'var(--color-text-primary)',
                  border: '1px solid var(--color-glass-border)',
                  padding: '14px 16px',
                  borderRadius: '12px',
                  fontSize: '15px',
                  fontWeight: '600',
                  outline: 'none',
                  cursor: 'pointer',
                  height: '49px'
                }}
              >
                <option value="">{t.genderPlaceholder}</option>
                <option value="Male">{t.genderMale}</option>
                <option value="Female">{t.genderFemale}</option>
                <option value="Other">{t.genderOther}</option>
              </select>
            </div>
          </div>

          {/* Field 4: Village Name */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <label style={{ fontSize: '14px', fontWeight: '700', color: 'var(--color-text-primary)' }}>
              {t.villageLabel} <span style={{ color: 'var(--color-danger)' }}>*</span>
            </label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              background: 'var(--color-bg-primary)',
              border: errors.villageName ? '2px solid var(--color-danger)' : '1px solid var(--color-glass-border)',
              borderRadius: '12px',
              padding: '0 16px',
              transition: 'var(--transition-smooth)'
            }}>
              <MapPin size={18} style={{ color: 'var(--color-text-muted)', marginRight: '10px' }} />
              <input
                type="text"
                value={villageName}
                onChange={(e) => setVillageName(e.target.value)}
                placeholder={t.villagePlaceholder}
                style={{
                  flex: 1,
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-text-primary)',
                  fontSize: '15px',
                  padding: '14px 0',
                  outline: 'none',
                  fontWeight: '500'
                }}
              />
            </div>
            {errors.villageName && (
              <span style={{ fontSize: '11px', color: 'var(--color-danger)', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '600' }}>
                <AlertTriangle size={12} />
                {errors.villageName}
              </span>
            )}
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn btn-primary" style={{ display: 'flex', gap: '8px', padding: '14px', borderRadius: '12px', fontSize: '15px', fontWeight: '700', marginTop: '8px' }}>
            <span>{t.continueBtn}</span>
            <ArrowRight size={18} />
          </button>
        </form>

        {/* Footer notice */}
        <div style={{ borderTop: '1px solid var(--color-glass-border)', paddingTop: '12px', fontSize: '10px', color: 'var(--color-text-muted)', textAlign: 'center', lineHeight: '1.4' }}>
          <span>{t.footerNotice}</span>
        </div>

      </div>
    </div>
  );
};
