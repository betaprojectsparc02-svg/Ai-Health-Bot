import React, { useState } from 'react';
import { Heart, MapPin, AlertTriangle, Compass, Languages, ChevronRight } from 'lucide-react';

interface LocationPermissionScreenProps {
  language: 'en' | 'te' | 'hi' | 'ta' | 'kn';
  setLanguage: (lang: 'en' | 'te' | 'hi' | 'ta' | 'kn') => void;
  onPermissionHandled: (coords: { latitude: number; longitude: number } | null) => void;
}

export const LocationPermissionScreen: React.FC<LocationPermissionScreenProps> = ({
  language,
  setLanguage,
  onPermissionHandled
}) => {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const translations = {
    en: {
      welcome: "Welcome to Rural AI Health Assistant",
      title: "Enable Location Access",
      description: "Location access helps us find nearby hospitals, emergency services, and provide location-based health assistance.",
      allowBtn: "Allow Location Access",
      skipBtn: "Continue without Location",
      loading: "Fetching your location...",
      warning: "Warning: Without location access, the app will not be able to find hospitals near you automatically. You will need to select or enter your village location manually.",
      retryBtn: "Try Again",
      selectLang: "Select Language"
    },
    te: {
      welcome: "గ్రామీణ ఏఐ ఆరోగ్య సహాయకానికి స్వాగతం",
      title: "స్థాన అనుమతిని ఆన్ చేయండి",
      description: "సమీపంలోని ఆసుపత్రులు, అత్యవసర సేవలను కనుగొనడానికి మరియు స్థాన-ఆధారిత ఆరోగ్య సహాయాన్ని అందించడానికి స్థాన అనుమతి సహాయపడుతుంది.",
      allowBtn: "స్థాన అనుమతిని ఇవ్వండి",
      skipBtn: "స్థాన అనుమతి లేకుండా కొనసాగించు",
      loading: "మీ స్థానాన్ని సేకరిస్తున్నాము...",
      warning: "హెచ్చరిక: స్థాన అనుమతి లేకపోతే, యాప్ మీ సమీపంలోని ఆసుపత్రులను స్వయంచాలకంగా కనుగొనలేదు. మీరు మీ గ్రామం స్థానాన్ని మాన్యువల్‌గా నమోదు చేయాల్సి ఉంటుంది.",
      retryBtn: "మళ్లీ ప్రయత్నించండి",
      selectLang: "భాషను ఎంచుకోండి"
    },
    hi: {
      welcome: "ग्रामीण एआई स्वास्थ्य सहायक में आपका स्वागत है",
      title: "स्थान पहुंच सक्षम करें",
      description: "स्थान पहुंच हमें नजदीकी अस्पतालों, आपातकालीन सेवाओं को खोजने और स्थान-आधारित स्वास्थ्य सहायता प्रदान करने में मदद करती है।",
      allowBtn: "स्थान पहुंच की अनुमति दें",
      skipBtn: "बिना स्थान पहुंच के जारी रखें",
      loading: "आपका स्थान प्राप्त किया जा रहा है...",
      warning: "चेतावनी: स्थान पहुंच के बिना, ऐप स्वचालित रूप से आपके नजदीकी अस्पतालों को नहीं ढूंढ पाएगा। आपको मैन्युअल रूप से अपने गांव का स्थान चुनना या दर्ज करना होगा।",
      retryBtn: "फिर से प्रयास करें",
      selectLang: "भाषा चुनें"
    },
    ta: {
      welcome: "கிராமப்புற ஏஐ சுகாதார உதவியாளருக்கு வரவேற்கிறோம்",
      title: "இருப்பிட அணுகலை இயக்கவும்",
      description: "இருப்பிட அணுகல் அருகிலுள்ள மருத்துவமனைகள், அவசர சேவைகளைக் கண்டறியவும், இருப்பிடம் சார்ந்த சுகாதார உதவியை வழங்கவும் உதவுகிறது.",
      allowBtn: "இருப்பிட அணுகலை அனுமதிக்கவும்",
      skipBtn: "இருப்பிட அணுகல் இன்றி தொடரவும்",
      loading: "உங்கள் இருப்பிடத்தைப் பெறுகிறது...",
      warning: "எச்சரிக்கை: இருப்பிட அணுகல் இல்லாமல், செயலியால் தானாகவே உங்களுக்கு அருகிலுள்ள மருத்துவமனைகளைக் கண்டறிய முடியாது. உங்கள் கிராமத்தின் இருப்பிடத்தை நீங்கள் கைமுறையாக உள்ளிட வேண்டும்.",
      retryBtn: "மீண்டும் முயற்சிக்கவும்",
      selectLang: "மொழியைத் தேர்ந்தெடுக்கவும்"
    },
    kn: {
      welcome: "ಗ್ರಾಮೀಣ ಎಐ ಆರೋಗ್ಯ ಸಹಾಯಕಕ್ಕೆ ಸುಸ್ವಾಗತ",
      title: "ಸ್ಥಳದ ಪ್ರವೇಶವನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ",
      description: "ಸ್ಥಳದ ಪ್ರವೇಶವು ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗಳು, ತುರ್ತು ಸೇವೆಗಳನ್ನು ಹುಡುಕಲು ಮತ್ತು ಸ್ಥಳ ಆಧಾರಿತ ಆರೋಗ್ಯ ಸಹಾಯವನ್ನು ಒದಗಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
      allowBtn: "ಸ್ಥಳ ಪ್ರವೇಶಕ್ಕೆ ಅನುಮತಿಸಿ",
      skipBtn: "ಸ್ಥಳ ಪ್ರವೇಶವಿಲ್ಲದೆ ಮುಂದುವರಿಯಿರಿ",
      loading: "ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಪಡೆದುಕೊಳ್ಳಲಾಗುತ್ತಿದೆ...",
      warning: "ಎಚ್ಚರಿಕೆ: ಸ್ಥಳ ಪ್ರವೇಶವಿಲ್ಲದೆ, ಆಪ್ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ನಿಮ್ಮ ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗಳನ್ನು ಹುಡುಕಲು ಸಾಧ್ಯವಿಲ್ಲ. ನಿಮ್ಮ ಹಳ್ಳಿಯ ಸ್ಥಳವನ್ನು ನೀವು ಹಸ್ತಚಾಲಿತವಾಗಿ ನಮೂದಿಸಬೇಕಾಗುತ್ತದೆ.",
      retryBtn: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
      selectLang: "ಭಾಷೆ ಆರಿಸಿ"
    }
  };

  const t = translations[language] || translations.en;

  const handleRequestLocation = () => {
    if (!navigator.geolocation) {
      setErrorMsg("Geolocation is not supported by this browser.");
      return;
    }

    setLoading(true);
    setErrorMsg(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLoading(false);
        onPermissionHandled({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
      },
      (error) => {
        setLoading(false);
        console.error("Error fetching location:", error);
        setErrorMsg("denied");
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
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
      <div style={{ position: 'absolute', top: '10%', left: '10%', width: '350px', height: '350px', borderRadius: '50%', background: 'rgba(2, 132, 199, 0.08)', filter: 'blur(80px)', pointerEvents: 'none' }}></div>
      <div style={{ position: 'absolute', bottom: '15%', right: '10%', width: '400px', height: '400px', borderRadius: '50%', background: 'rgba(13, 148, 136, 0.05)', filter: 'blur(90px)', pointerEvents: 'none' }}></div>

      {/* Main card */}
      <div className="glass-card" style={{
        width: '100%',
        maxWidth: '460px',
        padding: '32px 24px',
        boxShadow: '0 20px 40px rgba(148, 163, 184, 0.1), 0 0 40px rgba(2, 132, 199, 0.02)',
        borderRadius: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        zIndex: 10,
        backgroundColor: '#ffffff'
      }}>
        {/* Language selector section */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          borderBottom: '1px solid var(--color-glass-border)',
          paddingBottom: '16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', fontWeight: '700', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            <Languages size={14} style={{ color: 'var(--color-primary)' }} />
            <span>{t.selectLang}</span>
          </div>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '6px',
            background: 'var(--color-bg-primary)',
            padding: '4px',
            borderRadius: '12px'
          }}>
            {langs.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLanguage(l.code)}
                style={{
                  flex: '1 1 auto',
                  padding: '8px 12px',
                  fontSize: '13px',
                  fontWeight: '600',
                  borderRadius: '8px',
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

        {/* Branding details */}
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 24px rgba(2, 132, 199, 0.2)'
          }}>
            <Heart size={28} style={{ color: 'white', fill: 'white' }} />
          </div>
          <div>
            <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {t.welcome}
            </span>
            <h2 style={{ fontSize: '22px', fontWeight: '800', color: 'var(--color-text-primary)', marginTop: '4px' }}>
              {t.title}
            </h2>
          </div>
        </div>

        {/* Description & Icon */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', textAlign: 'center' }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            backgroundColor: 'rgba(2, 132, 199, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-primary)'
          }}>
            <MapPin size={38} />
          </div>
          <p style={{
            fontSize: '14px',
            color: 'var(--color-text-secondary)',
            lineHeight: '1.6',
            margin: 0
          }}>
            {t.description}
          </p>
        </div>

        {/* Dynamic Warning for Denied State */}
        {errorMsg === 'denied' && (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            background: 'rgba(225, 29, 72, 0.05)',
            border: '1px solid rgba(225, 29, 72, 0.15)',
            borderRadius: '12px',
            padding: '16px',
            fontSize: '13px',
            color: 'var(--color-text-primary)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-danger)', fontWeight: '700' }}>
              <AlertTriangle size={16} />
              <span>Permission Required</span>
            </div>
            <p style={{ margin: 0, color: 'var(--color-text-secondary)', lineHeight: '1.5' }}>
              {t.warning}
            </p>
          </div>
        )}

        {/* Action buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '8px' }}>
          {loading ? (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              padding: '14px',
              borderRadius: '12px',
              background: 'var(--color-bg-tertiary)',
              color: 'var(--color-text-muted)',
              fontSize: '15px',
              fontWeight: '700'
            }}>
              <Compass className="animate-spin" size={18} />
              <span>{t.loading}</span>
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={handleRequestLocation}
                className="btn btn-primary"
                style={{
                  padding: '14px',
                  borderRadius: '12px',
                  fontSize: '15px',
                  fontWeight: '700',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                <Compass size={18} />
                <span>{errorMsg ? t.retryBtn : t.allowBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => onPermissionHandled(null)}
                className="btn btn-secondary"
                style={{
                  padding: '14px',
                  borderRadius: '12px',
                  fontSize: '15px',
                  fontWeight: '700',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  backgroundColor: 'transparent',
                  border: '1px solid var(--color-glass-border)'
                }}
              >
                <span>{t.skipBtn}</span>
                <ChevronRight size={16} />
              </button>
            </>
          )}
        </div>
      </div>
      <style>{`
        .animate-spin {
          animation: spin 1.2s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
