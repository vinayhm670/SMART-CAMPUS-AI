import React from 'react';
import { useCampus } from '../context/CampusContext';
import { soundEffects } from '../utils/soundEffects';
import {
  AlertTriangle,
  Radio,
  Volume2,
  X,
  BellRing,
  ShieldAlert
} from 'lucide-react';

export const EmergencyBroadcastBanner = () => {
  const { activeBroadcast, dismissBroadcast } = useCampus();

  if (!activeBroadcast) return null;

  return (
    <div className="sticky top-20 z-50 animate-bounce-short">
      <div className="bg-gradient-to-r from-red-700 via-red-600 to-rose-700 text-white shadow-2xl border-b-2 border-red-900 px-4 py-3 sm:py-3.5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          {/* Left: Flashing siren beacon and alert content */}
          <div className="flex items-start sm:items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/30 animate-pulse">
              <ShieldAlert className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black tracking-wider bg-black/40 text-amber-300 uppercase border border-amber-400/40">
                  {activeBroadcast.severity === 'emergency' ? '🚨 EMERGENCY BROADCAST' : '📢 CAMPUS NOTICE'}
                </span>
                <span className="text-xs font-mono opacity-80">{activeBroadcast.time || 'Just now'}</span>
              </div>
              <h4 className="font-display font-extrabold text-sm sm:text-base text-white mt-0.5 leading-snug">
                {activeBroadcast.title}
              </h4>
              <p className="text-xs sm:text-sm text-red-100 font-medium leading-relaxed max-w-4xl">
                {activeBroadcast.message}
              </p>
            </div>
          </div>

          {/* Right: Sound Replay and Dismiss */}
          <div className="flex items-center space-x-2 self-end sm:self-center shrink-0">
            <button
              onClick={() => soundEffects.playEmergencySiren()}
              className="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold border border-white/30 flex items-center space-x-1.5 transition-all shadow-sm"
              title="Replay Alert Siren Sound"
            >
              <Volume2 className="w-3.5 h-3.5 text-amber-300" />
              <span className="hidden md:inline">Play Siren</span>
            </button>
            <button
              onClick={dismissBroadcast}
              className="p-1.5 rounded-xl bg-black/30 hover:bg-black/50 text-white transition-colors"
              title="Dismiss Broadcast"
              aria-label="Dismiss Broadcast"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
