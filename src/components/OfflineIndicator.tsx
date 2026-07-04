import React, { useState } from 'react';
import { Wifi, WifiOff, RefreshCw, CheckCircle, Download } from 'lucide-react';

interface OfflineIndicatorProps {
  isOffline: boolean;
  setIsOffline: (state: boolean) => void;
  isModelDownloaded: boolean;
  setIsModelDownloaded: (state: boolean) => void;
  language: 'en' | 'te' | 'hi' | 'ta' | 'kn';
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({
  isOffline,
  setIsOffline,
  isModelDownloaded,
  setIsModelDownloaded,
  language
}) => {
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState<string | null>(null);

  const startDownload = () => {
    setIsDownloading(true);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setDownloadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setIsModelDownloaded(true);
        setIsDownloading(false);
      }
    }, 300);
  };

  const startSync = () => {
    if (isOffline) return;
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      const now = new Date();
      setLastSyncTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1500);
  };

  const t = {
    en: {
      offlineMode: 'Offline Mode',
      onlineMode: 'Online Mode',
      aiModelTitle: 'On-Device AI Model (TinyLlama)',
      modelReady: 'Ready (Offline)',
      notDownloaded: 'Not Downloaded',
      downloading: 'Downloading Model (850 MB)...',
      connectOnline: 'Connect Online to Download',
      downloadWifi: 'Download Model (Free over Wi-Fi)',
      cacheSyncTitle: 'Local Hospital Cache Sync',
      lastSynced: 'Last Synced',
      never: 'Never',
      syncing: 'Syncing...',
      syncNow: 'Sync Now'
    },
    te: {
      offlineMode: 'ఆఫ్‌లైన్ మోడ్',
      onlineMode: 'ఆన్‌లైน్ మోడ్',
      aiModelTitle: 'ఆన్-డివైస్ ఏఐ మోడల్ (TinyLlama)',
      modelReady: 'సిద్ధంగా ఉంది (ఆఫ్‌లైన్)',
      notDownloaded: 'డౌన్‌లోడ్ కాలేదు',
      downloading: 'మోడల్ డౌన్‌లోడ్ అవుతోంది (850 MB)...',
      connectOnline: 'డౌన్‌లోడ్ కొరకు ఆన్‌లైన్ వెళ్ళండి',
      downloadWifi: 'మోడల్ డౌన్‌లోడ్ చేయండి (Wi-Fi పై ఉచితం)',
      cacheSyncTitle: 'ఆసుపత్రి సమాచార సింక్',
      lastSynced: 'చివరి సింక్',
      never: 'ఎన్నడూ లేదు',
      syncing: 'సింక్ అవుతోంది...',
      syncNow: 'ఇప్పుడే సింక్ చేయి'
    },
    hi: {
      offlineMode: 'ऑफ़लाइन मोड',
      onlineMode: 'ऑनलाइन मोड',
      aiModelTitle: 'ऑन-डिवाइस एआई मॉडल (TinyLlama)',
      modelReady: 'तैयार (ऑफ़लाइन)',
      notDownloaded: 'डाउनलोड नहीं किया गया',
      downloading: 'मॉडल डाउनलोड हो रहा है (850 MB)...',
      connectOnline: 'डाउनलोड करने के लिए ऑनलाइन कनेक्ट करें',
      downloadWifi: 'मॉडल डाउनलोड करें (Wi-Fi पर मुफ्त)',
      cacheSyncTitle: 'स्थानीय अस्पताल कैश सिंक',
      lastSynced: 'अंतिम सिंक',
      never: 'कभी नहीं',
      syncing: 'सिंक हो रहा है...',
      syncNow: 'अभी सिंक करें'
    },
    ta: {
      offlineMode: 'ஆஃப்லைன் பயன்முறை',
      onlineMode: 'ஆன்லைன் பயன்முறை',
      aiModelTitle: 'சாதனத்தில் உள்ள AI மாதிரி (TinyLlama)',
      modelReady: 'தயார் (ஆஃப்லைன்)',
      notDownloaded: 'பதிவிறக்கப்படவில்லை',
      downloading: 'மாதிரி பதிவிறக்கம் செய்யப்படுகிறது (850 MB)...',
      connectOnline: 'பதிவிறக்க ஆன்லைனில் இணைக்கவும்',
      downloadWifi: 'மாதிரியைப் பதிவிறக்கு (Wi-Fi இல் இலவசம்)',
      cacheSyncTitle: 'உள்ளூர் மருத்துவமனை கேச் ஒத்திசைவு',
      lastSynced: 'கடைசியாக ஒத்திசைக்கப்பட்டது',
      never: 'ஒருபோதும் இல்லை',
      syncing: 'ஒத்திசைக்கிறது...',
      syncNow: 'இப்போது ஒத்திசைக்கவும்'
    },
    kn: {
      offlineMode: 'ಆಫ್‌ಲೈನ್ ಮೋಡ್',
      onlineMode: 'ಆನ್‌ಲೈನ್ ಮೋಡ್',
      aiModelTitle: 'ಆನ್-ಡಿವೈಸ್ AI ಮಾದರಿ (TinyLlama)',
      modelReady: 'ಸಿದ್ಧವಾಗಿದೆ (ಆಫ್‌ಲೈನ್)',
      notDownloaded: 'ಡೌನ್‌ಲೋಡ್ ಆಗಿಲ್ಲ',
      downloading: 'ಮಾದರಿಯನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ (850 MB)...',
      connectOnline: 'ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಆನ್‌ಲೈನ್ ಸಂಪರ್ಕಿಸಿ',
      downloadWifi: 'ಮಾದರಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ (Wi-Fi ನಲ್ಲಿ ಉಚಿತ)',
      cacheSyncTitle: 'ಸ್ಥಳೀಯ ಆಸ್ಪತ್ರೆ ಕ್ಯಾಶ್ ಸಿಂಕ್',
      lastSynced: 'ಕೊನೆಯದಾಗಿ ಸಿಂಕ್ ಮಾಡಲಾಗಿದೆ',
      never: 'ಯಾವತ್ತೂ ಇಲ್ಲ',
      syncing: 'ಸಿಂಕ್ ಆಗುತ್ತಿದೆ...',
      syncNow: 'ಈಗ ಸಿಂಕ್ ಮಾಡಿ'
    }
  };

  const labels = t[language] || t.en;

  return (
    <div className="glass-card" style={{ marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {/* Network toggle and sync */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {isOffline ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#f59e0b' }}>
              <WifiOff size={18} />
              <span style={{ fontSize: '13px', fontWeight: '600' }}>
                {labels.offlineMode}
              </span>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#10b981' }}>
              <Wifi size={18} />
              <span style={{ fontSize: '13px', fontWeight: '600' }}>
                {labels.onlineMode}
              </span>
            </div>
          )}
        </div>

        {/* Custom Toggle Switch */}
        <label className="toggle-switch">
          <input 
            type="checkbox" 
            checked={!isOffline} 
            onChange={(e) => setIsOffline(!e.target.checked)} 
          />
          <span className="toggle-slider"></span>
        </label>
      </div>

      {/* Model Download status (TinyLlama-1.1B) */}
      <div style={{ padding: '10px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '8px', border: '1px solid var(--color-glass-border)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
          <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>
            {labels.aiModelTitle}
          </span>
          {isModelDownloaded ? (
            <span style={{ fontSize: '10px', color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 'bold' }}>
              <CheckCircle size={12} /> {labels.modelReady}
            </span>
          ) : (
            <span style={{ fontSize: '10px', color: '#f59e0b', fontWeight: 'bold' }}>
              {labels.notDownloaded}
            </span>
          )}
        </div>

        {!isModelDownloaded && (
          <div>
            {isDownloading ? (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', marginBottom: '4px', color: 'var(--color-text-secondary)' }}>
                  <span>{labels.downloading}</span>
                  <span>{downloadProgress}%</span>
                </div>
                <div style={{ width: '100%', height: '6px', background: '#1e293b', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: `${downloadProgress}%`, height: '100%', background: 'linear-gradient(90deg, #10b981, #06b6d4)', transition: 'width 0.2s' }}></div>
                </div>
              </div>
            ) : (
              <button 
                className="btn btn-primary" 
                style={{ padding: '6px 12px', fontSize: '11px', gap: '4px' }}
                onClick={startDownload}
                disabled={isOffline}
              >
                <Download size={12} />
                {isOffline ? labels.connectOnline : labels.downloadWifi}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Database sync status */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ color: 'var(--color-text-muted)' }}>
            {labels.cacheSyncTitle}
          </span>
          <span style={{ color: 'var(--color-text-secondary)', fontSize: '10px' }}>
            {labels.lastSynced}: {lastSyncTime === null ? labels.never : lastSyncTime}
          </span>
        </div>

        <button
          onClick={startSync}
          disabled={isOffline || isSyncing}
          style={{
            background: 'none',
            border: 'none',
            color: isOffline ? 'var(--color-text-muted)' : 'var(--color-primary)',
            cursor: isOffline ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            fontWeight: '600',
            fontSize: '11px'
          }}
        >
          <RefreshCw size={12} className={isSyncing ? 'animate-spin' : ''} style={{ animation: isSyncing ? 'spin 1.5s linear infinite' : 'none' }} />
          {isSyncing ? labels.syncing : labels.syncNow}
        </button>
      </div>

      {/* Spin animation styles in JS if tailwind spin class is not present */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
