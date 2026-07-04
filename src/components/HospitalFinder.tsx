import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { hospitals, villages } from '../data/hospitals';
import type { Hospital, Doctor } from '../data/hospitals';
import { MapPin, Phone, AlertTriangle, Compass, Navigation, Radio, RefreshCw } from 'lucide-react';

import en from '../locales/en.json';
import te from '../locales/te.json';
import hi from '../locales/hi.json';
import ta from '../locales/ta.json';
import kn from '../locales/kn.json';
import { 
  transliterateName, 
  translateOrTransliterateHospital, 
  translateOrTransliterateAddress 
} from '../utils/transliteration';

const translations: Record<string, typeof en> = { en, te, hi, ta, kn };

// Haversine formula to calculate distance in km
const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const R = 6371; // Radius of the earth in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return Number(d.toFixed(1));
};

// Helper to generate realistic mock doctors for Overpass API hospital results
const generateMockDoctors = (hospName: string, type: 'government' | 'private'): Doctor[] => {
  const isGovt = type === 'government';
  const docNames = isGovt 
    ? [
        { name: 'Dr. Prasad', nameTe: 'డా. ప్రసాద్', spec: 'Medical Officer', specTe: 'వైద్యాధికారి' },
        { name: 'Dr. Hemalatha', nameTe: 'డా. హేమలత', spec: 'General Physician', specTe: 'జనరల్ ఫిజీషియన్' }
      ]
    : [
        { name: 'Dr. Srinivasa Rao', nameTe: 'డా. శ్రీనివాసరావు', spec: 'Specialist Physician', specTe: 'స్పెషలిస్ట్ ఫిజీషియన్' },
        { name: 'Dr. Swetha', nameTe: 'డా. శ్వేత', spec: 'Pediatric Doctor', specTe: 'పిల్లల వైద్యుడు' }
      ];

  const avails: ('available' | 'busy' | 'offline')[] = ['available', 'busy', 'offline'];
  
  return docNames.map((d, i) => ({
    name: d.name,
    nameTe: d.nameTe,
    specialty: d.spec,
    specialtyTe: d.specTe,
    availability: avails[(hospName.charCodeAt(i) || i) % avails.length],
    contact: '+91 94404 00' + (hospName.charCodeAt(0) % 90 + 10)
  }));
};

// Component to dynamically re-center Leaflet Map
const ChangeMapView: React.FC<{ center: [number, number] }> = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 13);
  }, [center, map]);
  return null;
};

interface HospitalFinderProps {
  language: 'en' | 'te' | 'hi' | 'ta' | 'kn';
  selectedVillage: string;
  setSelectedVillage: (name: string) => void;
  gpsCoords: { latitude: number; longitude: number } | null;
  setGpsCoords: (coords: { latitude: number; longitude: number } | null) => void;
  alertActive: boolean;
  setAlertActive: (active: boolean) => void;
}

