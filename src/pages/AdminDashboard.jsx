import React, { useState } from 'react';
import { useCampus } from '../context/CampusContext';
import { soundEffects } from '../utils/soundEffects';
import {
  Users,
  Building2,
  AlertTriangle,
  Radio,
  Activity,
  FileCheck,
  Shield,
  Zap,
  TrendingUp,
  Clock,
  Send,
  CheckCircle2,
  Volume2,
  VolumeX,
  BellRing,
  Sparkles,
  Info,
  ShieldAlert,
  Play
} from 'lucide-react';

export const AdminDashboard = () => {
  const { currentUser, tickets, addNotification, broadcastEmergencyNotice } = useCampus();
  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [broadcastSeverity, setBroadcastSeverity] = useState('emergency'); // 'emergency', 'advisory', 'notice'
  const [playSirenSound, setPlaySirenSound] = useState(true);
  const [broadcastSent, setBroadcastSent] = useState(false);
  const [lastDispatched, setLastDispatched] = useState(null);

  // Quick emergency dispatch templates
  const quickTemplates = [
    {
      title: 'Inclement Weather & Storm Advisory',
      message: 'Severe rain and flash storm alert. All classroom sessions after 03:00 PM are shifted to virtual mode. Hostels on emergency power backup.',
      severity: 'emergency'
    },
    {
      title: 'South Metro Bus Route 4 & 7 Delay',
      message: 'Water logging near Silk Board junction corridor. Routes 4 & 7 delayed by 25 minutes. Alternate university shuttles dispatched from Gate 2.',
      severity: 'advisory'
    },
    {
      title: 'Campus Central Grid Scheduled Maintenance',
      message: 'Turing Technology Block power generators active from 11:00 AM to 01:00 PM. High-performance GPU clusters unaffected.',
      severity: 'notice'
    },
    {
      title: 'Campus Emergency Safety Drill',
      message: 'Annual fire safety & evacuation drill commenced. Please assemble calmly at Designated Assembly Zone Quad B.',
      severity: 'emergency'
    }
  ];

  const handleApplyTemplate = (tmpl) => {
    setBroadcastTitle(tmpl.title);
    setBroadcastMessage(tmpl.message);
    setBroadcastSeverity(tmpl.severity);
  };

  const handleTestSiren = (e) => {
    e.preventDefault();
    soundEffects.playSirenPreview();
  };

  const handleBroadcast = (e) => {
    e.preventDefault();
    if (!broadcastTitle.trim() || !broadcastMessage.trim()) return;

    // Dispatch broadcast globally and play emergency siren
    const dispatched = broadcastEmergencyNotice({
      title: broadcastTitle,
      message: broadcastMessage,
      severity: broadcastSeverity,
      playSiren: playSirenSound && broadcastSeverity === 'emergency'
    });

    setLastDispatched(dispatched);
    setBroadcastSent(true);
    setBroadcastTitle('');
    setBroadcastMessage('');

    setTimeout(() => setBroadcastSent(false), 5000);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#0A0F1D] py-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Administrator Header */}
        <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-blue-800/40">
          <div className="flex items-center space-x-4">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-blue-400/50 shadow-md"
            />
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-white">
                  {currentUser.name}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-700 text-white border border-blue-400/30">
                  Campus Administrator
                </span>
              </div>
              <p className="text-xs sm:text-sm text-blue-200/90 mt-1">
                {currentUser.designation} • {currentUser.department} • Office: {currentUser.office}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => soundEffects.playEmergencySiren()}
              className="px-4 py-2 rounded-xl bg-red-600/90 hover:bg-red-700 text-white text-xs font-bold flex items-center space-x-2 border border-red-400/30 shadow-md transition-all"
              title="Test Emergency Siren System"
            >
              <Volume2 className="w-4 h-4 text-amber-300 animate-pulse" />
              <span>Test Alert Siren</span>
            </button>
          </div>
        </div>

        {/* Campus Overview KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-[#EFE8D8] dark:border-slate-800 shadow-sm">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Total Enrolled Students</span>
            <div className="mt-2 text-3xl font-extrabold text-blue-950 dark:text-blue-400">4,820</div>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold mt-1">98.4% Registered on Portal</p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-[#EFE8D8] dark:border-slate-800 shadow-sm">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Faculty & Researchers</span>
            <div className="mt-2 text-3xl font-extrabold text-blue-950 dark:text-blue-400">342</div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">18 Academic Departments</p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-[#EFE8D8] dark:border-slate-800 shadow-sm">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Active Support Tickets</span>
            <div className="mt-2 text-3xl font-extrabold text-amber-600 dark:text-amber-400">{tickets.length}</div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Avg resolution time: 2.4 hrs</p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-[#EFE8D8] dark:border-slate-800 shadow-sm">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Campus Energy Grid</span>
            <div className="mt-2 text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">428.6 kW</div>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold mt-1">Within optimal green threshold</p>
          </div>
        </div>

        {/* ============================================================ */}
        {/* CAMPUS EMERGENCY & NOTICE BROADCAST CONSOLE */}
        {/* ============================================================ */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border-2 border-red-500/30 shadow-xl space-y-6">
          {/* Header with Live Indicator & Siren Sound Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center shadow-lg shadow-red-600/30 shrink-0">
                <Radio className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-display font-extrabold text-xl text-slate-900 dark:text-white">
                    Campus Emergency & Notice Broadcast
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 border border-red-300 dark:border-red-800">
                    High Priority
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Dispatches immediate push alerts across student, faculty, and administration sessions with audible siren alert.
                </p>
              </div>
            </div>

            {/* Siren Sound Preview & Controls */}
            <div className="flex items-center space-x-2 shrink-0">
              <button
                type="button"
                onClick={handleTestSiren}
                className="px-3.5 py-2 rounded-xl bg-amber-50 dark:bg-slate-800 hover:bg-amber-100 dark:hover:bg-slate-700 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-slate-700 text-xs font-bold flex items-center space-x-1.5 shadow-xs transition-all"
                title="Preview emergency siren sound in browser"
              >
                <Volume2 className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>Test Siren Sound</span>
              </button>

              <label className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={playSirenSound}
                  onChange={(e) => setPlaySirenSound(e.target.checked)}
                  className="rounded text-red-600 focus:ring-red-500 w-4 h-4"
                />
                <span>Siren Sound: <strong>{playSirenSound ? 'ON 🔔' : 'MUTED 🔕'}</strong></span>
              </label>
            </div>
          </div>

          {/* Broadcast Confirmation Banner */}
          {broadcastSent && (
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border-2 border-emerald-500 text-emerald-800 dark:text-emerald-200 text-sm font-bold flex items-center justify-between shadow-md animate-fade-in">
              <div className="flex items-center space-x-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Emergency Broadcast Dispatched! Siren sounded and banner deployed campus-wide.</span>
              </div>
              <button
                onClick={() => soundEffects.playEmergencySiren()}
                className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold"
              >
                Play Siren Again
              </button>
            </div>
          )}

          {/* Quick Pre-filled Incident Templates */}
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-2">
              Quick Pre-configured Templates (1-Click Fill):
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {quickTemplates.map((tmpl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleApplyTemplate(tmpl)}
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 hover:bg-red-50 dark:hover:bg-slate-800 hover:border-red-400 text-left transition-all group"
                >
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-red-600 dark:group-hover:text-red-400 line-clamp-1">
                    {tmpl.title}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                    {tmpl.message}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Main Broadcast Input Form with 100% High-Contrast, Crystal Clear Typography */}
          <form onSubmit={handleBroadcast} className="space-y-4">
            {/* Severity Level Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                Alert Severity Level & Dispatch Protocol
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    id: 'emergency',
                    label: '🚨 Urgent Emergency',
                    sub: 'Sounds siren & pushes sticky top banner',
                    badge: 'border-red-500 bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300'
                  },
                  {
                    id: 'advisory',
                    label: '⚠️ Weather & Transit Advisory',
                    sub: 'High priority notice banner',
                    badge: 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                  },
                  {
                    id: 'notice',
                    label: '📢 Campus Operations Notice',
                    sub: 'Standard university bulletin',
                    badge: 'border-blue-500 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300'
                  }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setBroadcastSeverity(item.id)}
                    className={`p-3 rounded-2xl border-2 text-left transition-all ${
                      broadcastSeverity === item.id
                        ? `${item.badge} shadow-md`
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                    }`}
                  >
                    <div className="font-bold text-xs sm:text-sm">{item.label}</div>
                    <div className="text-[11px] opacity-75 mt-0.5">{item.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Field 1: Headline Title (High-Contrast Bold Font) */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                Broadcast Headline / Alert Subject <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Inclement Weather Alert: All Classes Shifted Online..."
                value={broadcastTitle}
                onChange={(e) => setBroadcastTitle(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm sm:text-base font-bold placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-red-600 focus:ring-4 focus:ring-red-500/20 shadow-sm transition-all"
              />
            </div>

            {/* Field 2: Detailed Message Body (High-Contrast Clean Textarea) */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                Detailed Emergency Message & Instructions <span className="text-red-600">*</span>
              </label>
              <textarea
                required
                rows={3}
                placeholder="Type the full message with designated safe assembly areas, bus schedule adjustments, or facility safety protocols..."
                value={broadcastMessage}
                onChange={(e) => setBroadcastMessage(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm sm:text-base font-medium placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-red-600 focus:ring-4 focus:ring-red-500/20 shadow-sm transition-all leading-relaxed"
              />
            </div>

            {/* Live Visual Preview Card */}
            {(broadcastTitle || broadcastMessage) && (
              <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center space-x-1">
                  <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                  <span>Live Student Feed Preview:</span>
                </span>
                <div className="p-3.5 rounded-xl bg-red-600 text-white shadow-md">
                  <div className="flex items-center space-x-2 text-[10px] font-black uppercase text-amber-300">
                    <span>🚨 {broadcastSeverity === 'emergency' ? 'EMERGENCY' : 'NOTICE'} BROADCAST</span>
                    <span>•</span>
                    <span>Just Now</span>
                  </div>
                  <h5 className="font-extrabold text-sm text-white mt-1">
                    {broadcastTitle || 'Alert Title'}
                  </h5>
                  <p className="text-xs text-red-100 mt-0.5 leading-relaxed">
                    {broadcastMessage || 'Alert details and student instructions will appear here.'}
                  </p>
                </div>
              </div>
            )}

            {/* Submit Action Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center space-x-1.5">
                <ShieldAlert className="w-4 h-4 text-red-500" />
                <span>Immediate dispatch to 4,820 student and faculty dashboards.</span>
              </div>

              <div className="flex items-center space-x-3 w-full sm:w-auto">
                <button
                  type="submit"
                  disabled={!broadcastTitle.trim() || !broadcastMessage.trim()}
                  className="w-full sm:w-auto px-7 py-3 rounded-2xl bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-extrabold transition-all shadow-lg shadow-red-600/30 hover:scale-105 active:scale-95 flex items-center justify-center space-x-2.5"
                >
                  <Send className="w-4 h-4 text-white" />
                  <span>Transmit Broadcast & Sound Siren</span>
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Campus Facilities Utilization Table */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-[#EFE8D8] dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-display font-bold text-lg text-blue-900 dark:text-blue-300">
            Facility Utilization & Energy Load
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#FAF8F5] dark:bg-slate-800 text-slate-600 dark:text-slate-300 uppercase font-bold text-[10px] tracking-wider border-b border-[#EFE8D8] dark:border-slate-700">
                <tr>
                  <th className="py-3 px-4">Building Name</th>
                  <th className="py-3 px-4">Occupancy</th>
                  <th className="py-3 px-4">Power Load</th>
                  <th className="py-3 px-4">AQI Level</th>
                  <th className="py-3 px-4">IoT Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE8D8] dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">Turing Technology Block</td>
                  <td className="py-3 px-4">78%</td>
                  <td className="py-3 px-4">124.5 kW</td>
                  <td className="py-3 px-4 text-emerald-600 dark:text-emerald-400 font-bold">34 (Optimal)</td>
                  <td className="py-3 px-4"><span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold">Connected</span></td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">Central Library</td>
                  <td className="py-3 px-4">62%</td>
                  <td className="py-3 px-4">68.2 kW</td>
                  <td className="py-3 px-4 text-emerald-600 dark:text-emerald-400 font-bold">28 (Clean)</td>
                  <td className="py-3 px-4"><span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold">Connected</span></td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">Innovation & Robotics Center</td>
                  <td className="py-3 px-4">84%</td>
                  <td className="py-3 px-4">112.4 kW</td>
                  <td className="py-3 px-4 text-amber-600 dark:text-amber-400 font-bold">42 (Moderate)</td>
                  <td className="py-3 px-4"><span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold">Connected</span></td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">Aryabhatta Hostel Complex</td>
                  <td className="py-3 px-4">94%</td>
                  <td className="py-3 px-4">82.1 kW</td>
                  <td className="py-3 px-4 text-emerald-600 dark:text-emerald-400 font-bold">46 (Good)</td>
                  <td className="py-3 px-4"><span className="px-2 py-0.5 rounded bg-blue-500/15 text-blue-600 dark:text-blue-400 font-bold">Simulated</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
