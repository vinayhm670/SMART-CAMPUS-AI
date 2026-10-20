import React, { useState } from 'react';
import { useCampus } from '../context/CampusContext';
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
  CheckCircle2
} from 'lucide-react';

export const AdminDashboard = () => {
  const { currentUser, tickets, addNotification } = useCampus();
  const [broadcastText, setBroadcastText] = useState('');
  const [broadcastSent, setBroadcastSent] = useState(false);

  const handleBroadcast = (e) => {
    e.preventDefault();
    if (!broadcastText.trim()) return;

    addNotification({
      title: 'CAMPUS EMERGENCY BROADCAST',
      message: broadcastText,
      type: 'emergency'
    });

    setBroadcastSent(true);
    setBroadcastText('');
    setTimeout(() => setBroadcastSent(false), 4000);
  };

  return (
    <div className="min-h-screen bg-[#FBF7F0] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Administrator Header */}
        <div className="bg-gradient-to-r from-[#4A1F27] via-[#722F37] to-[#4A1F27] rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-[#F3E8D2]"
            />
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-white">
                  {currentUser.name}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#F3E8D2] text-[#4A1F27]">
                  Campus Administrator
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#F3E8D2]/90 mt-1">
                {currentUser.designation} • {currentUser.department} • Office: {currentUser.office}
              </p>
            </div>
          </div>
        </div>

        {/* Campus Overview KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white rounded-3xl p-5 border border-[#F3E8D2] shadow-sm">
            <span className="text-xs text-[#766C66]">Total Enrolled Students</span>
            <div className="mt-2 text-3xl font-extrabold text-[#722F37]">4,820</div>
            <p className="text-xs text-[#2F7D5B] font-bold mt-1">98.4% Registered on Portal</p>
          </div>

          <div className="bg-white rounded-3xl p-5 border border-[#F3E8D2] shadow-sm">
            <span className="text-xs text-[#766C66]">Faculty & Researchers</span>
            <div className="mt-2 text-3xl font-extrabold text-[#722F37]">342</div>
            <p className="text-xs text-[#766C66] mt-1">18 Academic Departments</p>
          </div>

          <div className="bg-white rounded-3xl p-5 border border-[#F3E8D2] shadow-sm">
            <span className="text-xs text-[#766C66]">Active Support Tickets</span>
            <div className="mt-2 text-3xl font-extrabold text-[#C18A32]">{tickets.length}</div>
            <p className="text-xs text-[#766C66] mt-1">Avg resolution time: 2.4 hrs</p>
          </div>

          <div className="bg-white rounded-3xl p-5 border border-[#F3E8D2] shadow-sm">
            <span className="text-xs text-[#766C66]">Campus Energy Grid</span>
            <div className="mt-2 text-3xl font-extrabold text-[#2F7D5B]">428.6 kW</div>
            <p className="text-xs text-[#2F7D5B] font-bold mt-1">Within optimal green threshold</p>
          </div>
        </div>

        {/* Emergency Broadcast Console */}
        <div className="bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm space-y-4">
          <div className="flex items-center space-x-2 text-[#B83232]">
            <Radio className="w-5 h-5 animate-pulse" />
            <h3 className="font-display font-bold text-lg">
              Campus Emergency & Notice Broadcast
            </h3>
          </div>
          <p className="text-xs text-[#766C66]">
            Push high-priority emergency notifications to all student and faculty portal dashboards instantly.
          </p>

          {broadcastSent && (
            <div className="p-3 rounded-2xl bg-[#2F7D5B]/10 border border-[#2F7D5B]/30 text-[#2F7D5B] text-xs font-bold flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Broadcast dispatched to all campus user sessions!</span>
            </div>
          )}

          <form onSubmit={handleBroadcast} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              required
              placeholder="e.g. Inclement weather alert: Classes shifted online after 03:00 PM today..."
              value={broadcastText}
              onChange={(e) => setBroadcastText(e.target.value)}
              className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#F3E8D2] text-xs bg-[#FBF7F0] focus:ring-2 focus:ring-[#722F37]/30"
            />
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#B83232] text-white text-xs font-bold hover:bg-[#992626] transition-all flex items-center justify-center space-x-2"
            >
              <Send className="w-4 h-4" />
              <span>Broadcast Now</span>
            </button>
          </form>
        </div>

        {/* Campus Facilities Utilization Table */}
        <div className="bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm space-y-4">
          <h3 className="font-display font-bold text-lg text-[#722F37]">
            Facility Utilization & Energy Load
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#FBF7F0] text-[#766C66] uppercase font-bold text-[10px] tracking-wider border-b border-[#F3E8D2]">
                <tr>
                  <th className="py-3 px-4">Building Name</th>
                  <th className="py-3 px-4">Occupancy</th>
                  <th className="py-3 px-4">Power Load</th>
                  <th className="py-3 px-4">AQI Level</th>
                  <th className="py-3 px-4">IoT Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3E8D2]">
                <tr>
                  <td className="py-3 px-4 font-bold text-[#292524]">Turing Technology Block</td>
                  <td className="py-3 px-4">78%</td>
                  <td className="py-3 px-4">124.5 kW</td>
                  <td className="py-3 px-4 text-[#2F7D5B] font-bold">34 (Optimal)</td>
                  <td className="py-3 px-4"><span className="px-2 py-0.5 rounded bg-[#2F7D5B]/15 text-[#2F7D5B] font-bold">Connected</span></td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-[#292524]">Central Library</td>
                  <td className="py-3 px-4">62%</td>
                  <td className="py-3 px-4">68.2 kW</td>
                  <td className="py-3 px-4 text-[#2F7D5B] font-bold">28 (Clean)</td>
                  <td className="py-3 px-4"><span className="px-2 py-0.5 rounded bg-[#2F7D5B]/15 text-[#2F7D5B] font-bold">Connected</span></td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-[#292524]">Innovation & Robotics Center</td>
                  <td className="py-3 px-4">84%</td>
                  <td className="py-3 px-4">112.4 kW</td>
                  <td className="py-3 px-4 text-[#C18A32] font-bold">42 (Moderate)</td>
                  <td className="py-3 px-4"><span className="px-2 py-0.5 rounded bg-[#2F7D5B]/15 text-[#2F7D5B] font-bold">Connected</span></td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-[#292524]">Aryabhatta Hostel Complex</td>
                  <td className="py-3 px-4">94%</td>
                  <td className="py-3 px-4">82.1 kW</td>
                  <td className="py-3 px-4 text-[#2F7D5B] font-bold">46 (Good)</td>
                  <td className="py-3 px-4"><span className="px-2 py-0.5 rounded bg-[#722F37]/15 text-[#722F37] font-bold">Simulated</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
