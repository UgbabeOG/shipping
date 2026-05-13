/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Ship, Anchor, MapPin, Activity, Bell, Search, Menu, X, ChevronRight, Compass, Shield, Globe, Clock, ArrowUpRight, Share2, Download, Sparkles, AlertTriangle, Maximize2, Crosshair, Languages } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts';
import { MapContainer, TileLayer, Marker, Popup, Polyline, CircleMarker, useMap, Tooltip as MapTooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { cn } from './lib/utils';
import { MOCK_SHIPS, type ShipData } from './types';
import { analyzeShipRoute, generateProfileImage } from './services/geminiService';

// Fix for Leaflet marker icons in React
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// --- Components ---

function Navbar({ onLogin }: { onLogin: () => void }) {
  const { t, i18n } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'en' ? 'zh' : 'en';
    i18n.changeLanguage(nextLang);
  };

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-black/90 backdrop-blur-md border-b border-white/10 py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center transition-transform group-hover:rotate-12">
            <Anchor className="text-white" size={24} />
          </div>
          <span className="text-2xl font-bold tracking-tighter text-white uppercase italic">Nexacrude</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {['Fleet', 'Logistics', 'Oil & Gas', 'Sustainability', 'Investor Relations'].map((item) => (
            <Link key={item} to="#" className="text-sm font-medium text-white/70 hover:text-white transition-colors">
              {t(item)}
            </Link>
          ))}
          
          <button 
            onClick={toggleLanguage}
            className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm font-medium"
          >
            <Languages size={18} />
            {i18n.language === 'en' ? 'CN' : 'EN'}
          </button>

          <button 
            onClick={onLogin}
            className="px-5 py-2 bg-white text-black text-sm font-bold rounded-full hover:bg-blue-600 hover:text-white transition-all transform hover:scale-105"
          >
            {t('Client Access')}
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-black border-t border-white/10 p-6 flex flex-col gap-4 md:hidden"
          >
            {['Fleet', 'Logistics', 'Oil & Gas', 'Sustainability'].map((item) => (
              <Link key={item} to="#" className="text-lg font-medium text-white/70 hover:text-white">
                {item}
              </Link>
            ))}
            <button 
              onClick={onLogin}
              className="w-full py-3 bg-blue-600 text-white font-bold rounded-lg"
            >
              Client Access
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Hero() {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  const slides = [
    {
      image: "https://images.unsplash.com/photo-1544449553-3b174457639c?q=80&w=2070&auto=format&fit=crop",
      title: t("Global Maritime Excellence"),
      subtitle: t("Connecting continents with sophisticated logistics solutions.")
    },
    {
      image: "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?q=80&w=2070&auto=format&fit=crop",
      title: t("Smart Port Integration"),
      subtitle: t("Real-time visibility into the world's most critical supply chains.")
    },
    {
      image: "https://images.unsplash.com/photo-1516216628859-9bccecad13c7?q=80&w=2071&auto=format&fit=crop",
      title: t("Sustainable Fleet"),
      subtitle: t("Leading the industry towards a carbon-neutral shipping future.")
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      {slides.map((slide, idx) => (
        <AnimatePresence key={idx} mode='wait'>
           {activeIndex === idx && (
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               transition={{ duration: 1.5 }}
               className="absolute inset-0"
             >
               <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10" />
               <img 
                 src={slide.image} 
                 alt={slide.title}
                 className="w-full h-full object-cover scale-105 animate-slow-zoom"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 z-20 flex flex-col justify-center px-10 md:px-20 max-w-4xl">
                 <motion.span 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-blue-500 font-bold tracking-widest uppercase mb-4"
                  >
                   Leading Maritime Logistics
                 </motion.span>
                 <motion.h1 
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-5xl md:text-8xl font-black text-white italic tracking-tighter leading-none mb-6"
                  >
                   {slide.title}
                 </motion.h1>
                 <motion.p 
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl"
                  >
                   {slide.subtitle}
                 </motion.p>
                 <motion.div 
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.9 }}
                    className="flex gap-4"
                  >
                    <button className="px-8 py-4 bg-blue-600 text-white font-bold rounded hover:bg-blue-700 transition-all flex items-center gap-2">
                       {t('Explore Services')} <ChevronRight size={18} />
                    </button>
                    <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold backdrop-blur-md border border-white/20 rounded transition-all">
                       {t('Corporate Profile')}
                    </button>
                 </motion.div>
               </div>
             </motion.div>
           )}
        </AnimatePresence>
      ))}
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2">
        <span className="text-[10px] text-white/40 uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-blue-600 to-transparent" />
      </div>

      {/* Dots */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-3">
        {slides.map((_, i) => (
          <button 
            key={i} 
            onClick={() => setActiveIndex(i)}
            className={cn(
              "w-2 h-2 rounded-full transition-all duration-500",
              activeIndex === i ? "bg-blue-600 h-8" : "bg-white/20"
            )}
          />
        ))}
      </div>
    </div>
  );
}

function SectionHeader({ title, subtitle, light = false }: { title: string, subtitle: string, light?: boolean }) {
  return (
    <div className="mb-16">
      <div className="flex items-center gap-4 mb-4">
        <div className="h-[2px] w-12 bg-blue-600" />
        <span className={cn("text-xs font-bold uppercase tracking-[0.4em]", light ? "text-white/40" : "text-black/40")}>
          Our Commitment
        </span>
      </div>
      <h2 className={cn("text-4xl md:text-6xl font-black italic tracking-tighter leading-tight", light ? "text-white" : "text-black text-white")}>
        {title}<br/><span className="text-blue-600">{subtitle}</span>
      </h2>
    </div>
  );
}

function Services() {
  const { t } = useTranslation();
  const services = [
    { icon: <Globe />, title: t("Global Logistics"), desc: t("End-to-end supply chain integration across major global hubs.") },
    { icon: <Compass />, title: t("Precision Mapping"), desc: t("Advanced geospatial visibility for fleet optimization.") },
    { icon: <Shield />, title: t("Asset Protection"), desc: t("Rigorous security protocols for valuable industrial cargo.") },
    { icon: <Activity />, title: t("Route Analytics"), desc: t("Data-driven insights to minimize transit time and fuel cost.") }
  ];

  return (
    <section className="py-24 bg-[#0a0a0a] px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader title={t("Sophisticated Solutions for")} subtitle={t("Global Trade Networks")} light />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 bg-white/[0.03] border border-white/10 rounded-2xl group hover:border-blue-600/50 transition-all"
            >
              <div className="w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center text-blue-500 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                {s.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{s.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LoginModal({ onClose, onConfirm, history, onClearHistory }: { 
  onClose: () => void, 
  onConfirm: (id: string) => void,
  history: string[],
  onClearHistory: () => void
}) {
  const { t } = useTranslation();
  const [shipId, setShipId] = useState('');
  
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/80 backdrop-blur-xl"
        onClick={onClose}
      />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
        className="w-full max-w-md bg-[#111] border border-white/10 rounded-3xl p-8 relative z-10 overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-2 h-full bg-blue-600" />
        <h2 className="text-3xl font-black text-white italic mb-2">{t('Fleet Login')}</h2>
        <p className="text-white/50 text-sm mb-8">{t('Enter your secure vessel tracking identification.')}</p>
        
        <div className="space-y-6">
          <div>
            <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest pl-1 mb-2 block">{t('Vessel ID')}</label>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
              <input 
                type="text"
                placeholder="e.g. NEXA-204"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-blue-600 transition-all"
                value={shipId}
                onChange={(e) => setShipId(e.target.value.toUpperCase())}
                onKeyDown={(e) => e.key === 'Enter' && shipId && onConfirm(shipId)}
              />
            </div>
          </div>

          {history.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest block">Recent Searches</label>
                <button 
                  onClick={onClearHistory}
                  className="text-[10px] uppercase font-bold text-blue-500 hover:text-blue-400 transition-colors"
                >
                  Clear
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {history.map((id) => (
                  <button
                    key={id}
                    onClick={() => onConfirm(id)}
                    className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-xs text-white/70 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all flex items-center gap-2 group"
                  >
                    <Clock size={12} className="text-white/30 group-hover:text-white" />
                    {id}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button 
            onClick={() => shipId && onConfirm(shipId)}
            disabled={!shipId}
            className="w-full py-4 bg-blue-600 text-white font-black uppercase tracking-widest rounded-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t('Access Tracking Hub')}
          </button>
          <div className="flex justify-between items-center px-1">
             <button onClick={onClose} className="text-xs text-white/30 hover:text-white transition-all underline">Need technical help?</button>
             <button onClick={onClose} className="text-xs text-white/30 hover:text-white transition-all">Cancel</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// --- Tracking Hub ---

function MapControls({ currentPos, history }: { currentPos: [number, number], history: { lat: number, lng: number }[] }) {
  const map = useMap();

  const handleRecenter = () => {
    map.flyTo(currentPos, 6, {
      duration: 1.5
    });
  };

  const handleZoomToFit = () => {
    const bounds = L.latLngBounds([currentPos, ...history.map(h => [h.lat, h.lng] as [number, number])]);
    map.flyToBounds(bounds, {
      padding: [50, 50],
      duration: 1.5
    });
  };

  return (
    <div className="absolute top-6 right-6 z-[1000] flex flex-col gap-2">
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleRecenter}
        className="p-3 bg-black/90 backdrop-blur-md border border-white/10 rounded-xl text-white hover:bg-blue-600 transition-all shadow-xl group"
        title="Recenter on Vessel"
      >
        <Crosshair size={20} className="group-hover:rotate-90 transition-transform duration-500" />
      </motion.button>
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleZoomToFit}
        className="p-3 bg-black/90 backdrop-blur-md border border-white/10 rounded-xl text-white hover:bg-blue-600 transition-all shadow-xl group"
        title="View Full Route"
      >
        <Maximize2 size={20} />
      </motion.button>
    </div>
  );
}

function TrackingHub({ shipId }: { shipId: string }) {
  const { t } = useTranslation();
  const [ship, setShip] = useState<ShipData | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string>('Analyzing transit variables...');
  const [loading, setLoading] = useState(true);
  const [genImage, setGenImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const found = MOCK_SHIPS.find(s => s.id === shipId);
    if (found) {
      setShip(found);
      analyzeLocal(found);
    } else {
      setTimeout(() => navigate('/'), 2000);
    }
    setLoading(false);
  }, [shipId]);

  const analyzeLocal = async (shipData: ShipData) => {
    const res = await analyzeShipRoute(shipData.name, shipData.destination, shipData.status, shipData.history);
    setAiAnalysis(res);
  };

  const handleGenerateSocial = async () => {
    if (!ship) return;
    setIsGenerating(true);
    setGenError(null);
    try {
      // Check if user needs to select a key (optional for gemini-2.5-flash-image but good for backup)
      // For now we try directly.
      const url = await generateProfileImage('Merchant', ship.name);
      setGenImage(url);
    } catch (error: any) {
      if (error?.message?.includes('429') || error?.message?.includes('RESOURCE_EXHAUSTED')) {
        setGenError('Quota limit reached. Please try again later or verify your API key in settings.');
      } else {
        setGenError('Failed to generate pass. Technical interference detected.');
      }
    } finally {
      setIsGenerating(false);
    }
  };

  if (loading) return <div className="h-screen bg-black flex items-center justify-center text-white font-black italic uppercase tracking-widest">Initializing Secure Connection...</div>;
  if (!ship) return <div className="h-screen bg-black flex items-center justify-center text-red-500 font-bold uppercase tracking-widest">Access Denied. Redirecting...</div>;

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-24 pb-12 px-6">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 text-blue-500 text-xs font-bold uppercase tracking-[0.3em] mb-2">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              Real-Time Active Tracking
            </div>
            <h1 className="text-4xl md:text-6xl font-black italic tracking-tighter uppercase">{ship.name} <span className="text-white/20">|</span> {ship.id}</h1>
          </div>
          <div className="flex gap-4">
             <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4">
                <span className="text-[10px] text-white/40 uppercase font-bold block mb-1">Status</span>
                <span className={cn("text-lg font-bold italic", ship.status === 'Delayed' ? "text-orange-500" : "text-green-500")}>{ship.status}</span>
             </div>
             <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4">
                <span className="text-[10px] text-white/40 uppercase font-bold block mb-1">ETA Gateway</span>
                <span className="text-lg font-bold italic text-white">{new Date(ship.eta).toLocaleDateString()}</span>
             </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Map Column */}
          <div className="lg:col-span-8 space-y-8">
            <div className="h-[500px] bg-white/5 rounded-3xl overflow-hidden border border-white/10 relative">
               <MapContainer center={ship.position} zoom={6} className="h-full w-full grayscale contrast-125 brightness-75">
                 <TileLayer
                   url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                   attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                 />
                 <Marker position={ship.position}>
                   <Popup className="custom-popup">
                     <div className="p-2">
                       <h4 className="font-bold">{ship.name}</h4>
                       <p className="text-xs">Speed: {ship.speed} knots</p>
                     </div>
                   </Popup>
                   <MapTooltip direction="top" offset={[0, -20]} opacity={1} className="custom-tooltip">
                     <div className="p-3 bg-black/90 backdrop-blur-md border border-blue-500/30 rounded-xl shadow-2xl">
                       <div className="flex items-center gap-2 mb-2">
                         <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                         <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest">{t('Active Vessel')}</span>
                       </div>
                       <h4 className="text-sm font-black text-white italic truncate mb-1">{ship.name}</h4>
                       <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/10">
                         <div>
                           <span className="text-[8px] text-white/30 uppercase font-bold block">{t('Status')}</span>
                           <span className={cn("text-[10px] font-bold", ship.status === 'Delayed' ? "text-orange-500" : "text-green-500")}>
                             {ship.status}
                           </span>
                         </div>
                         <div>
                           <span className="text-[8px] text-white/30 uppercase font-bold block">{t('Speed')}</span>
                           <span className="text-[10px] font-bold text-white">{ship.speed} kts</span>
                         </div>
                       </div>
                     </div>
                   </MapTooltip>
                 </Marker>
                 <Polyline 
                    positions={ship.history.map(h => [h.lat, h.lng] as [number, number])} 
                    color="#3b82f6" 
                    weight={2}
                    dashArray="10, 10"
                    opacity={0.4}
                  />

                 {/* Historical Interactive Points */}
                 {ship.history.map((point, idx) => (
                   <CircleMarker 
                     key={idx} 
                     center={[point.lat, point.lng]} 
                     radius={6}
                     pathOptions={{
                       color: '#3b82f6',
                       fillColor: '#3b82f6',
                       fillOpacity: 0.6,
                       weight: 2
                     }}
                   >
                     <Popup className="custom-popup">
                        <div className="p-3 w-48">
                          <div className="flex items-center gap-2 mb-2">
                             <Clock size={12} className="text-blue-500" />
                             <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Historical Log</span>
                          </div>
                          <h4 className="font-bold text-white italic mb-1">{point.event || 'Transit Checkpoint'}</h4>
                          <p className="text-[11px] text-white/60 mb-2">{point.date}</p>
                          <div className="pt-2 border-t border-white/10 space-y-1">
                             <div className="flex justify-between text-[10px]">
                                <span className="text-white/30">LAT</span>
                                <span className="font-mono text-blue-400">{point.lat.toFixed(4)}°N</span>
                             </div>
                             <div className="flex justify-between text-[10px]">
                                <span className="text-white/30">LNG</span>
                                <span className="font-mono text-blue-400">{point.lng.toFixed(4)}°E</span>
                             </div>
                          </div>
                          <div className="mt-3 py-1 px-2 bg-blue-600/10 border border-blue-600/20 rounded text-[9px] text-blue-400 text-center uppercase font-bold">
                             Operational Data Verified
                          </div>
                        </div>
                     </Popup>
                   </CircleMarker>
                 ))}

                 <MapControls currentPos={ship.position} history={ship.history} />
               </MapContainer>
               
               {/* Overlay Details */}
               <div className="absolute bottom-6 left-6 z-[1000] bg-black/90 backdrop-blur-md border border-white/10 rounded-2xl p-6 max-w-sm pointer-events-none">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-blue-600 rounded-lg text-white">
                      <Compass size={24} />
                    </div>
                    <div>
                      <span className="text-[10px] text-white/40 uppercase font-bold block">Current Coordinates</span>
                      <span className="font-mono text-sm tracking-tighter">{ship.position[0].toFixed(4)}° N, {ship.position[1].toFixed(4)}° E</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[10px] text-white/40 uppercase font-bold block">{t('Destination')}</span>
                      <span className="text-sm font-bold truncate">{ship.destination}</span>
                    </div>
                    <div>
                        <span className="text-[10px] text-white/40 uppercase font-bold block">{t('Estimated Arrival')}</span>
                        <span className="text-sm font-bold text-blue-400">{new Date(ship.eta).toLocaleDateString()}</span>
                    </div>
                  </div>
               </div>
            </div>

            {/* AI Insights & Notifications */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="bg-white/5 border border-white/10 rounded-3xl p-8 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-blue-600/20 transition-all" />
                  <div className="flex items-center gap-3 mb-6">
                    <Activity className="text-blue-500" size={20} />
                    <h3 className="text-sm font-bold uppercase tracking-widest text-white/70 italic">AI Route Analysis</h3>
                  </div>
                  <div className="prose prose-invert prose-sm">
                    <p className="text-lg leading-relaxed text-blue-100/90 font-medium italic">"{aiAnalysis}"</p>
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-xs text-white/30">
                    <Clock size={14} /> Updated 2 minutes ago
                  </div>
               </div>

               <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <Bell className="text-orange-500" size={20} />
                      <h3 className="text-sm font-bold uppercase tracking-widest text-white/70 italic">Live Alerts</h3>
                    </div>
                    <span className="px-2 py-1 bg-orange-500/20 text-orange-500 text-[10px] font-bold rounded">2 New</span>
                  </div>
                  <div className="space-y-4">
                    {[
                      { time: '14:22', msg: 'Departure validated from temporary anchorage area B2.', type: 'info' },
                      { time: '11:05', msg: 'Port congestion detected at destinational gateway. Potential +4h delay.', type: 'warn' }
                    ].map((n, i) => (
                      <div key={i} className="flex gap-4 p-4 bg-white/[0.02] border border-white/5 rounded-xl hover:bg-white/[0.05] transition-all">
                        <span className="text-xs font-mono text-white/30 pt-1">{n.time}</span>
                        <p className="text-sm text-white/70">{n.msg}</p>
                      </div>
                    ))}
                  </div>
               </div>
            </div>
          </div>

          {/* Data Side Column */}
          <div className="lg:col-span-4 space-y-8">
            {/* Historical Transit */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
              <h3 className="text-sm font-bold uppercase tracking-widest text-white/70 italic mb-8">{t('Performance Metrics')}</h3>
              
              <div className="space-y-10">
                {/* Efficiency Area Chart */}
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Efficiency Wave</span>
                    <span className="text-lg font-black italic">Avg 91.4%</span>
                  </div>
                  <div className="h-40 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={ship.performance}>
                        <defs>
                          <linearGradient id="colorEff" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                        <XAxis dataKey="time" stroke="#ffffff30" fontSize={10} axisLine={false} tickLine={false} />
                        <YAxis hide />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#111', border: '1px solid #ffffff20', borderRadius: '12px', fontSize: '10px' }}
                          itemStyle={{ color: '#fff' }}
                        />
                        <Area type="monotone" dataKey="efficiency" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorEff)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Fuel Consumption Bar Chart */}
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Fuel Consumption</span>
                    <span className="text-lg font-black italic text-white/60">452L/hr</span>
                  </div>
                  <div className="h-40 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={ship.performance}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                        <XAxis dataKey="time" stroke="#ffffff30" fontSize={10} axisLine={false} tickLine={false} />
                        <YAxis hide />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#111', border: '1px solid #ffffff20', borderRadius: '12px', fontSize: '10px' }}
                          itemStyle={{ color: '#fff' }}
                          cursor={{ fill: '#ffffff05' }}
                        />
                        <Bar dataKey="fuel" fill="#3b82f6" radius={[4, 4, 0, 0]} opacity={0.8} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex justify-between">
                <div>
                  <span className="text-[10px] text-white/40 uppercase font-bold block mb-1">Operational Health</span>
                  <span className="text-xl font-black italic text-green-500">Optimal <ArrowUpRight className="inline" size={16} /></span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-white/40 uppercase font-bold block mb-1">System Load</span>
                  <span className="text-xl font-black italic text-white/40">Moderate</span>
                </div>
              </div>
            </div>

            {/* Transit History Table */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
               <h3 className="text-sm font-bold uppercase tracking-widest text-white/70 italic mb-6">Transit Log</h3>
               <div className="space-y-4">
                  {ship.history.map((h, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-white/[0.02] border border-white/5 rounded-xl">
                      <div>
                        <span className="text-[10px] font-mono text-white/30 block">{h.date}</span>
                        <span className="text-sm font-bold text-white/90">{h.event || 'Checkpoint Alpha'}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-white/20 uppercase font-bold block">Position</span>
                        <span className="text-xs font-mono text-blue-500">{h.lat.toFixed(1)}°N / {h.lng.toFixed(1)}°E</span>
                      </div>
                    </div>
                  ))}
               </div>
            </div>

            {/* Gasoline Party Section */}
            <div className="bg-gradient-to-br from-blue-900/20 to-black border border-blue-500/30 rounded-3xl p-8 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity">
                  <Sparkles size={48} className="text-blue-500" />
               </div>
               <div className="relative z-10">
                  <div className="flex items-center gap-2 text-blue-500 text-[10px] font-bold uppercase tracking-[0.3em] mb-4">
                    Exclusive Elite Event
                  </div>
                  <h3 className="text-2xl font-black italic text-white uppercase tracking-tighter mb-4">{t('Gasoline Party Access')}</h3>
                  <p className="text-sm text-white/60 mb-8 leading-relaxed">
                    {t('Generate your unique digital pass for the upcoming ultra-exclusive maritime gala. Share your status with the elite community.')}
                  </p>
                  
                  {genImage ? (
                    <div className="space-y-6">
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }} 
                        animate={{ opacity: 1, scale: 1 }}
                        className="aspect-square rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
                      >
                         <img src={genImage} alt="Gasoline Party Pass" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </motion.div>
                      <div className="flex gap-4">
                        <button className="flex-1 py-4 bg-white text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-blue-600 hover:text-white transition-all">
                          <Download size={18} /> Download
                        </button>
                        <button className="p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all">
                          <Share2 size={18} />
                        </button>
                      </div>
                      <button 
                        onClick={() => setGenImage(null)}
                        className="text-white/30 text-xs w-full text-center hover:text-white transition-all"
                      >
                        Generate New Version
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={handleGenerateSocial}
                      disabled={isGenerating}
                      className="w-full py-5 bg-blue-600 text-white font-black italic tracking-widest uppercase rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                    >
                      {isGenerating ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Coding Pass...
                        </>
                      ) : (
                        <>{t('Generate Digital Pass')} <ArrowUpRight size={18} /></>
                      )}
                    </button>
                  )}

                  {genError && (
                    <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3">
                       <AlertTriangle className="text-red-500" size={18} />
                       <span className="text-xs text-red-500/80">{genError}</span>
                    </div>
                  )}
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

// --- App Shell ---

function HomePage({ onAccessClick }: { onAccessClick: () => void }) {
  const { t } = useTranslation();
  return (
    <>
      <Hero />
      <section className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="flex-1">
             <SectionHeader title={t("The Apex of")} subtitle={t("Maritime Intelligence")} />
             <p className="text-black/60 text-lg leading-relaxed mb-8">
               Our integrated fleet management systems provide more than just location—they deliver precision operational intelligence. From deep-sea cargo transit to complex port logistics, we ensure that the global pulse of trade never misses a beat.
             </p>
             <div className="grid grid-cols-2 gap-8 mb-10">
                <div>
                  <h4 className="text-4xl font-black italic mb-1">92<span className="text-blue-600">+</span></h4>
                  <p className="text-xs uppercase font-bold tracking-widest text-black/40">Vessels in fleet</p>
                </div>
                <div>
                  <h4 className="text-4xl font-black italic mb-1">150<span className="text-blue-600">+</span></h4>
                  <p className="text-xs uppercase font-bold tracking-widest text-black/40">Global Ports</p>
                </div>
             </div>
             <button 
               onClick={onAccessClick}
               className="px-10 py-5 bg-black text-white font-black italic tracking-widest uppercase rounded hover:bg-blue-600 transition-all flex items-center gap-4 group"
             >
               Enter Tracking Gateway <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
             </button>
          </div>
          <div className="flex-1 relative">
             <div className="absolute -top-10 -left-10 w-40 h-40 border-l border-t border-blue-600 z-10" />
             <div className="absolute -bottom-10 -right-10 w-40 h-40 border-r border-b border-blue-600 z-10" />
             <img 
               src="https://images.unsplash.com/photo-1516216628859-9bccecad13c7?q=80&w=2071&auto=format&fit=crop" 
               className="w-full h-[600px] object-cover relative z-0 grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl"
               alt="Vessel"
             />
          </div>
        </div>
      </section>
      <Services />
    </>
  );
}

export default function App() {
  const [activeShipId, setActiveShipId] = useState<string | null>(null);
  const [loginVisible, setLoginVisible] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>(() => {
    const saved = localStorage.getItem('nexacrude_search_history');
    return saved ? JSON.parse(saved) : [];
  });

  const handleLoginConfirm = (id: string) => {
    const updatedHistory = [id, ...searchHistory.filter(h => h !== id)].slice(0, 5);
    setSearchHistory(updatedHistory);
    localStorage.setItem('nexacrude_search_history', JSON.stringify(updatedHistory));
    
    setActiveShipId(id);
    setIsAuthenticated(true);
    setLoginVisible(false);
  };

  const handleClearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('nexacrude_search_history');
  };

  return (
    <Router>
      <div className="font-sans selection:bg-blue-600 selection:text-white overflow-x-hidden">
        <Navbar onLogin={() => setLoginVisible(true)} />
        
        <AnimatePresence>
          {loginVisible && (
            <LoginModal 
               onClose={() => setLoginVisible(false)} 
               onConfirm={handleLoginConfirm}
               history={searchHistory}
               onClearHistory={handleClearHistory}
            />
          )}
        </AnimatePresence>

        <Routes>
          <Route path="/" element={<HomePage onAccessClick={() => setLoginVisible(true)} />} />
          <Route path="/track/:id" element={<TrackingHub shipId={activeShipId || ''} />} />
        </Routes>

        {isAuthenticated && activeShipId && <NavigateToTrack id={activeShipId} />}

        <footer className="py-20 bg-black text-white px-6 border-t border-white/5">
           <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
              <div className="max-w-md">
                 <div className="flex items-center gap-2 mb-6">
                    <Anchor className="text-blue-600" size={32} />
                    <span className="text-3xl font-black italic tracking-tighter uppercase">Nexacrude</span>
                 </div>
                 <p className="text-white/40 text-sm leading-relaxed mb-8">
                   Nexacrude is a global leader in logistics and transportation, driving trade through sophisticated maritime solutions and a commitment to operational excellence.
                 </p>
                 <div className="flex gap-4">
                    {['LinkedIn', 'X', 'Instagram'].map(social => (
                      <button key={social} className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-white/40 hover:text-white hover:border-white transition-all">
                        {social[0]}
                      </button>
                    ))}
                 </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
                 {[
                   { title: 'Fleet', links: ['Tankers', 'Dry Bulk', 'Chemical', 'Logistics'] },
                   { title: 'Corporate', links: ['About Us', 'Careers', 'Interim Reports', 'Media'] },
                   { title: 'Legal', links: ['Terms', 'Privacy', 'Compliance', 'Ethics'] }
                 ].map(col => (
                   <div key={col.title}>
                     <h4 className="font-bold uppercase tracking-widest text-[10px] mb-6 text-white/30">{col.title}</h4>
                     <ul className="space-y-3">
                        {col.links.map(link => (
                          <li key={link}><Link to="#" className="text-sm text-white/60 hover:text-white transition-colors">{link}</Link></li>
                        ))}
                     </ul>
                   </div>
                 ))}
              </div>
           </div>
           <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase font-bold tracking-[0.2em] text-white/20">
              <span>© 2024 Nexacrude Global Shipping. All rights reserved.</span>
              <div className="flex gap-6">
                 <span>Member of Global Shipping Council</span>
                 <span>ISO 9001 Certified</span>
              </div>
           </div>
        </footer>
      </div>
    </Router>
  );
}

function NavigateToTrack({ id }: { id: string }) {
  const navigate = useNavigate();
  useEffect(() => {
    navigate(`/track/${id}`);
  }, [id, navigate]);
  return null;
}
