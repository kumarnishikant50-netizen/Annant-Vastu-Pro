import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMap, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Compass, Map as MapIcon, Crosshair, AlertCircle, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';

// Custom marker icon to fix the missing default icon issue in react-leaflet
const customIcon = new L.Icon({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const ZONES = [
  { name: 'N', color: '#3b82f6', angle: 0 },
  { name: 'NNE', color: '#60a5fa', angle: 22.5 },
  { name: 'NE', color: '#93c5fd', angle: 45 },
  { name: 'ENE', color: '#34d399', angle: 67.5 },
  { name: 'E', color: '#10b981', angle: 90 },
  { name: 'ESE', color: '#059669', angle: 112.5 },
  { name: 'SE', color: '#f59e0b', angle: 135 },
  { name: 'SSE', color: '#d97706', angle: 157.5 },
  { name: 'S', color: '#ef4444', angle: 180 },
  { name: 'SSW', color: '#dc2626', angle: 202.5 },
  { name: 'SW', color: '#b91c1c', angle: 225 },
  { name: 'WSW', color: '#c084fc', angle: 247.5 },
  { name: 'W', color: '#a855f7', angle: 270 },
  { name: 'WNW', color: '#9333ea', angle: 292.5 },
  { name: 'NW', color: '#6366f1', angle: 315 },
  { name: 'NNW', color: '#4f46e5', angle: 337.5 },
];

function MapUpdater({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}

export default function CompassMap() {
  const [activeTab, setActiveTab] = useState<'compass' | 'map'>('compass');
  
  // Compass State
  const [heading, setHeading] = useState<number | null>(null);
  const [compassPermission, setCompassPermission] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Map State
  const [location, setLocation] = useState<[number, number]>([20.5937, 78.9629]); // Default India
  const [mapZoom, setMapZoom] = useState(18);
  const [locationPermission, setLocationPermission] = useState<boolean | null>(null);

  // Request Compass Permission
  const requestCompass = async () => {
    try {
      if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
        const permissionState = await (DeviceOrientationEvent as any).requestPermission();
        if (permissionState === 'granted') {
          setCompassPermission(true);
          window.addEventListener('deviceorientation', handleOrientation, true);
        } else {
          setCompassPermission(false);
          setError("Compass permission denied.");
        }
      } else {
        setCompassPermission(true);
        window.addEventListener('deviceorientationabsolute', handleOrientation, true);
        window.addEventListener('deviceorientation', handleOrientation, true);
      }
    } catch (err) {
      console.error("Compass error:", err);
      setCompassPermission(false);
      setError("Compass not supported on this device.");
    }
  };

  useEffect(() => {
    // Auto-init compass if explicit permission is not required (e.g., Android)
    if (typeof (DeviceOrientationEvent as any).requestPermission !== 'function') {
      setCompassPermission(true);
      window.addEventListener('deviceorientationabsolute', handleOrientation, true);
      window.addEventListener('deviceorientation', handleOrientation, true);
    }
    // For iOS 13+, we must wait for the user to click the button to call requestPermission()
    
    return () => {
      window.removeEventListener('deviceorientation', handleOrientation, true);
      window.removeEventListener('deviceorientationabsolute', handleOrientation, true);
    };
  }, []);

  const handleOrientation = (event: any) => {
    let alpha = null;
    if (event.webkitCompassHeading) {
      alpha = event.webkitCompassHeading;
    } else if (event.absolute && event.alpha !== null) {
      alpha = 360 - event.alpha;
    } else if (event.alpha !== null) {
      alpha = 360 - event.alpha;
    }

    if (alpha !== null) {
      setHeading(Math.round(alpha));
    }
  };

  // Request Location
  const requestLocation = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation([position.coords.latitude, position.coords.longitude]);
          setLocationPermission(true);
        },
        (err) => {
          console.error("Location error:", err);
          setLocationPermission(false);
          setError("Location access denied.");
        },
        { enableHighAccuracy: true }
      );
    } else {
      setError("Geolocation is not supported by your browser.");
    }
  };

  const getDirectionName = (deg: number) => {
    const index = Math.round((deg % 360) / 22.5);
    return ZONES[index % 16].name;
  };

  return (
    <div className="max-w-5xl mx-auto space-y-4 h-[calc(100vh-11rem)] flex flex-col">
      <div className="flex justify-between items-center shrink-0">
        <div>
          <h1 className="text-2xl font-serif text-amber-50 mb-1">Compass & Map</h1>
          <p className="text-zinc-400 text-xs">High-precision tools for exact Vastu zones</p>
        </div>
        <div className="flex bg-zinc-900/50 border border-zinc-800 rounded-xl p-1">
          <button
            onClick={() => setActiveTab('compass')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
              activeTab === 'compass' ? 'bg-amber-500 text-zinc-950' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            Compass
          </button>
          <button
            onClick={() => setActiveTab('map')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
              activeTab === 'map' ? 'bg-amber-500 text-zinc-950' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <MapIcon className="w-3.5 h-3.5" />
            Map
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl text-rose-400 flex items-start gap-3 shrink-0">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <p className="text-sm">{error}</p>
        </div>
      )}

      <div className="flex-1 bg-zinc-900/50 border border-zinc-800 rounded-3xl overflow-hidden relative shadow-2xl flex flex-col">
        {activeTab === 'compass' ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 relative">
            {compassPermission === null ? (
              <div className="text-center max-w-sm">
                <div className="w-20 h-20 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-6">
                  <Compass className="w-10 h-10 text-amber-500" />
                </div>
                <h2 className="text-2xl font-serif text-zinc-100 mb-4">Calibrate Compass</h2>
                <p className="text-zinc-400 mb-8">
                  We need access to your device's orientation sensors to provide an accurate live Vastu compass.
                </p>
                <button
                  onClick={requestCompass}
                  className="w-full py-3 px-4 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-medium rounded-xl transition-colors"
                >
                  Enable Compass
                </button>
              </div>
            ) : (
              <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
                {/* Fixed Center Indicator */}
                <div className="absolute top-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
                  <div className="w-1 h-8 bg-amber-500 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.8)]" />
                  <div className="w-3 h-3 bg-amber-500 rounded-full -mt-1 shadow-[0_0_10px_rgba(245,158,11,0.8)]" />
                </div>

                {/* Rotating Compass Dial */}
                <motion.div
                  className="w-full h-full rounded-full border-4 border-zinc-800 bg-zinc-950 relative shadow-[inset_0_0_50px_rgba(0,0,0,0.5)]"
                  animate={{ rotate: -(heading || 0) }}
                  transition={{ type: 'spring', stiffness: 50, damping: 20 }}
                >
                  {/* Degree Marks */}
                  {[...Array(72)].map((_, i) => (
                    <div
                      key={`deg-${i}`}
                      className="absolute top-0 left-1/2 -translate-x-1/2 origin-bottom"
                      style={{ height: '50%', transform: `rotate(${i * 5}deg)` }}
                    >
                      <div className={`w-0.5 bg-zinc-700 ${i % 9 === 0 ? 'h-4' : 'h-2'}`} />
                    </div>
                  ))}

                  {/* 16 Vastu Zones */}
                  {ZONES.map((zone) => (
                    <div
                      key={zone.name}
                      className="absolute top-0 left-1/2 -translate-x-1/2 origin-bottom flex flex-col items-center"
                      style={{ height: '50%', transform: `rotate(${zone.angle}deg)` }}
                    >
                      <div className="h-6" /> {/* Padding from edge */}
                      <span 
                        className="text-xs font-bold"
                        style={{ color: zone.color }}
                      >
                        {zone.name}
                      </span>
                      {zone.angle % 90 === 0 && (
                        <span className="text-[10px] text-zinc-500 mt-1">{zone.angle}°</span>
                      )}
                    </div>
                  ))}

                  {/* Center Crosshair */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full border border-zinc-800/50 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full border border-zinc-700 flex items-center justify-center">
                        <div className="w-2 h-2 bg-zinc-600 rounded-full" />
                      </div>
                    </div>
                    <div className="absolute w-full h-[1px] bg-zinc-800/50" />
                    <div className="absolute h-full w-[1px] bg-zinc-800/50" />
                  </div>
                </motion.div>

                {/* Info Overlay */}
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                  <div className="bg-zinc-950/80 backdrop-blur-md border border-zinc-800 px-6 py-4 rounded-2xl text-center shadow-2xl pointer-events-auto">
                    <div className="text-5xl font-serif text-amber-50 mb-1">
                      {heading !== null ? `${heading}°` : '--'}
                    </div>
                    <div className="text-xl font-medium text-amber-500">
                      {heading !== null ? getDirectionName(heading) : 'Calibrating'}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 relative">
            <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
              <button
                onClick={requestLocation}
                className="p-3 bg-zinc-900 border border-zinc-700 rounded-xl text-amber-500 hover:bg-zinc-800 shadow-lg transition-colors"
                title="My Location"
              >
                <Crosshair className="w-5 h-5" />
              </button>
            </div>

            <MapContainer 
              center={location} 
              zoom={mapZoom} 
              className="w-full h-full z-0"
              zoomControl={false}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                className="map-tiles-dark"
              />
              <MapUpdater center={location} />
              <Marker position={location} icon={customIcon} />
              
              {/* Vastu Overlay (16 Zones) */}
              <Circle 
                center={location} 
                radius={50} 
                pathOptions={{ color: '#f59e0b', weight: 2, fillOpacity: 0.1 }} 
              />
              
              {/* Draw 16 zone lines */}
              {ZONES.map((zone) => {
                // Calculate end point of the line (50 meters away)
                const R = 6378137; // Earth radius in meters
                const d = 50; // Distance in meters
                const lat1 = location[0] * Math.PI / 180;
                const lon1 = location[1] * Math.PI / 180;
                const brng = zone.angle * Math.PI / 180;

                const lat2 = Math.asin(Math.sin(lat1) * Math.cos(d / R) + Math.cos(lat1) * Math.sin(d / R) * Math.cos(brng));
                const lon2 = lon1 + Math.atan2(Math.sin(brng) * Math.sin(d / R) * Math.cos(lat1), Math.cos(d / R) - Math.sin(lat1) * Math.sin(lat2));

                const endPoint: [number, number] = [lat2 * 180 / Math.PI, lon2 * 180 / Math.PI];

                return (
                  <React.Fragment key={`line-${zone.name}`}>
                    <L.Polyline 
                      positions={[location, endPoint]} 
                      pathOptions={{ color: zone.color, weight: 1, opacity: 0.6, dashArray: '4, 4' }} 
                    />
                  </React.Fragment>
                );
              })}
            </MapContainer>

            {/* Map Overlay Instructions */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[1000] bg-zinc-950/90 backdrop-blur-md border border-zinc-800 px-6 py-3 rounded-full text-sm text-zinc-300 shadow-2xl flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              16 Vastu Zones overlaid on map
            </div>
          </div>
        )}
      </div>

      <style>{`
        .map-tiles-dark {
          filter: invert(100%) hue-rotate(180deg) brightness(95%) contrast(90%);
        }
      `}</style>
    </div>
  );
}
