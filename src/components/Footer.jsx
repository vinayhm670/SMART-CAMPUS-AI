import React from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  PhoneCall,
  Shield,
  LifeBuoy,
  HeartHandshake,
  MapPin,
  Mail,
  ExternalLink,
  Sparkles
} from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[#4A1F27] text-[#F3E8D2] pt-16 pb-12 border-t border-[#722F37]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Emergency Hotline Banner */}
        <div className="bg-[#260D12] border border-[#722F37] rounded-3xl p-6 sm:p-8 mb-14 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-[#B83232] text-white flex items-center justify-center shrink-0 shadow-lg shadow-[#B83232]/30">
              <PhoneCall className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <h4 className="font-display font-bold text-lg text-white">
                24/7 Campus Emergency & Triage Hotline
              </h4>
              <p className="text-xs text-[#F3E8D2]/80 mt-0.5">
                Immediate dispatch for medical distress, campus security, and women's safety cell.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="tel:+918028459911"
              className="px-4 py-2.5 rounded-xl bg-[#722F37] hover:bg-[#8E3E47] text-white text-xs font-bold border border-[#F3E8D2]/30 transition-all flex items-center space-x-2"
            >
              <span>Security: +91 80 2845 9911</span>
            </a>
            <a
              href="tel:+918028459922"
              className="px-4 py-2.5 rounded-xl bg-[#2F7D5B] hover:bg-[#2F7D5B]/90 text-white text-xs font-bold border border-white/20 transition-all flex items-center space-x-2"
            >
              <span>Medical / Ambulance: 9922</span>
            </a>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#722F37]/80">
          {/* Brand info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-[#722F37] flex items-center justify-center text-white border border-[#F3E8D2]/30 shadow-md">
                <GraduationCap className="w-6 h-6 text-[#F3E8D2]" />
              </div>
              <span className="font-display font-extrabold text-xl text-white tracking-tight">
                SMART AI CAMPUS
              </span>
            </div>
            <p className="text-sm text-[#F7EEDF]/80 leading-relaxed max-w-sm">
              Unified digital intelligence connecting students, faculty, laboratories, transportation, libraries, and campus safety in one trustworthy ecosystem.
            </p>
            <div className="text-xs text-[#F3E8D2]/70 space-y-1.5 pt-2">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-[#F3E8D2]" />
                <span>Knowledge City, Tech Innovation Corridor, Bengaluru 560100</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#F3E8D2]" />
                <span>contact@smartcampus.edu.in</span>
              </div>
            </div>
          </div>

          {/* Academic Portals */}
          <div>
            <h5 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">
              Academic Portals
            </h5>
            <ul className="space-y-2.5 text-xs text-[#F7EEDF]/80">
              <li><Link to="/dashboard" className="hover:text-white transition-colors">Student Timetable & Grades</Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition-colors">Smart Attendance Tracker</Link></li>
              <li><Link to="/campusmate" className="hover:text-white transition-colors">CampusMate AI Mentor</Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition-colors">Library Catalog & Study Pods</Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition-colors">Scholarship & Grant Finder</Link></li>
            </ul>
          </div>

          {/* Campus Services */}
          <div>
            <h5 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">
              Campus Services
            </h5>
            <ul className="space-y-2.5 text-xs text-[#F7EEDF]/80">
              <li><Link to="/map" className="hover:text-white transition-colors">Interactive Campus Navigation</Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition-colors">Live Fleet Bus Tracking</Link></li>
              <li><Link to="/digital-twin" className="hover:text-white transition-colors">Digital Twin & Energy Monitor</Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition-colors">Lab Equipment Reservation</Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition-colors">Issue Helpdesk & Work Orders</Link></li>
            </ul>
          </div>

          {/* Governance & Safety */}
          <div>
            <h5 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">
              Safety & Ethics
            </h5>
            <ul className="space-y-2.5 text-xs text-[#F7EEDF]/80">
              <li><span className="hover:text-white cursor-pointer">AI Ethics & Responsible RAG</span></li>
              <li><span className="hover:text-white cursor-pointer">Student Privacy & No-Biometrics</span></li>
              <li><span className="hover:text-white cursor-pointer">Grievance & Anti-Harassment</span></li>
              <li><span className="hover:text-white cursor-pointer">WCAG 2.1 Accessibility</span></li>
              <li><span className="hover:text-white cursor-pointer">Audit Logs & Governance</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F3E8D2]/70 gap-4">
          <p>© 2026 Smart AI Campus. Built for modern collegiate excellence.</p>
          <div className="flex items-center space-x-4">
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Privacy Charter</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">System Status (99.98% Uptime)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
