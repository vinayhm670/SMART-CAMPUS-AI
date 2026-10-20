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
  ArrowRight,
  Sun,
  Moon
} from 'lucide-react';

export const Navbar = () => {
  const {
    darkMode,
    toggleDarkMode,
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
    <header className="sticky top-0 z-40 bg-[#FBF7F0]/95 dark:bg-[#0F172A]/95 backdrop-blur-md border-b border-[#F3E8D2] dark:border-slate-800 shadow-sm transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Brand Identity */}
          <Link to="/" className="flex items-center space-x-2 sm:space-x-3 group min-w-0">
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#722F37] to-[#4A1F27] flex items-center justify-center text-white shadow-md shadow-[#722F37]/20 transition-transform group-hover:scale-105 shrink-0">
              <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-[#F3E8D2]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center space-x-1.5">
                <span className="font-display font-extrabold text-sm sm:text-xl text-[#722F37] dark:text-[#F3E8D2] tracking-tight truncate">
                  SMART AI CAMPUS
                </span>
                <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[#722F37]/10 dark:bg-amber-400/20 text-[#722F37] dark:text-amber-300">
                  PRO
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] font-medium text-[#766C66] dark:text-slate-400 tracking-wide hidden sm:block truncate">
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
                      : 'text-[#292524] dark:text-slate-200 hover:bg-[#F3E8D2] dark:hover:bg-slate-800 hover:text-[#722F37] dark:hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Actions & Utilities */}
          <div className="flex items-center space-x-1 sm:space-x-2 shrink-0">
            {/* Desktop Only: CampusMate AI Quick Launch Button */}
            <button
              onClick={() => {
                setIsAssistantOpen(true);
                setIsVoiceMode(false);
              }}
              className="hidden lg:flex items-center space-x-2 px-3 py-2 rounded-xl bg-[#F3E8D2] dark:bg-slate-800 text-[#722F37] dark:text-amber-300 hover:bg-[#E2D2B5] dark:hover:bg-slate-700 transition-all font-semibold text-xs sm:text-sm border border-[#722F37]/20 dark:border-slate-700 shadow-xs"
              title="Open CampusMate AI Assistant"
            >
              <Sparkles className="w-4 h-4 text-[#722F37] dark:text-amber-300 animate-pulse" />
              <span>CampusMate AI</span>
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  setIsAssistantOpen(true);
                  setIsVoiceMode(true);
                }}
                className="p-1 rounded-full bg-[#722F37] dark:bg-amber-400 text-white dark:text-slate-900 hover:bg-[#4A1F27]"
                title="Start Voice Assistant"
              >
                <Mic className="w-3 h-3" />
              </span>
            </button>

            {/* Dark / Light Mode Toggle Button (ALWAYS PROMINENTLY VISIBLE on Mobile & Desktop) */}
            <button
              onClick={toggleDarkMode}
              className="p-2 sm:p-2.5 rounded-xl bg-[#F3E8D2]/60 dark:bg-slate-800 text-[#722F37] dark:text-amber-300 border border-[#722F37]/20 dark:border-slate-700 hover:scale-105 active:scale-95 transition-all shadow-xs flex items-center justify-center shrink-0"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-label="Toggle theme"
            >
              {darkMode ? (
                <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 group-hover:rotate-45 transition-transform" />
              ) : (
                <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-[#722F37] group-hover:-rotate-12 transition-transform" />
              )}
            </button>

            {/* Desktop Only: Language Switcher */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="p-2 rounded-xl text-[#292524] dark:text-slate-200 hover:bg-[#F3E8D2] dark:hover:bg-slate-800 transition-colors flex items-center space-x-1 text-xs font-semibold"
                title="Change Language"
              >
                <Globe className="w-4 h-4 text-[#722F37] dark:text-amber-300" />
                <span className="uppercase text-[11px]">{language}</span>
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-white dark:bg-[#1E293B] rounded-xl shadow-xl border border-[#F3E8D2] dark:border-slate-700 py-2 z-50">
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
                      className={`w-full text-left px-3.5 py-2 text-xs font-medium hover:bg-[#F3E8D2] dark:hover:bg-slate-700 flex items-center justify-between ${
                        language === l.code ? 'font-bold text-[#722F37] dark:text-amber-300 bg-[#F3E8D2]/40 dark:bg-slate-800' : 'text-[#292524] dark:text-slate-200'
                      }`}
                    >
                      <span>{l.label}</span>
                      {language === l.code && <CheckCircle2 className="w-3.5 h-3.5 text-[#722F37] dark:text-amber-300" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Notification Bell (Visible on Mobile and Desktop) */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifDropdownOpen(!notifDropdownOpen);
                  if (!notifDropdownOpen) markNotificationsRead();
                }}
                className="p-2 sm:p-2.5 rounded-xl text-[#292524] dark:text-slate-200 hover:bg-[#F3E8D2] dark:hover:bg-slate-800 transition-colors shrink-0"
                title="Notifications"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-[#292524] dark:text-slate-200" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#B83232] text-white text-[9px] sm:text-[10px] font-bold flex items-center justify-center animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifDropdownOpen && (
                <div className="absolute right-0 mt-2 w-72 sm:w-96 bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl border border-[#F3E8D2] dark:border-slate-700 p-4 z-50">
                  <div className="flex items-center justify-between pb-3 border-b border-[#F3E8D2] dark:border-slate-700">
                    <span className="font-display font-bold text-sm text-[#722F37] dark:text-[#F3E8D2]">Campus Notifications</span>
                    <span className="text-[11px] font-semibold text-[#766C66] dark:text-slate-300 bg-[#F3E8D2] dark:bg-slate-800 px-2 py-0.5 rounded-full">
                      {notifications.length} Total
                    </span>
                  </div>
                  <div className="divide-y divide-[#F3E8D2]/60 dark:divide-slate-700 max-h-72 overflow-y-auto mt-2">
                    {notifications.map(n => (
                      <div key={n.id} className="py-2.5 px-1 hover:bg-[#FBF7F0] dark:hover:bg-slate-800/60 rounded-lg transition-colors">
                        <div className="flex items-start justify-between">
                          <p className="text-xs font-bold text-[#292524] dark:text-slate-100">{n.title}</p>
                          <span className="text-[10px] text-[#766C66] dark:text-slate-400 whitespace-nowrap ml-2">{n.time}</span>
                        </div>
                        <p className="text-xs text-[#766C66] dark:text-slate-300 mt-0.5 leading-relaxed">{n.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Desktop Only: Role Switcher Dropdown */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center space-x-2 pl-2.5 pr-3 py-1.5 rounded-xl border border-[#F3E8D2] dark:border-slate-700 bg-white dark:bg-[#1E293B] hover:border-[#722F37] transition-all shadow-xs"
              >
                <div className="w-7 h-7 rounded-lg bg-[#722F37] text-white flex items-center justify-center text-xs font-bold">
                  {roleLabels[currentRole]?.icon}
                </div>
                <div className="text-left hidden sm:block">
                  <div className="text-xs font-bold text-[#292524] dark:text-slate-200 leading-tight">
                    {roleLabels[currentRole]?.title}
                  </div>
                  <div className="text-[10px] text-[#766C66] dark:text-slate-400">
                    {roleLabels[currentRole]?.sub}
                  </div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-[#766C66] dark:text-slate-400" />
              </button>

              {roleDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl border border-[#F3E8D2] dark:border-slate-700 p-2 z-50">
                  <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-[#766C66] dark:text-slate-400">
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
                          : 'hover:bg-[#F3E8D2]/60 dark:hover:bg-slate-800 text-[#292524] dark:text-slate-200'
                      }`}
                    >
                      <span className="text-lg">{details.icon}</span>
                      <div>
                        <div className="text-xs font-bold">{details.title}</div>
                        <div className={`text-[10px] ${currentRole === roleKey ? 'text-[#F3E8D2]' : 'text-[#766C66] dark:text-slate-400'}`}>
                          {details.sub}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile menu hamburger button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 md:hidden rounded-xl text-[#292524] dark:text-slate-200 hover:bg-[#F3E8D2] dark:hover:bg-slate-800 shrink-0"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Nav Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#F3E8D2] dark:border-slate-800 space-y-4 max-h-[80vh] overflow-y-auto">
            {/* Navigation Links */}
            <div className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                    location.pathname === link.path
                      ? 'bg-[#722F37] text-white'
                      : 'text-[#292524] dark:text-slate-200 hover:bg-[#F3E8D2] dark:hover:bg-slate-800'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* CampusMate AI Quick Launch for Mobile */}
            <div className="px-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsAssistantOpen(true);
                }}
                className="w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#722F37] to-[#4A1F27] text-white font-bold text-sm shadow-md"
              >
                <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
                <span>Open CampusMate AI Assistant</span>
              </button>
            </div>

            {/* Role Switcher in Mobile Drawer */}
            <div className="pt-3 border-t border-[#F3E8D2] dark:border-slate-800 px-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#766C66] dark:text-slate-400 mb-2 px-2">
                Active Role Perspective:
              </div>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(roleLabels).map(([roleKey, details]) => (
                  <button
                    key={roleKey}
                    onClick={() => {
                      setCurrentRole(roleKey);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center space-x-2 p-2.5 rounded-xl text-left text-xs font-bold border transition-colors ${
                      currentRole === roleKey
                        ? 'bg-[#722F37] text-white border-[#722F37]'
                        : 'bg-white dark:bg-slate-800 text-[#292524] dark:text-slate-200 border-[#F3E8D2] dark:border-slate-700'
                    }`}
                  >
                    <span className="text-base">{details.icon}</span>
                    <span className="truncate">{details.title}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Language Switcher in Mobile Drawer */}
            <div className="pt-3 border-t border-[#F3E8D2] dark:border-slate-800 px-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#766C66] dark:text-slate-400 mb-2 px-2">
                Language / भाषा / ಭಾಷೆ:
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { code: 'en', label: 'English' },
                  { code: 'hi', label: 'हिन्दी' },
                  { code: 'kn', label: 'ಕನ್ನಡ' }
                ].map(l => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLanguage(l.code);
                      setMobileMenuOpen(false);
                    }}
                    className={`p-2 rounded-xl text-xs font-bold text-center border transition-colors ${
                      language === l.code
                        ? 'bg-[#722F37] text-white border-[#722F37]'
                        : 'bg-white dark:bg-slate-800 text-[#292524] dark:text-slate-200 border-[#F3E8D2] dark:border-slate-700'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Appearance in Mobile Drawer */}
            <div className="pt-3 border-t border-[#F3E8D2] dark:border-slate-800 flex items-center justify-between px-4">
              <span className="text-xs font-semibold text-[#766C66] dark:text-slate-400">Theme Appearance</span>
              <button
                onClick={toggleDarkMode}
                className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-[#F3E8D2] dark:bg-slate-800 text-xs font-semibold text-[#722F37] dark:text-amber-300 border border-[#722F37]/20 dark:border-slate-700"
              >
                {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#722F37]" />}
                <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
