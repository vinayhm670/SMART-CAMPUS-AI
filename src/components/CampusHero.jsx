import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCampus } from '../context/CampusContext';
import {
  Sparkles,
  Compass,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Bus,
  BookOpen,
  Play,
  Pause,
  Layers,
  GraduationCap
} from 'lucide-react';

export const CampusHero = () => {
  const { setIsAssistantOpen, setIsVoiceMode } = useCampus();
  const [isPlayingMotion, setIsPlayingMotion] = useState(true);

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#4A1F27]">
      {/* 1. Photorealistic Moving Campus Background Layers */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Layer A: High-Definition Campus Architecture Panorama with smooth camera pan */}
        <div
          className={`absolute inset-0 bg-cover bg-center transition-transform duration-1000 ${
            isPlayingMotion ? 'animate-campus-pan scale-105' : 'scale-100'
          }`}
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=2600&q=85')`,
            backgroundPosition: 'center 40%'
          }}
        />

        {/* Layer B: Parallax walkway, trees & glass facade depth accent */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=2400&q=80')`
          }}
        />

        {/* Layer C: Wine Red Translucent Overlay for Contrast & Premium University Brand Identity */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#4A1F27]/95 via-[#722F37]/85 to-[#4A1F27]/90 backdrop-blur-[2px]" />

        {/* Layer D: Atmospheric Vignette & Subtle Light Beams */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#260D12]/40 to-[#260D12]/90 pointer-events-none" />

        {/* Ambient Grid overlay for AI-Smart Campus vibe */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#F3E8D2 1.5px, transparent 1.5px)',
            backgroundSize: '32px 32px'
          }}
        />
      </div>

      {/* Motion Control Toggle for Accessibility */}
      <button
        onClick={() => setIsPlayingMotion(!isPlayingMotion)}
        className="absolute bottom-6 right-6 z-20 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[#F3E8D2] text-xs font-medium backdrop-blur-md border border-white/20 flex items-center space-x-1.5 transition-all"
        title="Toggle subtle background camera motion"
      >
        {isPlayingMotion ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        <span>{isPlayingMotion ? 'Motion Active' : 'Motion Paused'}</span>
      </button>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center text-white">
        {/* Academic University Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-[#F3E8D2]/15 border border-[#F3E8D2]/30 backdrop-blur-md mb-8 animate-fade-in shadow-lg">
          <GraduationCap className="w-4 h-4 text-[#F3E8D2]" />
          <span className="text-xs sm:text-sm font-semibold tracking-wide text-[#F3E8D2]">
            AI-Powered Intelligent University Ecosystem
          </span>
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#10b981] animate-ping" />
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-[#FBF7F0] max-w-4xl mx-auto leading-tight drop-shadow-md">
          Welcome to the Future of <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F3E8D2] via-white to-[#E2D2B5]">
            Smart Campus
          </span>
        </h1>

        {/* Tagline & Vision Statement */}
        <p className="mt-6 text-xl sm:text-2xl font-serif italic text-[#F3E8D2] font-medium tracking-wide">
          “One Smart Campus. Every Student Supported.”
        </p>

        <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-[#F7EEDF]/90 leading-relaxed font-normal">
          Connecting students, faculty, laboratories, transportation, libraries, and campus safety in one unified intelligent network with personal text and voice AI guidance.
        </p>

        {/* CTA Buttons Requested in Prompt */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          {/* 1. Explore Campus */}
          <Link
            to="/map"
            className="px-7 py-3.5 rounded-2xl bg-[#F3E8D2] text-[#4A1F27] font-display font-bold text-sm sm:text-base hover:bg-white hover:scale-105 active:scale-95 transition-all shadow-xl shadow-black/20 flex items-center space-x-2"
          >
            <Compass className="w-5 h-5 text-[#722F37]" />
            <span>Explore Campus</span>
          </Link>

          {/* 2. Open AI Assistant */}
          <button
            onClick={() => {
              setIsAssistantOpen(true);
              setIsVoiceMode(false);
            }}
            className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#722F37] to-[#8E3E47] text-[#FBF7F0] font-display font-bold text-sm sm:text-base border border-[#F3E8D2]/40 hover:border-[#F3E8D2] hover:scale-105 active:scale-95 transition-all shadow-xl shadow-[#722F37]/40 flex items-center space-x-2"
          >
            <Sparkles className="w-5 h-5 text-[#F3E8D2] animate-spin" style={{ animationDuration: '6s' }} />
            <span>Open AI Assistant</span>
          </button>

          {/* 3. Student Login / Portal */}
          <Link
            to="/dashboard"
            className="px-7 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-display font-bold text-sm sm:text-base backdrop-blur-md border border-white/25 hover:scale-105 active:scale-95 transition-all flex items-center space-x-2"
          >
            <span>Student Portal</span>
            <ArrowRight className="w-4 h-4 text-[#F3E8D2]" />
          </Link>
        </div>

        {/* Real-time Campus Metric Pills */}
        <div className="mt-14 pt-8 border-t border-white/15 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-3.5 border border-white/15">
            <div className="flex items-center space-x-2 text-[#F3E8D2] text-xs font-semibold">
              <Cpu className="w-4 h-4" />
              <span>Campus Digital Twin</span>
            </div>
            <div className="mt-1 text-lg font-bold text-white">284 IoT Sensors</div>
            <div className="text-[10px] text-[#F7EEDF]/80">Power, AQI, Water & Labs</div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-3.5 border border-white/15">
            <div className="flex items-center space-x-2 text-[#F3E8D2] text-xs font-semibold">
              <Bus className="w-4 h-4" />
              <span>Transit GPS</span>
            </div>
            <div className="mt-1 text-lg font-bold text-white">14 Fleet Buses</div>
            <div className="text-[10px] text-[#2F7D5B] font-bold bg-[#2F7D5B]/20 inline-block px-1.5 rounded">
              Live Connected
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-3.5 border border-white/15">
            <div className="flex items-center space-x-2 text-[#F3E8D2] text-xs font-semibold">
              <BookOpen className="w-4 h-4" />
              <span>Smart Library</span>
            </div>
            <div className="mt-1 text-lg font-bold text-white">300k+ Volumes</div>
            <div className="text-[10px] text-[#F7EEDF]/80">12 Study Pods Bookable</div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-3.5 border border-white/15">
            <div className="flex items-center space-x-2 text-[#F3E8D2] text-xs font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Safety & Triage</span>
            </div>
            <div className="mt-1 text-lg font-bold text-white">24/7 Monitored</div>
            <div className="text-[10px] text-[#F7EEDF]/80">SOS Quick Dispatch</div>
          </div>
        </div>
      </div>
    </section>
  );
};
