import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCampus } from '../context/CampusContext';
import {
  GraduationCap,
  Sparkles,
  Bell,
  Globe,
  User,
  ChevronDown,
  Mic,
  Menu,
  X,
  CheckCircle2,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';

export const Navbar = () => {
  const {
    currentRole,
    setCurrentRole,
    currentUser,
    language,
    setLanguage,
    t,
    notifications,
    markNotificationsRead,
    setIsAssistantOpen,
    setIsVoiceMode
  } = useCampus();

  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const roleLabels = {
    student: { title: 'Student', icon: '🎓', sub: 'Aditya Sharma' },
    faculty: { title: 'Faculty', icon: '👩‍🏫', sub: 'Dr. Meera Sen' },
    admin: { title: 'Administrator', icon: '🏛️', sub: 'Prof. R.K. Verma' },
    operations: { title: 'Operations Staff', icon: '🛠️', sub: 'Vikram Patil' }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'CampusMate AI', path: '/campusmate' },
    { name: 'Campus Map', path: '/map' },
    { name: 'Digital Twin', path: '/digital-twin' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FBF7F0]/95 backdrop-blur-md border-b border-[#F3E8D2] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand Identity */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#722F37] to-[#4A1F27] flex items-center justify-center text-white shadow-md shadow-[#722F37]/20 transition-transform group-hover:scale-105">
              <GraduationCap className="w-6 h-6 text-[#F3E8D2]" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-display font-extrabold text-xl text-[#722F37] tracking-tight">
                  SMART AI CAMPUS
                </span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[#722F37]/10 text-[#722F37]">
                  PRO
                </span>
              </div>
              <p className="text-[11px] font-medium text-[#766C66] tracking-wide hidden sm:block">
                One Smart Campus. Every Student Supported.
              </p>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#722F37] text-white shadow-sm'
                      : 'text-[#292524] hover:bg-[#F3E8D2] hover:text-[#722F37]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Actions & Utilities */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* CampusMate AI Quick Launch Button with Voice indicator */}
            <button
              onClick={() => {
                setIsAssistantOpen(true);
                setIsVoiceMode(false);
              }}
              className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-[#F3E8D2] text-[#722F37] hover:bg-[#E2D2B5] transition-all font-semibold text-xs sm:text-sm border border-[#722F37]/20 shadow-xs"
              title="Open CampusMate AI Assistant"
            >
              <Sparkles className="w-4 h-4 text-[#722F37] animate-pulse" />
              <span className="hidden lg:inline">CampusMate AI</span>
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  setIsAssistantOpen(true);
                  setIsVoiceMode(true);
                }}
                className="p-1 rounded-full bg-[#722F37] text-white hover:bg-[#4A1F27]"
                title="Start Voice Assistant"
              >
                <Mic className="w-3 h-3" />
              </span>
            </button>

            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="p-2 rounded-xl text-[#292524] hover:bg-[#F3E8D2] transition-colors flex items-center space-x-1 text-xs font-semibold"
                title="Change Language"
              >
                <Globe className="w-4 h-4 text-[#722F37]" />
                <span className="uppercase text-[11px]">{language}</span>
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-white rounded-xl shadow-xl border border-[#F3E8D2] py-2 z-50">
                  {[
                    { code: 'en', label: 'English' },
                    { code: 'hi', label: 'हिन्दी (Hindi)' },
                    { code: 'kn', label: 'ಕನ್ನಡ (Kannada)' }
                  ].map(l => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLanguage(l.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs font-medium hover:bg-[#F3E8D2] flex items-center justify-between ${
                        language === l.code ? 'font-bold text-[#722F37] bg-[#F3E8D2]/40' : 'text-[#292524]'
                      }`}
                    >
                      <span>{l.label}</span>
                      {language === l.code && <CheckCircle2 className="w-3.5 h-3.5 text-[#722F37]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifDropdownOpen(!notifDropdownOpen);
                  if (!notifDropdownOpen) markNotificationsRead();
                }}
                className="relative p-2.5 rounded-xl text-[#292524] hover:bg-[#F3E8D2] transition-colors"
                title="Notifications"
              >
                <Bell className="w-5 h-5 text-[#292524]" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#B83232] text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifDropdownOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-[#F3E8D2] p-4 z-50">
                  <div className="flex items-center justify-between pb-3 border-b border-[#F3E8D2]">
                    <span className="font-display font-bold text-sm text-[#722F37]">Campus Notifications</span>
                    <span className="text-[11px] font-semibold text-[#766C66] bg-[#F3E8D2] px-2 py-0.5 rounded-full">
                      {notifications.length} Total
                    </span>
                  </div>
                  <div className="divide-y divide-[#F3E8D2]/60 max-h-72 overflow-y-auto mt-2">
                    {notifications.map(n => (
                      <div key={n.id} className="py-2.5 px-1 hover:bg-[#FBF7F0] rounded-lg transition-colors">
                        <div className="flex items-start justify-between">
                          <p className="text-xs font-bold text-[#292524]">{n.title}</p>
                          <span className="text-[10px] text-[#766C66] whitespace-nowrap ml-2">{n.time}</span>
                        </div>
                        <p className="text-xs text-[#766C66] mt-0.5 leading-relaxed">{n.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Role Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center space-x-2 pl-2.5 pr-3 py-1.5 rounded-xl border border-[#F3E8D2] bg-white hover:border-[#722F37] transition-all shadow-xs"
              >
                <div className="w-7 h-7 rounded-lg bg-[#722F37] text-white flex items-center justify-center text-xs font-bold">
                  {roleLabels[currentRole]?.icon}
                </div>
                <div className="text-left hidden sm:block">
                  <div className="text-xs font-bold text-[#292524] leading-tight">
                    {roleLabels[currentRole]?.title}
                  </div>
                  <div className="text-[10px] text-[#766C66]">
                    {roleLabels[currentRole]?.sub}
                  </div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-[#766C66]" />
              </button>

              {roleDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-[#F3E8D2] p-2 z-50">
                  <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-[#766C66]">
                    Switch Perspective
                  </div>
                  {Object.entries(roleLabels).map(([roleKey, details]) => (
                    <button
                      key={roleKey}
                      onClick={() => {
                        setCurrentRole(roleKey);
                        setRoleDropdownOpen(false);
                      }}
                      className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                        currentRole === roleKey
                          ? 'bg-[#722F37] text-white'
                          : 'hover:bg-[#F3E8D2]/60 text-[#292524]'
                      }`}
                    >
                      <span className="text-lg">{details.icon}</span>
                      <div>
                        <div className="text-xs font-bold">{details.title}</div>
                        <div className={`text-[10px] ${currentRole === roleKey ? 'text-[#F3E8D2]' : 'text-[#766C66]'}`}>
                          {details.sub}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 md:hidden rounded-xl text-[#292524] hover:bg-[#F3E8D2]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#F3E8D2] space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-xl text-sm font-bold text-[#292524] hover:bg-[#722F37] hover:text-white"
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};
