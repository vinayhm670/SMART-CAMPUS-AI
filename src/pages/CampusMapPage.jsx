import React, { useState } from 'react';
import { useCampus } from '../context/CampusContext';
import {
  Compass,
  MapPin,
  Layers,
  Search,
  Navigation,
  Info,
  Shield,
  Bus,
  BookOpen,
  Building2,
  CheckCircle2,
  Accessibility,
  ArrowRight
} from 'lucide-react';

export const CampusMapPage = () => {
  const { campusLocations } = useCampus();
  const [selectedLocation, setSelectedLocation] = useState(campusLocations[0]);
  const [mapSearch, setMapSearch] = useState('');
  const [accessibleOnly, setAccessibleOnly] = useState(false);
  const [viewMode, setViewMode] = useState('2d'); // '2d' or '3d'
  const [routeFrom, setRouteFrom] = useState('BLD-5'); // Hostel
  const [routeTo, setRouteTo] = useState('BLD-1'); // Turing Block
  const [routeDirections, setRouteDirections] = useState(null);

  const handleComputeRoute = () => {
    const startBld = campusLocations.find(l => l.id === routeFrom);
    const endBld = campusLocations.find(l => l.id === routeTo);

    setRouteDirections({
      distance: '480 meters (approx. 6 mins walking)',
      accessible: true,
      steps: [
        `Exit ${startBld?.name} via North Ground Pathway`,
        'Head straight past Central Green Courtyard and Solar Walkway',
        'Turn left near Central University Library reflection fountain',
        `Enter ${endBld?.name} via Main Glass Atrium (Elevators on East wing)`
      ]
    });
  };

  const filteredLocations = campusLocations.filter(loc => {
    const matchesSearch = loc.name.toLowerCase().includes(mapSearch.toLowerCase()) || loc.category.toLowerCase().includes(mapSearch.toLowerCase());
    return accessibleOnly ? matchesSearch && loc.accessible : matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#FBF7F0] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Title Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#722F37]/10 text-[#722F37] text-xs font-bold uppercase tracking-wider mb-2">
              <Compass className="w-3.5 h-3.5" />
              <span>Wayfinding & Spatial Intelligence</span>
            </div>
            <h1 className="text-3xl font-display font-extrabold text-[#722F37]">
              Interactive Campus Navigation Map
            </h1>
            <p className="text-xs sm:text-sm text-[#766C66]">
              Search buildings, locate labs, inspect real-time IoT occupancy, and find accessible pathways.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode(viewMode === '2d' ? '3d' : '2d')}
              className="px-4 py-2 rounded-xl bg-white border border-[#F3E8D2] text-[#722F37] hover:bg-[#F3E8D2] text-xs font-bold transition-all shadow-xs flex items-center space-x-2"
            >
              <Layers className="w-4 h-4" />
              <span>View: {viewMode === '2d' ? 'Switch to Isometric 3D' : 'Switch to 2D Plan'}</span>
            </button>
          </div>
        </div>

        {/* Map Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Interactive Canvas Map Simulator */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm flex flex-col justify-between min-h-[520px]">
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between pb-4 border-b border-[#F3E8D2] gap-3">
              <div className="flex items-center space-x-3 text-xs text-[#766C66]">
                <span className="flex items-center space-x-1">
                  <span className="w-3 h-3 rounded-full bg-[#722F37]" />
                  <span>Academic</span>
                </span>
                <span className="flex items-center space-x-1">
                  <span className="w-3 h-3 rounded-full bg-[#2F7D5B]" />
                  <span>Research & Labs</span>
                </span>
                <span className="flex items-center space-x-1">
                  <span className="w-3 h-3 rounded-full bg-[#C18A32]" />
                  <span>Hostel & Food</span>
                </span>
              </div>

              <label className="flex items-center space-x-2 text-xs font-bold text-[#722F37] cursor-pointer">
                <input
                  type="checkbox"
                  checked={accessibleOnly}
                  onChange={(e) => setAccessibleOnly(e.target.checked)}
                  className="rounded text-[#722F37] focus:ring-[#722F37]"
                />
                <Accessibility className="w-4 h-4" />
                <span>Wheelchair Accessible Routes Only</span>
              </label>
            </div>

            {/* Interactive Campus SVG Map */}
            <div
              className={`relative my-4 flex-1 w-full min-h-[380px] rounded-2xl bg-gradient-to-br from-[#FBF7F0] to-[#F3E8D2] border border-[#F3E8D2] overflow-hidden flex items-center justify-center p-4 transition-transform duration-500 ${
                viewMode === '3d' ? 'rotate-x-12 rotate-z-2 scale-95 shadow-inner' : ''
              }`}
            >
              {/* Campus Roads & Walkways SVG lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
                <line x1="20%" y1="25%" x2="80%" y2="72%" stroke="#722F37" strokeWidth="6" strokeDasharray="8 6" />
                <line x1="38%" y1="35%" x2="52%" y2="48%" stroke="#722F37" strokeWidth="5" />
                <line x1="52%" y1="48%" x2="68%" y2="30%" stroke="#722F37" strokeWidth="5" />
                <line x1="25%" y1="58%" x2="56%" y2="65%" stroke="#722F37" strokeWidth="5" />
                <line x1="45%" y1="22%" x2="82%" y2="42%" stroke="#722F37" strokeWidth="5" />
                {/* Emergency Assembly Zone Circle */}
                <circle cx="50%" cy="50%" r="48" fill="#2F7D5B" fillOpacity="0.1" stroke="#2F7D5B" strokeWidth="2" strokeDasharray="4 4" />
                <text x="50%" y="50%" textAnchor="middle" fill="#2F7D5B" fontSize="11" fontWeight="bold" dy=".3em">
                  Central Assembly Zone
                </text>
              </svg>

              {/* Campus Building Hotspots */}
              {campusLocations.map((loc) => {
                const isSelected = selectedLocation?.id === loc.id;
                return (
                  <button
                    key={loc.id}
                    onClick={() => setSelectedLocation(loc)}
                    style={{ left: `${loc.coordinates.x}%`, top: `${loc.coordinates.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 group transition-transform ${
                      isSelected ? 'scale-125 z-20' : 'hover:scale-110 z-10'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-2xl flex items-center justify-center shadow-lg transition-colors ${
                        isSelected
                          ? 'bg-[#722F37] text-white ring-4 ring-[#F3E8D2]'
                          : 'bg-white text-[#722F37] border border-[#722F37]/30'
                      }`}
                    >
                      <Building2 className="w-4 h-4" />
                    </div>

                    {/* Popover Badge */}
                    <div
                      className={`mt-1 whitespace-nowrap px-2 py-0.5 rounded-md text-[10px] font-bold shadow-sm transition-all ${
                        isSelected
                          ? 'bg-[#722F37] text-white'
                          : 'bg-white/95 text-[#292524] border border-[#F3E8D2]'
                      }`}
                    >
                      {loc.name.split(' ')[0]}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom info banner */}
            <div className="pt-3 border-t border-[#F3E8D2] flex items-center justify-between text-xs text-[#766C66]">
              <span>Click any building icon to inspect live sensors, floor plans, and route options.</span>
              <span className="font-bold text-[#2F7D5B]">Emergency Triage Point Active</span>
            </div>
          </div>

          {/* Right: Building Details & Route Finder */}
          <div className="lg:col-span-4 space-y-6">
            {/* Selected Location Profile Card */}
            {selectedLocation && (
              <div className="bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#F3E8D2] text-[#722F37]">
                    {selectedLocation.category}
                  </span>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#2F7D5B]/15 text-[#2F7D5B]">
                    {selectedLocation.sensors}
                  </span>
                </div>

                <h3 className="font-display font-extrabold text-xl text-[#722F37]">
                  {selectedLocation.name}
                </h3>
                <p className="text-xs text-[#766C66] leading-relaxed">
                  {selectedLocation.description}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                  <div className="bg-[#FBF7F0] p-3 rounded-xl border border-[#F3E8D2]">
                    <span className="text-[#766C66]">Floors:</span>
                    <div className="font-bold text-base text-[#292524]">{selectedLocation.floors} Floors</div>
                  </div>
                  <div className="bg-[#FBF7F0] p-3 rounded-xl border border-[#F3E8D2]">
                    <span className="text-[#766C66]">Live Occupancy:</span>
                    <div className="font-bold text-base text-[#722F37]">{selectedLocation.occupancy}</div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      setRouteTo(selectedLocation.id);
                      handleComputeRoute();
                    }}
                    className="w-full py-2.5 rounded-xl bg-[#722F37] hover:bg-[#4A1F27] text-white text-xs font-bold transition-all flex items-center justify-center space-x-2 shadow-sm"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>Get Directions Here</span>
                  </button>
                </div>
              </div>
            )}

            {/* Turn-by-Turn Route Calculator */}
            <div className="bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm space-y-4">
              <h4 className="font-display font-bold text-base text-[#292524] flex items-center space-x-2">
                <Navigation className="w-4 h-4 text-[#722F37]" />
                <span>Turn-by-Turn Route Finder</span>
              </h4>

              <div className="space-y-3">
                <div>
                  <label className="text-[11px] font-bold text-[#766C66] block mb-1">Starting Point</label>
                  <select
                    value={routeFrom}
                    onChange={(e) => setRouteFrom(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#F3E8D2] text-xs bg-[#FBF7F0]"
                  >
                    {campusLocations.map(l => (
                      <option key={l.id} value={l.id}>{l.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-[#766C66] block mb-1">Destination</label>
                  <select
                    value={routeTo}
                    onChange={(e) => setRouteTo(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#F3E8D2] text-xs bg-[#FBF7F0]"
                  >
                    {campusLocations.map(l => (
                      <option key={l.id} value={l.id}>{l.name}</option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={handleComputeRoute}
                  className="w-full py-2 rounded-xl bg-[#F3E8D2] hover:bg-[#E2D2B5] text-[#722F37] text-xs font-bold transition-all"
                >
                  Calculate Walking Route
                </button>
              </div>

              {routeDirections && (
                <div className="mt-4 p-4 rounded-2xl bg-[#FBF7F0] border border-[#F3E8D2] space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-[#2F7D5B]">
                    <span>{routeDirections.distance}</span>
                    <span>Accessible Path ✓</span>
                  </div>
                  <ol className="space-y-1.5 text-xs text-[#766C66] list-decimal list-inside">
                    {routeDirections.steps.map((st, i) => (
                      <li key={i}>{st}</li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
