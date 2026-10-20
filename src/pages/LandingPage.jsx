import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCampus } from '../context/CampusContext';
import { CampusHero } from '../components/CampusHero';
import { FAQ_ITEMS } from '../data/mockData';
import {
  Sparkles,
  BookOpen,
  Calendar,
  Clock,
  Compass,
  Bus,
  ShieldCheck,
  Cpu,
  GraduationCap,
  Users,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Activity,
  Layers,
  Award,
  Zap,
  Mic,
  Send,
  Building2,
  Wrench,
  AlertCircle
} from 'lucide-react';

export const LandingPage = () => {
  const { setIsAssistantOpen, setIsVoiceMode, sendAIMessage } = useCampus();
  const [openFaq, setOpenFaq] = useState(0);
  const [demoPrompt, setDemoPrompt] = useState('What is my next class?');
  const [demoReply, setDemoReply] = useState(
    'Based on your official CS 6th Semester timetable, your next class is Neural Networks & Deep Learning (CS601) in Hall 302, Tech Block A with Dr. Meera Sen at 09:00 AM.'
  );

  const handleDemoAsk = (prompt) => {
    setDemoPrompt(prompt);
    if (prompt.includes('attendance')) {
      setDemoReply(
        'Your current attendance is 84.8% across all subjects. To elevate Natural Language Processing from 75% to 80%, you need to attend the next 4 scheduled lectures.'
      );
    } else if (prompt.includes('bus')) {
      setDemoReply(
        'Route 4 (South Metro Corridor) is running on schedule with KA-05-CA-4022 currently at Silk Board Junction. Estimated arrival at your campus stop is 8:42 AM.'
      );
    } else if (prompt.includes('pod') || prompt.includes('book')) {
      setDemoReply(
        'Collaborative Study Pod #4 in Central Library is available today from 03:00 PM - 05:00 PM. Tap "Open AI Assistant" to confirm this reservation.'
      );
    } else {
      setDemoReply(
        'Based on your official CS 6th Semester timetable, your next class is Neural Networks & Deep Learning (CS601) in Hall 302, Tech Block A with Dr. Meera Sen at 09:00 AM.'
      );
    }
  };

  const featureCards = [
    {
      icon: Clock,
      title: 'Smart Timetable & Planner',
      desc: 'Synchronized daily lecture views, conflict detection, exam dates, and AI-generated personalized study blocks.',
      tag: 'Academic'
    },
    {
      icon: Award,
      title: 'Attendance & Target Calculator',
      desc: 'Automatic percentage tracking by subject with transparent target calculators. No covert biometrics.',
      tag: 'Progress'
    },
    {
      icon: Sparkles,
      title: 'CampusMate Voice & Text AI',
      desc: 'Context-aware student companion answering questions via Web Speech API and grounding answers in approved college regulations.',
      tag: 'AI Assistant'
    },
    {
      icon: Building2,
      title: 'Lab & Facility Reservation',
      desc: 'Real-time equipment booking for GPU workstations, robotics bays, and quiet study pods with sensor-verified occupancy.',
      tag: 'Infrastructure'
    },
    {
      icon: Bus,
      title: 'Smart Campus Transit GPS',
      desc: 'Live fleet location tracking, delay push alerts, route maps, and seat management for college buses.',
      tag: 'Mobility'
    },
    {
      icon: BookOpen,
      title: 'Smart Library & AI Summaries',
      desc: 'Search 300k+ volumes, check digital shelf availability, reserve books, and read instant AI concept recaps.',
      tag: 'Learning'
    },
    {
      icon: ShieldCheck,
      title: 'Campus Safety & Rapid Triage',
      desc: 'Emergency SOS broadcasts, direct security & medical hotlines, hazard reporting, and assembly map routes.',
      tag: 'Security'
    },
    {
      icon: Cpu,
      title: 'Digital Twin & Energy Grid',
      desc: 'Campus-wide IoT telemetry monitoring power kW, water consumption, AQI levels, and predictive maintenance.',
      tag: 'Sustainability'
    }
  ];

  return (
    <div className="bg-[#FBF7F0]">
      {/* 1. Realistic Moving Campus Hero */}
      <CampusHero />

      {/* 2. Feature Overview Grid */}
      <section className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#722F37]/10 text-[#722F37] text-xs font-bold uppercase tracking-wider mb-3">
            <Zap className="w-3.5 h-3.5" />
            <span>Unified University Engine</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-[#722F37] tracking-tight">
            One Intelligent Platform. Zero Academic Friction.
          </h2>
          <p className="mt-4 text-[#766C66] text-base sm:text-lg leading-relaxed">
            Eliminate fragmented notices, manual queues, and lost information. Smart AI Campus brings every department, facility, and student service into synchronized harmony.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featureCards.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm hover:shadow-xl hover:border-[#722F37]/40 hover:-translate-y-1 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#F3E8D2] text-[#722F37] flex items-center justify-center group-hover:bg-[#722F37] group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#766C66] bg-[#FBF7F0] px-2.5 py-1 rounded-full border border-[#F3E8D2]">
                      {feat.tag}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#292524] group-hover:text-[#722F37] transition-colors">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#766C66] leading-relaxed">
                    {feat.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F3E8D2]/60 flex items-center justify-between text-xs font-semibold text-[#722F37]">
                  <span>Explore Module</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Interactive CampusMate AI Live Demonstration */}
      <section className="py-16 bg-gradient-to-br from-[#4A1F27] to-[#722F37] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left explanation */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#F3E8D2]/20 text-[#F3E8D2] text-xs font-bold border border-[#F3E8D2]/30">
                <Sparkles className="w-3.5 h-3.5 text-[#F3E8D2]" />
                <span>Dual Mode: Voice & Text</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#FBF7F0] leading-tight">
                Meet CampusMate AI: Your Personal University Companion
              </h2>
              <p className="text-sm sm:text-base text-[#F7EEDF]/90 leading-relaxed">
                CampusMate is grounded in official university regulations, live timetables, and transit telemetry. Ask questions naturally in voice or text, get citations to authorized handbooks, and take direct actions like booking labs and lodging issue tickets.
              </p>

              <div className="space-y-3 text-sm text-[#F3E8D2]">
                <div className="flex items-center space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-[#2F7D5B] shrink-0" />
                  <span>Speech-to-text voice recognition with spoken browser audio</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-[#2F7D5B] shrink-0" />
                  <span>Grounded in official college academic bylaws & notices</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-[#2F7D5B] shrink-0" />
                  <span>One-click lab bookings, bus tracking & ticket creation</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    setIsAssistantOpen(true);
                    setIsVoiceMode(true);
                  }}
                  className="px-6 py-3 rounded-2xl bg-[#F3E8D2] text-[#4A1F27] font-display font-bold text-sm hover:bg-white transition-all flex items-center space-x-2 shadow-lg"
                >
                  <Mic className="w-4 h-4 text-[#722F37]" />
                  <span>Try Voice Assistant Live</span>
                </button>
              </div>
            </div>

            {/* Right Interactive Simulator Widget */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-6 sm:p-8 text-[#292524] shadow-2xl border border-[#F3E8D2]">
                <div className="flex items-center justify-between pb-4 border-b border-[#F3E8D2]">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-2xl bg-[#722F37] text-white flex items-center justify-center font-bold">
                      <Sparkles className="w-5 h-5 text-[#F3E8D2]" />
                    </div>
                    <div>
                      <div className="font-display font-bold text-sm text-[#722F37]">
                        CampusMate AI Live Simulator
                      </div>
                      <div className="text-[11px] text-[#766C66]">Interactive demonstration</div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#2F7D5B]/15 text-[#2F7D5B] text-xs font-bold">
                    Connected
                  </span>
                </div>

                {/* Sample prompt chips */}
                <div className="mt-4">
                  <span className="text-xs font-bold text-[#766C66] uppercase tracking-wider block mb-2">
                    Test a query:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'What is my next class?',
                      'Explain my attendance percentage',
                      'My college bus is delayed. Options?',
                      'How can I book a library study pod?'
                    ].map((q, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleDemoAsk(q)}
                        className={`text-xs px-3 py-1.5 rounded-xl border transition-all text-left ${
                          demoPrompt === q
                            ? 'bg-[#722F37] text-white border-[#722F37]'
                            : 'bg-[#FBF7F0] text-[#292524] border-[#F3E8D2] hover:bg-[#F3E8D2]'
                        }`}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Chat message bubbles */}
                <div className="mt-6 space-y-3.5 bg-[#FBF7F0] p-4 rounded-2xl border border-[#F3E8D2]">
                  {/* User query bubble */}
                  <div className="flex justify-end">
                    <div className="bg-[#722F37] text-white px-4 py-2.5 rounded-2xl rounded-br-xs text-xs sm:text-sm max-w-[85%] font-medium">
                      {demoPrompt}
                    </div>
                  </div>

                  {/* AI Response bubble */}
                  <div className="flex justify-start">
                    <div className="bg-white border border-[#F3E8D2] text-[#292524] px-4 py-3 rounded-2xl rounded-bl-xs text-xs sm:text-sm max-w-[90%] shadow-xs leading-relaxed">
                      <div className="flex items-center space-x-1.5 mb-1.5 text-[11px] font-bold text-[#722F37]">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>CampusMate AI Grounded Answer</span>
                      </div>
                      <p>{demoReply}</p>
                      <div className="mt-2.5 pt-2 border-t border-[#F3E8D2] flex items-center justify-between text-[11px] text-[#766C66]">
                        <span className="flex items-center space-x-1">
                          <CheckCircle2 className="w-3 h-3 text-[#2F7D5B]" />
                          <span>Source: Academic Portal DB</span>
                        </span>
                        <button
                          onClick={() => {
                            setIsAssistantOpen(true);
                            sendAIMessage(demoPrompt);
                          }}
                          className="font-bold text-[#722F37] hover:underline flex items-center space-x-0.5"
                        >
                          <span>Open in Full Assistant</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Student Issue-Resolution Workflow Showcase */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#722F37]/10 text-[#722F37] text-xs font-bold uppercase tracking-wider mb-3">
            <Wrench className="w-3.5 h-3.5" />
            <span>Smart Helpdesk Workflow</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#722F37]">
            How Campus Issues Get Solved in Minutes
          </h2>
          <p className="mt-3 text-[#766C66] text-sm sm:text-base">
            From malfunctioning lab equipment to hostel maintenance and transit delays, transparent tracking keeps students in control.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          {[
            {
              step: '01',
              title: 'Student Logs Issue',
              desc: 'Select category, classroom/lab location, description, and optional photo.',
              icon: AlertCircle
            },
            {
              step: '02',
              title: 'AI Classification',
              desc: 'CampusMate analyzes severity, assigns priority score, and checks for duplicates.',
              icon: Sparkles
            },
            {
              step: '03',
              title: 'Department Assigned',
              desc: 'Work order routed directly to Network Operations, Facilities, or AV team.',
              icon: Users
            },
            {
              step: '04',
              title: 'Technician Dispatched',
              desc: 'Live status changes to "In Progress" with technician estimated completion time.',
              icon: Wrench
            },
            {
              step: '05',
              title: 'Verified & Resolved',
              desc: 'Resolution note posted. Student gives feedback and ticket safely closes.',
              icon: CheckCircle2
            }
          ].map((item, i) => {
            const StepIcon = item.icon;
            return (
              <div
                key={i}
                className="bg-white rounded-3xl p-5 border border-[#F3E8D2] shadow-sm relative hover:border-[#722F37] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-display font-extrabold text-2xl text-[#722F37]/30">
                      {item.step}
                    </span>
                    <div className="w-8 h-8 rounded-xl bg-[#F3E8D2] text-[#722F37] flex items-center justify-center">
                      <StepIcon className="w-4 h-4" />
                    </div>
                  </div>
                  <h4 className="font-display font-bold text-base text-[#292524]">{item.title}</h4>
                  <p className="mt-1.5 text-xs text-[#766C66] leading-relaxed">{item.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#F3E8D2]/60 text-[10px] font-bold text-[#2F7D5B] uppercase">
                  Step {i + 1} of 5
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Campus Digital Twin & Sustainability Section */}
      <section className="py-20 bg-[#F3E8D2]/40 border-y border-[#F3E8D2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#2F7D5B]/15 text-[#2F7D5B] text-xs font-bold uppercase tracking-wider mb-2">
                <Cpu className="w-3.5 h-3.5" />
                <span>IoT Telemetry & Sustainability</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#722F37]">
                Campus Digital Twin Overview
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#766C66]">
                Clearly labeled sensor readings: 72% Live LoRaWAN Sensors, 28% Simulated Anomaly Feeds.
              </p>
            </div>

            <Link
              to="/digital-twin"
              className="px-5 py-2.5 rounded-xl bg-[#722F37] hover:bg-[#4A1F27] text-white text-xs font-bold transition-all flex items-center space-x-2"
            >
              <span>Explore Digital Twin Console</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white rounded-3xl p-5 border border-[#F3E8D2] shadow-sm">
              <div className="flex items-center justify-between text-xs text-[#766C66]">
                <span>Power Consumption</span>
                <span className="px-2 py-0.5 rounded bg-[#2F7D5B]/15 text-[#2F7D5B] text-[10px] font-bold">
                  -4.8% vs Baseline
                </span>
              </div>
              <div className="mt-3 text-2xl font-extrabold text-[#722F37]">428.6 kW</div>
              <div className="mt-2 w-full bg-[#F3E8D2] h-2 rounded-full overflow-hidden">
                <div className="bg-[#722F37] h-full rounded-full" style={{ width: '65%' }} />
              </div>
              <p className="text-[11px] text-[#766C66] mt-2">Peak target capped at 500 kW</p>
            </div>

            <div className="bg-white rounded-3xl p-5 border border-[#F3E8D2] shadow-sm">
              <div className="flex items-center justify-between text-xs text-[#766C66]">
                <span>Daily Water Usage</span>
                <span className="px-2 py-0.5 rounded bg-[#2F7D5B]/15 text-[#2F7D5B] text-[10px] font-bold">
                  Normal Flow
                </span>
              </div>
              <div className="mt-3 text-2xl font-extrabold text-[#722F37]">18,450 L</div>
              <div className="mt-2 w-full bg-[#F3E8D2] h-2 rounded-full overflow-hidden">
                <div className="bg-[#2F7D5B] h-full rounded-full" style={{ width: '48%' }} />
              </div>
              <p className="text-[11px] text-[#766C66] mt-2">Smart rainwater recycling active</p>
            </div>

            <div className="bg-white rounded-3xl p-5 border border-[#F3E8D2] shadow-sm">
              <div className="flex items-center justify-between text-xs text-[#766C66]">
                <span>Indoor Air Quality (AQI)</span>
                <span className="px-2 py-0.5 rounded bg-[#2F7D5B]/15 text-[#2F7D5B] text-[10px] font-bold">
                  Clean & Safe
                </span>
              </div>
              <div className="mt-3 text-2xl font-extrabold text-[#2F7D5B]">38 AQI</div>
              <div className="mt-2 w-full bg-[#F3E8D2] h-2 rounded-full overflow-hidden">
                <div className="bg-[#2F7D5B] h-full rounded-full" style={{ width: '25%' }} />
              </div>
              <p className="text-[11px] text-[#766C66] mt-2">Monitored across 4 Academic blocks</p>
            </div>

            <div className="bg-white rounded-3xl p-5 border border-[#F3E8D2] shadow-sm">
              <div className="flex items-center justify-between text-xs text-[#766C66]">
                <span>Solar Generation</span>
                <span className="px-2 py-0.5 rounded bg-[#C18A32]/15 text-[#C18A32] text-[10px] font-bold">
                  Daylight High
                </span>
              </div>
              <div className="mt-3 text-2xl font-extrabold text-[#C18A32]">142.3 kW</div>
              <div className="mt-2 w-full bg-[#F3E8D2] h-2 rounded-full overflow-hidden">
                <div className="bg-[#C18A32] h-full rounded-full" style={{ width: '74%' }} />
              </div>
              <p className="text-[11px] text-[#766C66] mt-2">33.2% of total daytime grid offset</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Student & Faculty Testimonials (Clearly Marked Demonstration Content) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#F3E8D2] text-[#722F37] text-[11px] font-bold uppercase tracking-wider mb-2">
            <span>Demonstration Feedback</span>
          </div>
          <h2 className="text-3xl font-display font-extrabold text-[#722F37]">
            Trusted Across University Communities
          </h2>
          <p className="text-xs text-[#766C66] mt-1 italic">
            *Sample student & faculty quotes for system evaluation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              quote:
                'CampusMate AI solved my attendance anxiety. It told me exactly which 4 lectures I had to attend to stay safely above 80%, grounded right in our university regulations.',
              author: 'Pooja Hegde',
              role: 'Final Year B.Tech CS Student',
              avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80'
            },
            {
              quote:
                'Booking collaborative GPU labs used to take three paperwork approvals. With Smart AI Campus, our research scholars reserve slots and equipment with zero friction.',
              author: 'Dr. Meera Sen',
              role: 'Associate Professor, AI & Robotics',
              avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80'
            },
            {
              quote:
                'Tracking college bus delays with real-time GPS coordinates saves students from waiting in unpredictable traffic. The automated delay notifications are a game changer.',
              author: 'Karthik Rao',
              role: 'Student Council Transport Secretary',
              avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80'
            }
          ].map((t, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm flex flex-col justify-between"
            >
              <p className="text-xs sm:text-sm text-[#292524] italic leading-relaxed">
                "{t.quote}"
              </p>
              <div className="mt-6 flex items-center space-x-3 pt-4 border-t border-[#F3E8D2]">
                <img
                  src={t.avatar}
                  alt={t.author}
                  className="w-10 h-10 rounded-full object-cover border border-[#722F37]/30"
                />
                <div>
                  <div className="text-xs font-bold text-[#292524]">{t.author}</div>
                  <div className="text-[10px] text-[#766C66]">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Frequently Asked Questions Accordion */}
      <section className="py-20 bg-[#FBF7F0] border-t border-[#F3E8D2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-extrabold text-[#722F37]">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-[#766C66]">
              Everything you need to know about Smart AI Campus security, privacy, and voice features.
            </p>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#F3E8D2] overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between text-sm sm:text-base font-bold text-[#292524] hover:text-[#722F37]"
                >
                  <span>{item.q}</span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-5 h-5 text-[#722F37] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#766C66] shrink-0" />
                  )}
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-4 text-xs sm:text-sm text-[#766C66] leading-relaxed border-t border-[#F3E8D2]/50 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
