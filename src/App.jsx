import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CampusProvider } from './context/CampusContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CampusMateModal } from './components/CampusMateModal';
import { LandingPage } from './pages/LandingPage';
import { DashboardHub } from './pages/DashboardHub';
import { CampusMatePage } from './pages/CampusMatePage';
import { CampusMapPage } from './pages/CampusMapPage';
import { DigitalTwinPage } from './pages/DigitalTwinPage';

function App() {
  return (
    <CampusProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-[#FBF7F0] text-[#292524] selection:bg-[#722F37] selection:text-white">
          {/* Main Top Navigation with Language & Role Switcher */}
          <Navbar />

          {/* Main Route Content */}
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/dashboard" element={<DashboardHub />} />
              <Route path="/campusmate" element={<CampusMatePage />} />
              <Route path="/map" element={<CampusMapPage />} />
              <Route path="/digital-twin" element={<DigitalTwinPage />} />
              <Route path="*" element={<LandingPage />} />
            </Routes>
          </main>

          {/* Global Floating CampusMate AI Assistant with Text & Voice Mode */}
          <CampusMateModal />

          {/* Comprehensive University Footer with Emergency Hotline */}
          <Footer />
        </div>
      </Router>
    </CampusProvider>
  );
}

export default App;