export const HospitalFinder: React.FC<HospitalFinderProps> = ({
  language,
  selectedVillage,
  setSelectedVillage,
  gpsCoords,
  setGpsCoords,
  alertActive,
  setAlertActive
}) => {
  const [sortedHospitals, setSortedHospitals] = useState<(Hospital & { distance: number })[]>([]);
  const [alertSuccess, setAlertSuccess] = useState(false);

  // Geolocation & API States
  const [locationStatus, setLocationStatus] = useState<'checking' | 'prompt' | 'granted' | 'denied' | 'error'>('checking');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [searchRadius, setSearchRadius] = useState<5 | 10>(10);
  const [isFetchingLocation, setIsFetchingLocation] = useState(false);
  const [isLoadingApi, setIsLoadingApi] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  // Localization settings loaded from central files
  const labels = translations[language]?.ui || translations.en.ui;
  const villageMap = translations[language]?.villages || translations.en.villages;
  const hospitalMap = translations[language]?.hospitals || translations.en.hospitals;
  const doctorMap = translations[language]?.doctors || translations.en.doctors;

  // Translation helpers
  const translateVillage = (name: string) => {
    if (villageMap[name as keyof typeof villageMap]) {
      return villageMap[name as keyof typeof villageMap];
    }
    return transliterateName(name, language);
  };

  const translateHospital = (name: string, item?: Hospital) => {
    if (hospitalMap[name as keyof typeof hospitalMap]) {
      return hospitalMap[name as keyof typeof hospitalMap];
    }
    const tags = item?.tags;
    if (tags) {
      const langTag = tags[`name:${language}`];
      if (langTag) return langTag;
    }
    return translateOrTransliterateHospital(name, language);
  };

  const translateAddress = (address: string, item?: Hospital) => {
    if (hospitalMap[address as keyof typeof hospitalMap]) {
      return hospitalMap[address as keyof typeof hospitalMap];
    }
    const tags = item?.tags;
    if (tags) {
      const langTag = tags[`address:${language}`] || tags[`addr:street:${language}`];
      if (langTag) return langTag;
    }
    return translateOrTransliterateAddress(address, language);
  };

  const translateDoctor = (name: string) => {
    if (doctorMap[name as keyof typeof doctorMap]) {
      return doctorMap[name as keyof typeof doctorMap];
    }
    return transliterateName(name, language);
  };

  // Check location permission state on mount
  useEffect(() => {
    const checkPermission = async () => {
      console.log("[NearbyHospitals] Checking location access permissions...");
      if (!navigator.geolocation) {
        console.error("[NearbyHospitals] Geolocation API not supported by browser.");
        setLocationStatus('error');
        setErrorMsg('geolocationUnsupported');
        return;
      }

      if (navigator.permissions && navigator.permissions.query) {
        try {
          console.log("[NearbyHospitals] Querying navigator.permissions.query for geolocation...");
          const result = await navigator.permissions.query({ name: 'geolocation' });
          console.log(`[NearbyHospitals] Geolocation permission status: ${result.state}`);
          handlePermissionState(result.state);
          result.onchange = () => {
            console.log(`[NearbyHospitals] Geolocation permission changed to: ${result.state}`);
            handlePermissionState(result.state);
          };
        } catch (error) {
          console.warn("[NearbyHospitals] navigator.permissions.query failed, defaulting to prompt:", error);
          setLocationStatus('prompt');
        }
      } else {
        console.log("[NearbyHospitals] navigator.permissions.query unsupported. Defaulting to prompt.");
        if (gpsCoords) {
          setLocationStatus('granted');
        } else {
          setLocationStatus('prompt');
        }
      }
    };

    checkPermission();
  }, []);

  const handlePermissionState = (state: PermissionState) => {
    if (state === 'granted') {
      setLocationStatus('granted');
      fetchRealLocation();
    } else if (state === 'denied') {
      console.warn("[NearbyHospitals] Geolocation access is blocked/denied.");
      setLocationStatus('denied');
    } else {
      setLocationStatus('prompt');
    }
  };

  const fetchRealLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus('error');
      setErrorMsg('geolocationUnsupported');
      return;
    }

    console.log("[NearbyHospitals] Requesting GPS coordinates via browser Geolocation API...");
    setIsFetchingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        console.log(`[NearbyHospitals] Success! User Coordinates: Latitude: ${latitude}, Longitude: ${longitude}`);
        setGpsCoords({ latitude, longitude });
        setLocationStatus('granted');
        setErrorMsg(null);
        setIsFetchingLocation(false);
      },
      (error) => {
        console.error('[NearbyHospitals] Geolocation acquisition failed:', error);
        let errorString = 'unableLocationMsg';
        if (error.code === error.PERMISSION_DENIED) {
          console.warn("[NearbyHospitals] User rejected location prompt.");
          errorString = 'enableLocationMsg';
          setLocationStatus('denied');
        } else {
          setLocationStatus('error');
        }
        setErrorMsg(errorString);
        setIsFetchingLocation(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  };

  // Find currently selected village coordinates (simulator default fallback)
  const currentVillage = villages.find((v) => v.name === selectedVillage) || villages[1];
  const userLat = gpsCoords?.latitude || currentVillage.latitude;
  const userLng = gpsCoords?.longitude || currentVillage.longitude;

  // Fetch hospitals using Overpass API (with local hospitals.ts mock fallback)
  const fetchNearbyHospitals = async (lat: number, lng: number, radiusKm: number) => {
    console.log(`[NearbyHospitals] query coordinates: Lat: ${lat}, Lng: ${lng}, Search Radius: ${radiusKm} km`);
    setIsLoadingApi(true);
    setApiError(null);

    const radiusMeters = radiusKm * 1000;
    // Overpass QL to fetch hospitals and clinics within radius meters
    const query = `
      [out:json][timeout:25];
      (
        node["amenity"="hospital"](around:${radiusMeters}, ${lat}, ${lng});
        way["amenity"="hospital"](around:${radiusMeters}, ${lat}, ${lng});
        node["amenity"="clinic"](around:${radiusMeters}, ${lat}, ${lng});
        way["amenity"="clinic"](around:${radiusMeters}, ${lat}, ${lng});
      );
      out center;
    `;

    try {
      const url = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`;
      console.log(`[NearbyHospitals] Sending HTTP GET to Overpass API: ${url}`);
      
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Overpass API responded with HTTP status ${response.status}`);
      }
      
      const data = await response.json();
      console.log(`[NearbyHospitals] Overpass API success. Elements found: ${data.elements?.length || 0}`);
      
      // Log the full raw API response elements in console to check names and contact numbers
      console.log("[NearbyHospitals] Overpass API raw elements:", data.elements);
      
      if (!data.elements || data.elements.length === 0) {
        console.log(`[NearbyHospitals] 0 hospitals returned by OSM Overpass API. Loading local fallback mock dataset.`);
        loadFallbackHospitals(lat, lng, radiusKm);
        return;
      }

      // Map Overpass JSON elements to Hospital TypeScript interface
      const parsed: (Hospital & { distance: number })[] = data.elements.map((el: any) => {
        const itemLat = el.lat || el.center?.lat || lat;
        const itemLng = el.lon || el.center?.lon || lng;
        const distance = calculateDistance(lat, lng, itemLat, itemLng);

        const tags = el.tags || {};
        
        // Console warnings for missing names or contact numbers in the API response
        if (!tags.name && !tags["name:en"]) {
          console.warn(`[NearbyHospitals] Element ID ${el.id} is missing a hospital name.`);
        }
        if (!tags.phone && !tags["contact:phone"] && !tags["contact:mobile"]) {
          console.warn(`[NearbyHospitals] Hospital "${tags.name || tags["name:en"] || 'ID ' + el.id}" is missing contact phone numbers.`);
        }

        let name = tags.name || tags["name:en"] || '';
        let nameTe = tags["name:te"] || name || '';

        // Validation & Fallbacks
        if (!name.trim()) {
          name = 'Hospital name unavailable';
        }
        if (!nameTe.trim()) {
          nameTe = 'ఆసుపత్రి పేరు అందుబాటులో లేదు';
        }

        // Build address line
        const addrStreet = tags["addr:street"] || '';
        const addrCity = tags["addr:city"] || tags["addr:suburb"] || tags["addr:postcode"] || '';
        const addrState = tags["addr:state"] || '';
        let fullAddr = [addrStreet, addrCity, addrState].filter(Boolean).join(', ') || tags.address || '';
        let fullAddrTe = tags["address:te"] || fullAddr || '';

        if (!fullAddr.trim()) {
          fullAddr = 'Address unavailable';
        }
        if (!fullAddrTe.trim()) {
          fullAddrTe = 'చిరునామా అందుబాటులో లేదు';
        }

        // Detect if clinic/hospital operates under public health department
        const operatorType = tags.operator || tags["operator:type"] || '';
        const type: 'government' | 'private' = (
          operatorType.toLowerCase().includes('govt') || 
          operatorType.toLowerCase().includes('public') || 
          operatorType.toLowerCase().includes('government') ||
          name.toLowerCase().includes('government') ||
          name.toLowerCase().includes('primary health') ||
          name.toLowerCase().includes('ggh') ||
          name.toLowerCase().includes('phc') ||
          name.toLowerCase().includes('chc')
        ) ? 'government' : 'private';

        const contact = tags.phone || tags["contact:phone"] || tags["contact:mobile"] || '';

        const specialties = type === 'government' 
          ? ['General Medicine', 'Maternity', 'Emergency Outpatient']
          : ['General Practice', 'Pediatrics', 'X-Ray & Pharmacy'];
        const specialtiesTe = type === 'government' 
          ? ['జనరల్ మెడిసిన్', 'ప్రసూతి సేవలు', 'అత్యవసర చికిత్స']
          : ['జనరల్ ప్రాక్టీస్', 'పిల్లల వైద్యం', 'మందుల షాపు'];

        const doctors = generateMockDoctors(name, type);

        return {
          id: `osm-${el.id}`,
          name,
          nameTe,
          address: fullAddr,
          addressTe: fullAddrTe,
          latitude: itemLat,
          longitude: itemLng,
          type,
          specialties,
          specialtiesTe,
          contact,
          doctors,
          distance,
          tags
        };
      });

      // Sort: govt clinics first, then distance ascending
      parsed.sort((a, b) => {
        if (a.type === 'government' && b.type === 'private') return -1;
        if (a.type === 'private' && b.type === 'government') return 1;
        return a.distance - b.distance;
      });

      setSortedHospitals(parsed);
      setIsLoadingApi(false);
    } catch (error: any) {
      console.error(`[NearbyHospitals] Overpass API query failed:`, error);
      setApiError(`API request failure: ${error.message || error}`);
      console.log(`[NearbyHospitals] Falling back to local offline mock hospital dataset.`);
      loadFallbackHospitals(lat, lng, radiusKm);
    }
  };

  // Resilient mock loading if network/API fails
  const loadFallbackHospitals = (lat: number, lng: number, radiusKm: number) => {
    console.log(`[NearbyHospitals] Extracting local mock clinics within ${radiusKm} km of coordinates: ${lat}, ${lng}`);
    const list = hospitals.map((h) => {
      const distance = calculateDistance(lat, lng, h.latitude, h.longitude);
      
      // Perform data validation on local mocks
      let name = h.name || '';
      let nameTe = h.nameTe || '';
      if (!name.trim()) name = 'Hospital name unavailable';
      if (!nameTe.trim()) nameTe = 'ఆసుపత్రి పేరు అందుబాటులో లేదు';

      let address = h.address || '';
      let addressTe = h.addressTe || '';
      if (!address.trim()) address = 'Address unavailable';
      if (!addressTe.trim()) addressTe = 'చిరునామా అందుబాటులో లేదు';

      if (!h.contact) {
        console.warn(`[NearbyHospitals] Mock hospital "${name}" is missing a contact number.`);
      }

      return { 
        ...h,
        name,
        nameTe,
        address,
        addressTe,
        distance 
      };
    });

    const filtered = list.filter((h) => h.distance <= radiusKm);

    filtered.sort((a, b) => {
      if (a.type === 'government' && b.type === 'private') return -1;
      if (a.type === 'private' && b.type === 'government') return 1;
      return a.distance - b.distance;
    });

    setSortedHospitals(filtered);
    setIsLoadingApi(false);
  };

  // Re-run Overpass search query whenever coordinates or radius change
  useEffect(() => {
    if (locationStatus === 'granted') {
      fetchNearbyHospitals(userLat, userLng, searchRadius);
    }
  }, [userLat, userLng, searchRadius, locationStatus]);

  // Handle manual coordinate simulator change (acts as simulated coordinates)
  const handleVillageChange = (villageName: string) => {
    console.log(`[NearbyHospitals] Manual village simulator selected: ${villageName}`);
    setSelectedVillage(villageName);
    const v = villages.find((item) => item.name === villageName);
    if (v) {
      console.log(`[NearbyHospitals] Simulating village coordinates: Lat: ${v.latitude}, Lng: ${v.longitude}`);
      setGpsCoords({ latitude: v.latitude, longitude: v.longitude });
      setLocationStatus('granted');
      setErrorMsg(null);
    }
  };

  // Trigger Panic/Doctor Alert
  const triggerDoctorAlert = () => {
    setAlertActive(true);
    setAlertSuccess(false);

    // Simulate sending SOS packets via local offline mesh (cellular SMS fallback / local Bluetooth Broadcast)

    setTimeout(() => {
      setAlertSuccess(true);
    }, 2000);
  };

  const closeAlertModal = () => {
    setAlertActive(false);
    setAlertSuccess(false);
  };

  // Create custom marker icons using Leaflet L.divIcon
  const userIcon = L.divIcon({
    html: `<div style="position: relative; width: 20px; height: 20px;">
             <div style="position: absolute; width: 100%; height: 100%; border-radius: 50%; background-color: #ef4444; opacity: 0.75; transform: scale(1.5); animation: ping 1.5s infinite;"></div>
             <div style="position: absolute; left: 5px; top: 5px; width: 10px; height: 10px; border-radius: 50%; background-color: #ef4444; border: 2px solid white;"></div>
           </div>`,
    className: 'custom-user-marker',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });

  const govtIcon = L.divIcon({
    html: `<div style="position: relative; width: 28px; height: 28px; background: #10b981; border: 2px solid white; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 10px rgba(0,0,0,0.3);">
             <span style="color: white; font-weight: 800; font-size: 16px; line-height: 1; transform: translateY(-1px);">+</span>
           </div>`,
    className: 'custom-govt-marker',
    iconSize: [28, 28],
    iconAnchor: [14, 14]
  });

  const privateIcon = L.divIcon({
    html: `<div style="position: relative; width: 28px; height: 28px; background: #06b6d4; border: 2px solid white; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 10px rgba(0,0,0,0.3);">
             <span style="color: white; font-weight: 800; font-size: 16px; line-height: 1; transform: translateY(-1px);">+</span>
           </div>`,
    className: 'custom-private-marker',
    iconSize: [28, 28],
    iconAnchor: [14, 14]
  });

  // State: checking/loading initial permissions
  if (locationStatus === 'checking') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '350px', gap: '16px', padding: '24px' }}>
        <div style={{
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          border: '3px solid var(--color-bg-tertiary)',
          borderTopColor: 'var(--color-primary)',
          animation: 'spin 1s linear infinite'
        }} />
        <p style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text-secondary)', fontSize: '14px', fontWeight: '600' }}>
          {labels.checkingPermission}
        </p>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  // State: location permission not granted, denied, or error retrieving coordinates
  if (locationStatus === 'prompt' || locationStatus === 'denied' || locationStatus === 'error') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '24px', flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: '450px' }}>
        <div className="glass-card" style={{
          width: '100%',
          maxWidth: '400px',
          padding: '32px 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '24px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.06)'
        }}>
          {/* Icon with pulsating background */}
          <div style={{
            position: 'relative',
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: locationStatus === 'error' ? 'rgba(225, 29, 72, 0.1)' : 'var(--color-primary-glow)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <div style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              background: locationStatus === 'error' ? 'rgba(225, 29, 72, 0.08)' : 'var(--color-primary-glow)',
              transform: 'scale(1.3)',
              animation: 'pulse-glow 2.5s infinite'
            }} />
            <MapPin size={38} style={{ color: locationStatus === 'error' ? 'var(--color-danger)' : 'var(--color-primary)' }} />
          </div>

          <h3 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--color-text-primary)', fontFamily: 'var(--font-display)' }}>
            {labels.title}
          </h3>
          <p style={{
            fontSize: '14px',
            color: 'var(--color-text-secondary)',
            lineHeight: '1.6',
            maxWidth: '320px'
          }}>
            {locationStatus === 'error'
              ? ((errorMsg && (labels[errorMsg as keyof typeof labels] || errorMsg)) || labels.unableLocationMsg)
              : labels.enableLocationMsg}
          </p>

          <button
            onClick={fetchRealLocation}
            disabled={isFetchingLocation}
            className="btn btn-primary"
            style={{
              padding: '14px 28px',
              borderRadius: '12px',
              fontWeight: '700',
              fontSize: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px'
            }}
          >
            <Compass size={18} className={isFetchingLocation ? 'animate-spin' : ''} />
            {isFetchingLocation
              ? labels.requestingGps
              : labels.enableLocationBtn}
          </button>
        </div>

        {/* Demo simulator dropdown below so testers can easily bypass browser location checks */}
        <div className="glass-card" style={{ width: '100%', maxWidth: '400px', padding: '16px' }}>
          <label style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'block', marginBottom: '8px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {labels.demoSimulator}
          </label>
          <select
            value={selectedVillage}
            onChange={(e) => handleVillageChange(e.target.value)}
            style={{
              width: '100%',
              background: 'var(--color-bg-tertiary)',
              color: 'var(--color-text-primary)',
              border: '1px solid var(--color-glass-border)',
              padding: '10px 14px',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: '600',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="" disabled>
              {labels.selectVillage}
            </option>
            {villages.map((v) => (
              <option key={v.name} value={v.name}>
                {translateVillage(v.name)}
              </option>
            ))}
          </select>
        </div>        <style>{`
          @keyframes pulse-glow {
            0% { transform: scale(1); opacity: 0.8; }
            50% { transform: scale(1.35); opacity: 0; }
            100% { transform: scale(1); opacity: 0.8; }
          }
          .animate-spin {
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  // State: location permission is granted (normal active state)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '16px', flex: 1 }}>
      
      {/* Current GPS Location & Refresh Row */}
      <div className="glass-card" style={{ padding: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', position: 'relative' }}>
            <div style={{ position: 'absolute', width: '100%', height: '100%', borderRadius: '50%', background: '#10b981', opacity: 0.75, transform: 'scale(2.5)', animation: 'ping 1.5s infinite' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {labels.gpsPosition}
            </span>
            <span style={{ fontSize: '12px', fontWeight: '700', color: '#000000' }}>
              {userLat.toFixed(5)}° N, {userLng.toFixed(5)}° E
            </span>
          </div>
        </div>
        
        <button
          onClick={fetchRealLocation}
          disabled={isFetchingLocation || isLoadingApi}
          className="btn btn-secondary"
          style={{ width: 'auto', padding: '8px 12px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <RefreshCw size={12} className={(isFetchingLocation || isLoadingApi) ? 'animate-spin' : ''} />
          <span style={{ fontSize: '11px', fontWeight: '700' }}>
            {labels.refresh}
          </span>
        </button>
      </div>

      {/* Search Radius Selection & Simulator Controls */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <div className="glass-card" style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '11px', fontWeight: '700', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {labels.searchRadius}
          </label>
          <div style={{ display: 'flex', gap: '6px', background: 'var(--color-bg-tertiary)', padding: '3px', borderRadius: '8px' }}>
            <button
              onClick={() => setSearchRadius(5)}
              style={{
                flex: 1,
                border: 'none',
                background: searchRadius === 5 ? 'var(--color-bg-secondary)' : 'transparent',
                color: searchRadius === 5 ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                fontWeight: '700',
                fontSize: '12px',
                padding: '6px 0',
                borderRadius: '6px',
                cursor: 'pointer',
                boxShadow: searchRadius === 5 ? '0 2px 4px rgba(0,0,0,0.05)' : 'none',
                transition: 'all 0.2s'
              }}
            >
              {labels.radius5km}
            </button>
            <button
              onClick={() => setSearchRadius(10)}
              style={{
                flex: 1,
                border: 'none',
                background: searchRadius === 10 ? 'var(--color-bg-secondary)' : 'transparent',
                color: searchRadius === 10 ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                fontWeight: '700',
                fontSize: '12px',
                padding: '6px 0',
                borderRadius: '6px',
                cursor: 'pointer',
                boxShadow: searchRadius === 10 ? '0 2px 4px rgba(0,0,0,0.05)' : 'none',
                transition: 'all 0.2s'
              }}
            >
              {labels.radius10km}
            </button>
          </div>
        </div>

        {/* Location Simulator Dropdown */}
        <div className="glass-card" style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '11px', color: 'var(--color-text-secondary)', display: 'block', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            <Compass size={11} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
            {labels.simulateLocation}
          </label>
          <select
            value={selectedVillage}
            onChange={(e) => handleVillageChange(e.target.value)}
            style={{
              width: '100%',
              background: 'var(--color-bg-tertiary)',
              color: 'var(--color-text-primary)',
              border: '1px solid var(--color-glass-border)',
              padding: '6px 8px',
              borderRadius: '6px',
              fontSize: '12px',
              fontWeight: '600',
              outline: 'none',
              cursor: 'pointer',
              height: '30px'
            }}
          >
            {villages.map((v) => (
              <option key={v.name} value={v.name}>
                {translateVillage(v.name)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Emergency Doctor Alert Panic Button */}
      <button
        onClick={triggerDoctorAlert}
        className="btn btn-danger pulse-alert"
        style={{
          padding: '14px',
          borderRadius: '12px',
          fontWeight: '800',
          fontSize: '15px',
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          display: 'flex',
          justifyContent: 'center',
          gap: '10px'
        }}
      >
        <Radio className="animate-pulse" />
        {labels.sosBtn}
      </button>

      {/* Map Container */}
      <div style={{ height: '200px', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--color-glass-border)' }}>
        <MapContainer
          center={[userLat, userLng]}
          zoom={13}
          scrollWheelZoom={false}
          zoomControl={false}
          attributionControl={false}
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png"
          />
          <Marker position={[userLat, userLng]} icon={userIcon}>
            <Popup>
              <div style={{ color: '#000', fontSize: '12px', fontWeight: 'bold' }}>
                {labels.yourLocation} ({translateVillage(currentVillage.name)})
              </div>
            </Popup>
          </Marker>

          {sortedHospitals.map((h) => (
            <Marker 
              key={h.id} 
              position={[h.latitude, h.longitude]} 
              icon={h.type === 'government' ? govtIcon : privateIcon}
            >
              <Popup>
                <div style={{ color: '#0f172a', width: '180px', padding: '2px' }}>
                  <div style={{ fontWeight: 'bold', fontSize: '13px' }}>
                    {translateHospital(h.name, h)}
                  </div>
                  <div style={{ fontSize: '11px', color: '#64748b', margin: '4px 0' }}>
                    {translateAddress(h.address, h)}
                  </div>
                  <div style={{ fontSize: '11px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Phone size={10} /> {h.contact || labels.contactUnavailable}
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
          <ChangeMapView center={[userLat, userLng]} />
        </MapContainer>
      </div>      {/* Hospital List Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
        <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--color-primary)' }}>
          {labels.directoryHeader}
        </span>
        <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontWeight: '600' }}>
          {(translations[language]?.ui?.showingWithinText || translations.en.ui.showingWithinText)
            .replace('{radius}', searchRadius.toString())
            .replace('{count}', sortedHospitals.length.toString())}
        </span>
      </div>

      {apiError && (
        <div style={{
          fontSize: '11px',
          color: 'var(--color-accent)',
          padding: '6px 12px',
          background: 'rgba(217, 119, 6, 0.08)',
          borderRadius: '6px',
          border: '1px solid rgba(217, 119, 6, 0.2)',
          display: 'flex',
          alignItems: 'center',
          gap: '6px'
        }}>
          <AlertTriangle size={12} />
          <span>
            {labels.osmIssue}
          </span>
        </div>
      )}

      {/* Hospital Scrolling List - with layout bug fix */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto', maxHeight: '350px', paddingBottom: '20px' }}>
        
        {isLoadingApi ? (
          <div className="glass-card" style={{ padding: '24px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
            <div style={{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              border: '2px solid var(--color-bg-tertiary)',
              borderTopColor: 'var(--color-primary)',
              animation: 'spin 1s linear infinite'
            }} />
            <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', fontWeight: '600' }}>
              {labels.loadingHospitals}
            </p>
          </div>
        ) : sortedHospitals.length === 0 ? (
          <div className="glass-card" style={{ padding: '24px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
            <MapPin size={28} style={{ color: 'var(--color-text-muted)' }} />
            <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', fontWeight: '600', lineHeight: '1.5' }}>
              {labels.noHospitals}
            </p>
          </div>
        ) : (
          sortedHospitals.map((h) => (
            <div key={h.id} className="glass-card" style={{ flexShrink: 0, padding: '14px', borderLeft: h.type === 'government' ? '4px solid var(--color-primary)' : '4px solid var(--color-secondary)' }}>
              
              {/* Title & Badges Layout (Name, Distance, and Govt/Private Type) */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px', gap: '8px' }}>
                <h3 style={{
                  fontSize: '15px',
                  fontWeight: '700',
                  color: '#000000',
                  fontFamily: 'var(--font-display), sans-serif',
                  flex: 1,
                  whiteSpace: 'normal',
                  wordBreak: 'break-word',
                  overflowWrap: 'anywhere',
                  lineHeight: '1.45'
                }}>
                  {translateHospital(h.name, h)}
                </h3>
                
                <div style={{ display: 'flex', gap: '6px', flexShrink: 0, alignItems: 'center' }}>
                  <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '3px',
                    background: 'var(--color-primary-glow)',
                    color: 'var(--color-primary)',
                    padding: '3px 8px',
                    borderRadius: '12px',
                    fontSize: '10px',
                    fontWeight: '700',
                    border: '1px solid rgba(2, 132, 199, 0.15)',
                    textTransform: 'uppercase'
                  }}>
                    <MapPin size={10} />
                    {h.distance} {labels.distanceUnit || 'km'}
                  </span>
                  
                  <span className={`badge ${h.type === 'government' ? 'badge-govt' : 'badge-private'}`}>
                    {h.type === 'government' ? labels.govt : labels.private}
                  </span>
                </div>
              </div>

              {/* Address (dark gray text) */}
              <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '8px', lineHeight: '1.45' }}>
                {translateAddress(h.address, h)}
              </p>

              {/* Contact Information (dark gray/slate + bold black value) */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '12px', marginBottom: '12px', color: 'var(--color-text-secondary)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Phone size={12} style={{ color: 'var(--color-primary)' }} />
                  <span style={{ fontWeight: '600' }}>{labels.contact}:</span>
                  {h.contact ? (
                    <strong style={{ color: '#000000' }}>{h.contact}</strong>
                  ) : (
                    <span style={{ color: 'var(--color-text-muted)', fontStyle: 'italic', fontWeight: '500' }}>
                      {labels.contactUnavailable}
                    </span>
                  )}
                </span>
              </div>

              {/* Doctors List inside Card */}
              <div style={{ background: 'var(--color-bg-primary)', padding: '8px', borderRadius: '6px', fontSize: '11px', marginBottom: '12px' }}>
                <div style={{ fontWeight: '700', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>
                  {labels.doctorAvailability}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {h.doctors && h.doctors.map((d, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ color: 'var(--color-text-primary)' }}>
                        {translateDoctor(d.name)} ({translateDoctor(d.specialty)})
                      </span>
                      <span style={{
                        fontWeight: 'bold',
                        fontSize: '10px',
                        color: d.availability === 'available' ? '#10b981' : d.availability === 'busy' ? '#f59e0b' : '#64748b'
                      }}>
                        {d.availability === 'available' 
                          ? labels.available 
                          : d.availability === 'busy' 
                          ? labels.busy 
                          : labels.offline}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              {/* Action buttons with custom fallback styling */}
              <div style={{ display: 'flex', gap: '8px', width: '100%' }}>
                {h.contact ? (
                  <a 
                    href={`tel:${h.contact}`}
                    className="btn btn-primary"
                    style={{ padding: '8px 12px', fontSize: '12px', flex: 1, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                  >
                    <Phone size={14} />
                    {labels.callNow}
                  </a>
                ) : (
                  <button 
                    disabled
                    className="btn btn-secondary"
                    style={{ padding: '8px 12px', fontSize: '12px', flex: 1, cursor: 'not-allowed', opacity: 0.6, background: 'var(--color-bg-tertiary)', color: 'var(--color-text-muted)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                  >
                    <Phone size={14} />
                    {labels.callUnavailable}
                  </button>
                )}
                <a 
                  href={`https://www.google.com/maps/dir/?api=1&origin=${userLat},${userLng}&destination=${h.latitude},${h.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  style={{ padding: '8px 12px', fontSize: '12px', flex: 1, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                >
                  <Navigation size={14} />
                  {labels.directions}
                </a>
              </div>
            </div>
          ))
        )}
      </div>

      {/* SOS Alert Modal */}
      {alertActive && (
        <div className="alert-overlay">
          <div className="glass-card" style={{ width: '100%', maxWidth: '340px', padding: '24px', border: '2px solid var(--color-danger)', background: '#020617', textAlign: 'center' }}>
            <div style={{ width: '64px', height: '64px', margin: '0 auto 16px', borderRadius: '50%', background: 'rgba(239, 68, 68, 0.1)', border: '2px solid var(--color-danger)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }} className="animate-pulse">
              <AlertTriangle size={32} style={{ color: 'var(--color-danger)' }} />
            </div>

            <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#f8fafc', marginBottom: '8px' }}>
              {labels.sosTitle}
            </h3>

            {alertSuccess ? (
              <div style={{ fontSize: '13px', color: 'var(--color-text-secondary)', lineHeight: '1.5', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <p style={{ color: '#34d399', fontWeight: 'bold' }}>
                  {labels.sosSuccess}
                </p>
                <p>
                  {labels.sosSuccessSub}
                </p>
                <button className="btn btn-primary" onClick={closeAlertModal} style={{ marginTop: '16px' }}>
                  {labels.okay}
                </button>
              </div>
            ) : (
              <div style={{ fontSize: '13px', color: 'var(--color-text-secondary)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                <p>
                  {labels.sosConnecting}
                </p>
                <div className="wave-container wave-active" style={{ height: '24px' }}>
                  <div className="wave-bar" style={{ background: 'var(--color-danger)' }}></div>
                  <div className="wave-bar" style={{ background: 'var(--color-danger)' }}></div>
                  <div className="wave-bar" style={{ background: 'var(--color-danger)' }}></div>
                  <div className="wave-bar" style={{ background: 'var(--color-danger)' }}></div>
                  <div className="wave-bar" style={{ background: 'var(--color-danger)' }}></div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Global CSS for Leaflet, Ping animation, and Loading Spins */}
      <style>{`
        @keyframes ping {
          0% { transform: scale(1); opacity: 1; }
          70% { transform: scale(2.2); opacity: 0; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
