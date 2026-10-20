import React from 'react';
import { useCampus } from '../context/CampusContext';
import {
  Cpu,
  Zap,
  Droplets,
  Wind,
  Thermometer,
  Sun,
  AlertTriangle,
  Sparkles,
  TrendingDown,
  Building2,
  CheckCircle2,
  ShieldCheck
} from 'lucide-react';

export const DigitalTwinPage = () => {
  const { digitalTwinMetrics } = useCampus();

  return (
    <div className="min-h-screen bg-[#FBF7F0] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#2F7D5B]/15 text-[#2F7D5B] text-xs font-bold uppercase tracking-wider mb-2">
              <Cpu className="w-3.5 h-3.5" />
              <span>IoT Spatial Telemetry & AI Analytics</span>
            </div>
            <h1 className="text-3xl font-display font-extrabold text-[#722F37]">
              Campus Digital Twin & Environmental Monitor
            </h1>
            <p className="text-xs sm:text-sm text-[#766C66] mt-1">
              Live multi-node sensory streams monitoring grid load, water manifolds, ambient AQI, and equipment wear.
            </p>
          </div>

          <div className="px-3.5 py-1.5 rounded-xl bg-white border border-[#F3E8D2] text-xs font-semibold text-[#766C66] shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#10b981] inline-block mr-2 animate-ping" />
            <span>{digitalTwinMetrics.simulatedSensorsLabel}</span>
          </div>
        </div>

        {/* 4 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Power */}
          <div className="bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm space-y-3">
            <div className="flex items-center justify-between text-xs text-[#766C66]">
              <span className="font-semibold">Campus Power Grid</span>
              <Zap className="w-4 h-4 text-[#722F37]" />
            </div>
            <div className="text-3xl font-extrabold text-[#722F37]">
              {digitalTwinMetrics.campusPowerUsageKW} kW
            </div>
            <div className="w-full bg-[#F3E8D2] h-2 rounded-full overflow-hidden">
              <div className="bg-[#722F37] h-full rounded-full" style={{ width: '62%' }} />
            </div>
            <p className="text-[11px] text-[#2F7D5B] font-bold flex items-center space-x-1">
              <TrendingDown className="w-3.5 h-3.5" />
              <span>4.8% lower than historical peak</span>
            </p>
          </div>

          {/* Water */}
          <div className="bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm space-y-3">
            <div className="flex items-center justify-between text-xs text-[#766C66]">
              <span className="font-semibold">Water Consumption</span>
              <Droplets className="w-4 h-4 text-[#06b6d4]" />
            </div>
            <div className="text-3xl font-extrabold text-[#082848]">
              {digitalTwinMetrics.dailyWaterConsumptionLiters.toLocaleString()} L
            </div>
            <div className="w-full bg-[#F3E8D2] h-2 rounded-full overflow-hidden">
              <div className="bg-[#06b6d4] h-full rounded-full" style={{ width: '45%' }} />
            </div>
            <p className="text-[11px] text-[#2F7D5B] font-bold">
              Pressure balance optimal across all 8 hostels
            </p>
          </div>

          {/* AQI */}
          <div className="bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm space-y-3">
            <div className="flex items-center justify-between text-xs text-[#766C66]">
              <span className="font-semibold">Average Indoor AQI</span>
              <Wind className="w-4 h-4 text-[#2F7D5B]" />
            </div>
            <div className="text-3xl font-extrabold text-[#2F7D5B]">
              {digitalTwinMetrics.averageIndoorAQI} AQI
            </div>
            <div className="w-full bg-[#F3E8D2] h-2 rounded-full overflow-hidden">
              <div className="bg-[#2F7D5B] h-full rounded-full" style={{ width: '25%' }} />
            </div>
            <p className="text-[11px] text-[#2F7D5B] font-bold">
              Good air quality (PM2.5: 8 µg/m³)
            </p>
          </div>

          {/* Solar Generation */}
          <div className="bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm space-y-3">
            <div className="flex items-center justify-between text-xs text-[#766C66]">
              <span className="font-semibold">Solar Canopy Generation</span>
              <Sun className="w-4 h-4 text-[#C18A32]" />
            </div>
            <div className="text-3xl font-extrabold text-[#C18A32]">
              {digitalTwinMetrics.solarGenerationKW} kW
            </div>
            <div className="w-full bg-[#F3E8D2] h-2 rounded-full overflow-hidden">
              <div className="bg-[#C18A32] h-full rounded-full" style={{ width: '70%' }} />
            </div>
            <p className="text-[11px] text-[#766C66]">
              Offsetting 33.2% daytime collegiate demand
            </p>
          </div>
        </div>

        {/* Building Telemetry Grid */}
        <div className="bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#F3E8D2]">
            <div>
              <h3 className="font-display font-bold text-lg text-[#722F37]">
                Building-Wise Telemetry Node Registry
              </h3>
              <p className="text-xs text-[#766C66]">Live thermal, power, and air quality telemetry.</p>
            </div>
            <span className="text-xs font-bold text-[#2F7D5B] bg-[#2F7D5B]/15 px-3 py-1 rounded-full">
              {digitalTwinMetrics.activeConnectedSensors} LoRaWAN Nodes Online
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {digitalTwinMetrics.buildingsTelemetry.map((b, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl border border-[#F3E8D2] bg-[#FBF7F0]/40 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-[#292524]">{b.name}</h4>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      b.status === 'Optimal' || b.status === 'Normal' || b.status === 'Eco-Mode'
                        ? 'bg-[#2F7D5B]/15 text-[#2F7D5B]'
                        : 'bg-[#C18A32]/15 text-[#C18A32]'
                    }`}
                  >
                    {b.status}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center pt-1">
                  <div className="bg-white p-2 rounded-xl border border-[#F3E8D2]">
                    <span className="text-[10px] text-[#766C66] block">Power</span>
                    <strong className="text-xs text-[#722F37]">{b.powerKW} kW</strong>
                  </div>
                  <div className="bg-white p-2 rounded-xl border border-[#F3E8D2]">
                    <span className="text-[10px] text-[#766C66] block">Ambient</span>
                    <strong className="text-xs text-[#292524]">{b.tempC}°C</strong>
                  </div>
                  <div className="bg-white p-2 rounded-xl border border-[#F3E8D2]">
                    <span className="text-[10px] text-[#766C66] block">AQI</span>
                    <strong className="text-xs text-[#2F7D5B]">{b.aqi}</strong>
                  </div>
                </div>

                <div className="text-xs text-[#766C66] flex items-center justify-between pt-1">
                  <span>Occupancy: <strong className="text-[#292524]">{b.occupancy}</strong></span>
                  <span className="text-[10px] text-[#2F7D5B] font-bold">Telemetry Live</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Predictive Anomaly Insights */}
        <div className="bg-gradient-to-r from-[#F3E8D2] to-[#E2D2B5] rounded-3xl p-6 border border-[#722F37]/20 space-y-3">
          <div className="flex items-center space-x-2 text-[#722F37]">
            <Sparkles className="w-5 h-5" />
            <h3 className="font-display font-bold text-base">
              Predictive AI Insights & Preventive Maintenance Warnings
            </h3>
          </div>
          <p className="text-xs text-[#766C66]">
            Real-time machine learning inference over sensor time-series to prevent infrastructure failures.
          </p>

          <div className="space-y-2 pt-1">
            {digitalTwinMetrics.aiInsights.map((ins, i) => (
              <div
                key={i}
                className="p-3.5 rounded-xl bg-white/80 border border-white/60 text-xs text-[#292524] flex items-start space-x-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-[#2F7D5B] shrink-0 mt-0.5" />
                <span className="leading-relaxed">{ins}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
