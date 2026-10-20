import React, { useState, useEffect, useRef } from 'react';
import { useCampus } from '../context/CampusContext';
import {
  Compass,
  Eye,
  Maximize2,
  Wind,
  Sun,
  Moon,
  Video,
  Activity,
  Layers,
  Sparkles,
  MapPin,
  Clock,
  Radio,
  Camera,
  Play,
  Pause,
  RefreshCw,
  Users
} from 'lucide-react';

export const LiveCampusBackground = ({ isHero = true, children }) => {
  const { theme } = useCampus();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeCam, setActiveCam] = useState('boulevard'); // 'boulevard', 'quad', 'students', 'tech'
  const [isMotionActive, setIsMotionActive] = useState(true);
  const [motionSpeed, setMotionSpeed] = useState('normal'); // 'slow', 'normal'
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  // Live real-time clock ticking every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Subtle 3D mouse parallax tracking for live camera perspective
  const handleMouseMove = (e) => {
    if (!isMotionActive || !containerRef.current) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 24; // -12px to +12px
    const y = (clientY / innerHeight - 0.5) * 16; // -8px to +8px
    setMouseOffset({ x, y });
  };

  const isDark = theme === 'dark';

  // 100% Real High-Resolution Photorealistic Campus Feeds (Zero cartoons/illustrations)
  const cameraFeeds = {
    boulevard: {
      id: 'CAM-01',
      name: 'Central Boulevard & Road',
      location: 'North Campus Main Avenue',
      dayUrl: 'https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&w=2400&q=85',
      nightUrl: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=2400&q=85',
      desc: 'Paved campus avenue, tree-lined road, bus stop, and academic halls'
    },
    quad: {
      id: 'CAM-02',
      name: 'University Quad & Park',
      location: 'Central Library Grounds',
      dayUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=2400&q=85',
      nightUrl: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=2400&q=85',
      desc: 'Historic stone collegiate architecture, manicured park lawn & oak trees'
    },
    students: {
      id: 'CAM-03',
      name: 'Student Walkway & Plaza',
      location: 'Student Union Walkway',
      dayUrl: 'https://images.unsplash.com/photo-1525921429624-479b6a26d84d?auto=format&fit=crop&w=2400&q=85',
      nightUrl: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=2400&q=85',
      desc: 'Active students with backpacks walking between lectures, lawn seating'
    },
    tech: {
      id: 'CAM-04',
      name: 'Innovation Tech Block',
      location: 'Engineering Science Quad',
      dayUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=2400&q=85',
      nightUrl: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=2400&q=85',
      desc: 'Collegiate grand facade, green trees, pathways, and research pavilion'
    }
  };

  const currentFeed = cameraFeeds[activeCam] || cameraFeeds.boulevard;
  const currentBgImage = isDark ? currentFeed.nightUrl : currentFeed.dayUrl;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={`relative w-full overflow-hidden select-none transition-colors duration-700 ${
        isHero ? 'min-h-[92vh] flex items-center justify-center' : 'min-h-[520px]'
      } bg-[#0A0F1D]`}
    >
      {/* ============================================================ */}
      {/* 1. REAL PHOTOREALISTIC MOVABLE CAMPUS PANORAMA (NO CARTOONS) */}
      {/* ============================================================ */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Real High-Resolution Campus Photography Layer with Dynamic Motion */}
        <div
          className={`absolute inset-[-40px] bg-cover bg-center transition-all duration-1000 ease-out ${
            isMotionActive
              ? motionSpeed === 'slow'
                ? 'animate-campus-pan-slow'
                : 'animate-campus-pan'
              : 'scale-105'
          }`}
          style={{
            backgroundImage: `url('${currentBgImage}')`,
            transform: `translate3d(${mouseOffset.x}px, ${mouseOffset.y}px, 0)`,
            willChange: 'transform'
          }}
        />

        {/* Real Secondary Depth / Parallax Accent Layer */}
        <div
          className={`absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay pointer-events-none transition-transform duration-700 ${
            isMotionActive ? 'animate-campus-drift' : ''
          }`}
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=2400&q=80')`,
            transform: `translate3d(${-mouseOffset.x * 0.5}px, ${-mouseOffset.y * 0.5}px, 0)`
          }}
        />

        {/* Cinematic Brand Tint & Contrast Overlay (Blue & Light Beige System) */}
        {isDark ? (
          /* Midnight Deep Blue Atmospheric Overlay for Dark Mode */
          <div className="absolute inset-0 bg-gradient-to-b from-[#060D1A]/90 via-[#0A1628]/80 to-[#0A0F1D]/95 backdrop-blur-[1px]" />
        ) : (
          /* Elegant Royal Blue to Soft Warm Light Beige Gradient */
          <div className="absolute inset-0 bg-gradient-to-b from-blue-950/85 via-blue-900/65 to-[#FAF8F5]/90 backdrop-blur-[1px]" />
        )}

        {/* Subtle CCTV / Drone Telemetry Scanlines Overlay for Live Feed Aesthetic */}
        <div
          className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.15) 3px, rgba(255,255,255,0.15) 4px)'
          }}
        />

        {/* Atmospheric Vignette */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/20 to-black/60 pointer-events-none" />
      </div>

      {/* ============================================================ */}
      {/* 2. LIVE REAL CAMPUS CCTV & TELEMETRY HUD OVERLAY */}
      {/* ============================================================ */}
      <div className="absolute top-4 left-4 right-4 z-30 flex flex-wrap items-center justify-between gap-3 pointer-events-auto">
        {/* Left Side: Live Feed Indicator, Camera ID, and Clock */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Live Red Pulsing Badge */}
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-red-600/95 text-white text-xs font-bold shadow-lg backdrop-blur-md border border-red-400/40">
            <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
            <span className="tracking-wider uppercase text-[11px]">LIVE 4K FEED</span>
            <span className="opacity-75 text-[10px]">● {currentFeed.id}</span>
          </div>

          {/* Current Camera Name & Location */}
          <div className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-slate-900/85 text-blue-200 text-xs font-medium backdrop-blur-md border border-blue-500/30 shadow-md">
            <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
            <span className="font-bold text-white">{currentFeed.name}</span>
            <span className="text-slate-400 text-[11px]">({currentFeed.location})</span>
          </div>

          {/* Live Precision Clock */}
          <div className="hidden md:flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-slate-900/85 text-blue-300 text-xs font-mono font-bold backdrop-blur-md border border-blue-500/30 shadow-md">
            <Clock className="w-3.5 h-3.5 text-blue-400" />
            <span>{currentTime.toLocaleTimeString()}</span>
          </div>
        </div>

        {/* Right Side: Camera Presets Switcher & Motion Controls */}
        <div className="flex items-center space-x-2">
          {/* Real Campus Camera Selectors */}
          <div className="hidden lg:flex items-center p-1 rounded-2xl bg-slate-900/85 backdrop-blur-md border border-slate-700/80 shadow-lg space-x-1">
            {[
              { id: 'boulevard', label: 'Boulevard Road', icon: '🛣️' },
              { id: 'quad', label: 'Park & Quad', icon: '🌳' },
              { id: 'students', label: 'Student Walkway', icon: '🎒' },
              { id: 'tech', label: 'Tech Block', icon: '🏛️' }
            ].map((cam) => (
              <button
                key={cam.id}
                onClick={() => setActiveCam(cam.id)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                  activeCam === cam.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                <span>{cam.icon}</span>
                <span>{cam.label}</span>
              </button>
            ))}
          </div>

          {/* Motion Toggle Button */}
          <button
            onClick={() => setIsMotionActive(!isMotionActive)}
            className="px-3 py-1.5 rounded-full bg-slate-900/85 hover:bg-slate-800 text-blue-200 text-xs font-semibold backdrop-blur-md border border-blue-500/30 flex items-center space-x-1.5 transition-all shadow-md"
            title="Toggle realistic camera pan/drift motion"
          >
            <Activity className={`w-3.5 h-3.5 ${isMotionActive ? 'text-emerald-400 animate-spin' : 'text-slate-400'}`} style={{ animationDuration: '6s' }} />
            <span className="hidden sm:inline">{isMotionActive ? 'Drone Drift Active' : 'Drift Paused'}</span>
          </button>
        </div>
      </div>

      {/* Floating Bottom Left Telemetry Banner for Realistic Campus Immersion */}
      <div className="absolute bottom-4 left-4 z-30 hidden sm:flex items-center space-x-3 px-3.5 py-2 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-blue-500/25 text-[11px] text-slate-300 shadow-xl pointer-events-none">
        <span className="flex items-center space-x-1 text-emerald-400 font-bold">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>REAL-TIME TELEMETRY</span>
        </span>
        <span className="text-slate-500">•</span>
        <span>Temp: <strong className="text-white">22°C Clear</strong></span>
        <span className="text-slate-500">•</span>
        <span>Active on Campus: <strong className="text-white">1,420 Students</strong></span>
        <span className="text-slate-500">•</span>
        <span>Transit: <strong className="text-blue-400">Route 4 En Route</strong></span>
      </div>

      {/* ============================================================ */}
      {/* 3. FOREGROUND CONTENT (HERO HEADINGS, BUTTONS, CARDS) */}
      {/* ============================================================ */}
      <div className="relative z-20 w-full">
        {children}
      </div>

      {/* Soft Bottom Ambient Fade for Flawless Page Blending */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-20 pointer-events-none transition-colors duration-500 ${
          isDark
            ? 'bg-gradient-to-t from-[#0A0F1D] to-transparent'
            : 'bg-gradient-to-t from-[#FAF8F5] to-transparent'
        }`}
      />
    </div>
  );
};
