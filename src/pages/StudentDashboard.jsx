import React, { useState } from 'react';
import { useCampus } from '../context/CampusContext';
import {
  Clock,
  Award,
  BookOpen,
  Bus,
  Building2,
  AlertCircle,
  Sparkles,
  Calendar,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
  MapPin,
  Compass,
  FileText,
  User,
  Shield,
  Search,
  Filter,
  Check,
  Zap,
  HelpCircle,
  ExternalLink,
  Plus,
  Send,
  MessageSquare
} from 'lucide-react';

export const StudentDashboard = () => {
  const {
    currentUser,
    timetable,
    attendance,
    busRoutes,
    libraryBooks,
    reserveBook,
    facilities,
    bookFacility,
    scholarships,
    tickets,
    createTicket,
    setIsAssistantOpen,
    sendAIMessage
  } = useCampus();

  const [activeTab, setActiveTab] = useState('overview');

  // Issue Reporting Form State
  const [ticketForm, setTicketForm] = useState({
    title: '',
    category: 'Internet & Technical',
    location: '',
    priority: 'Medium',
    description: ''
  });
  const [ticketSubmittedSuccess, setTicketSubmittedSuccess] = useState(false);

  // AI Study Mentor State
  const [studyTopic, setStudyTopic] = useState('Neural Networks Backpropagation');
  const [studyDifficulty, setStudyDifficulty] = useState('Intermediate');
  const [mentorResponse, setMentorResponse] = useState({
    explanation:
      'Backpropagation is the mathematical cornerstone of training deep neural networks. It computes the gradient of the loss function with respect to each weight using the chain rule of calculus, propagating backward layer by layer to adjust weights via gradient descent.',
    quiz: [
      {
        question: 'Which mathematical rule is fundamentally applied in backpropagation?',
        options: ['Chain Rule', 'Bayes Theorem', 'L\'Hopital Rule', 'Euler Formula'],
        correct: 0
      },
      {
        question: 'What is the primary role of the learning rate parameter?',
        options: [
          'Determines step size during weight updates',
          'Sets number of hidden layers',
          'Normalizes dataset',
          'Activates neurons'
        ],
        correct: 0
      }
    ],
    codeSnippet: `# PyTorch Weight Update
loss.backward()
optimizer.step()
optimizer.zero_grad()`
  });
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizScore, setQuizScore] = useState(null);

  // Library Search Filter
  const [libSearch, setLibSearch] = useState('');
  const [selectedBookForSummary, setSelectedBookForSummary] = useState(null);

  const handleTicketSubmit = (e) => {
    e.preventDefault();
    if (!ticketForm.title.trim() || !ticketForm.location.trim()) return;

    createTicket({
      title: ticketForm.title,
      category: ticketForm.category,
      location: ticketForm.location,
      priority: ticketForm.priority,
      description: ticketForm.description,
      aiClassified: `${ticketForm.category} Routine Triaged`
    });

    setTicketSubmittedSuccess(true);
    setTicketForm({
      title: '',
      category: 'Internet & Technical',
      location: '',
      priority: 'Medium',
      description: ''
    });
    setTimeout(() => setTicketSubmittedSuccess(false), 4000);
  };

  const handleGenerateStudyTopic = () => {
    setMentorResponse({
      explanation: `**${studyTopic} (${studyDifficulty} Level)**: Key theoretical foundation with practical engineering considerations. Focus on complexity bounds, algorithmic invariants, and system memory trade-offs.`,
      quiz: [
        {
          question: `What is the primary optimization goal when implementing ${studyTopic}?`,
          options: ['Minimize time complexity', 'Eliminate memory use', 'Increase latency', 'Bypass verification'],
          correct: 0
        }
      ],
      codeSnippet: `// Example implementation for ${studyTopic}\nfunction computeOptimal() {\n  return { status: 'converged', iterations: 42 };\n}`
    });
    setQuizAnswers({});
    setQuizScore(null);
  };

  const handleQuizAnswer = (qIdx, optIdx) => {
    setQuizAnswers({ ...quizAnswers, [qIdx]: optIdx });
  };

  const calculateScore = () => {
    let score = 0;
    mentorResponse.quiz.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correct) score++;
    });
    setQuizScore({ score, total: mentorResponse.quiz.length });
  };

  const navItems = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'timetable', label: 'My Timetable', icon: Clock },
    { id: 'attendance', label: 'Attendance & Target', icon: Award },
    { id: 'facilities', label: 'Book Facilities', icon: Building2 },
    { id: 'transport', label: 'Transit GPS', icon: Bus },
    { id: 'library', label: 'Smart Library', icon: BookOpen },
    { id: 'tickets', label: 'Report Issue / Helpdesk', icon: AlertCircle },
    { id: 'mentor', label: 'AI Study Mentor', icon: Sparkles },
    { id: 'scholarships', label: 'Scholarships', icon: FileText }
  ];

  return (
    <div className="min-h-screen bg-[#FBF7F0] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Student Welcome Header Card */}
        <div className="bg-gradient-to-r from-[#4A1F27] via-[#722F37] to-[#4A1F27] rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-[#F3E8D2]/20 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-[#F3E8D2] shadow-md"
            />
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-white">
                  Welcome back, {currentUser.name}!
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#F3E8D2] text-[#4A1F27]">
                  Student
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#F3E8D2]/90 mt-1">
                {currentUser.program} • {currentUser.semester} • Roll: {currentUser.rollNo}
              </p>
              <p className="text-[11px] text-[#F7EEDF]/75 mt-0.5">
                Hostel: {currentUser.hostel} • Bus: {currentUser.busRoute}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsAssistantOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-[#F3E8D2] text-[#722F37] hover:bg-white text-xs font-bold transition-all shadow-md flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4 text-[#722F37]" />
              <span>Ask CampusMate AI</span>
            </button>
          </div>
        </div>

        {/* Dashboard Layout: Sidebar Navigation + Main Active View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Navigation Sidebar */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl p-3 border border-[#F3E8D2] shadow-sm sticky top-28 space-y-1">
              <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-[#766C66]">
                Student Navigation
              </div>
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs font-bold transition-all text-left ${
                      isActive
                        ? 'bg-[#722F37] text-white shadow-md shadow-[#722F37]/20'
                        : 'text-[#292524] hover:bg-[#F3E8D2]/60'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-[#F3E8D2]' : 'text-[#722F37]'}`} />
                      <span>{item.label}</span>
                    </div>
                    {isActive && <ChevronRight className="w-4 h-4 text-[#F3E8D2]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Main Content Pane */}
          <div className="lg:col-span-9 space-y-6">
            {/* TAB 1: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* 3 Metric Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="bg-white rounded-3xl p-5 border border-[#F3E8D2] shadow-sm">
                    <div className="flex items-center justify-between text-xs text-[#766C66]">
                      <span>Aggregate Attendance</span>
                      <Award className="w-4 h-4 text-[#722F37]" />
                    </div>
                    <div className="mt-3 text-3xl font-extrabold text-[#722F37]">84.8%</div>
                    <div className="mt-2 text-xs text-[#2F7D5B] font-bold flex items-center space-x-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Comfortably Above 75% Rule</span>
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl p-5 border border-[#F3E8D2] shadow-sm">
                    <div className="flex items-center justify-between text-xs text-[#766C66]">
                      <span>Next Lecture</span>
                      <Clock className="w-4 h-4 text-[#722F37]" />
                    </div>
                    <div className="mt-3 text-lg font-bold text-[#292524] truncate">
                      Neural Networks
                    </div>
                    <div className="text-xs text-[#766C66] mt-0.5">
                      09:00 AM • Hall 302, Tech Block A
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl p-5 border border-[#F3E8D2] shadow-sm">
                    <div className="flex items-center justify-between text-xs text-[#766C66]">
                      <span>Support Tickets</span>
                      <AlertCircle className="w-4 h-4 text-[#722F37]" />
                    </div>
                    <div className="mt-3 text-3xl font-extrabold text-[#292524]">
                      {tickets.filter(t => t.status !== 'Resolved').length} Active
                    </div>
                    <div className="text-xs text-[#766C66] mt-0.5">
                      1 under technician triage
                    </div>
                  </div>
                </div>

                {/* Next Lecture Detail Card */}
                <div className="bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm">
                  <div className="flex items-center justify-between pb-4 border-b border-[#F3E8D2]">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-5 h-5 text-[#722F37]" />
                      <h3 className="font-display font-bold text-base text-[#292524]">
                        Upcoming Class Scheduled
                      </h3>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#722F37]/10 text-[#722F37] text-xs font-bold">
                      Starts in 35 mins
                    </span>
                  </div>

                  <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="font-display font-extrabold text-xl text-[#722F37]">
                        Neural Networks & Deep Learning (CS601)
                      </h4>
                      <p className="text-xs text-[#766C66] mt-1">
                        Instructor: Dr. Meera Sen • Room: Hall 302, Turing Technology Block A
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        sendAIMessage(
                          'Provide directions to Hall 302, Tech Block A and summarize today\'s topic on Neural Networks.'
                        )
                      }
                      className="px-4 py-2 rounded-xl bg-[#722F37] text-white text-xs font-bold hover:bg-[#4A1F27] transition-all flex items-center space-x-2 self-start sm:self-auto"
                    >
                      <Compass className="w-4 h-4" />
                      <span>Directions & AI Notes</span>
                    </button>
                  </div>
                </div>

                {/* AI Study Suggestion Banner */}
                <div className="bg-gradient-to-r from-[#F3E8D2] to-[#E2D2B5] rounded-3xl p-5 border border-[#722F37]/20 flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-2xl bg-[#722F37] text-white flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5 text-[#F3E8D2]" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-[#722F37]">
                      CampusMate AI Study Recommendation
                    </h4>
                    <p className="text-xs text-[#292524] mt-1 leading-relaxed">
                      Your attendance in NLP (CS602) is at 75%. Mid-Semester examinations begin on November 18. We recommend scheduling a 45-minute revision slot today for Word Embeddings & Transformers.
                    </p>
                    <button
                      onClick={() => setActiveTab('mentor')}
                      className="mt-2.5 text-xs font-bold text-[#722F37] hover:underline flex items-center space-x-1"
                    >
                      <span>Open AI Study Mentor</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: TIMETABLE */}
            {activeTab === 'timetable' && (
              <div className="bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#F3E8D2]">
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#722F37]">
                      Weekly Class Timetable
                    </h3>
                    <p className="text-xs text-[#766C66]">Semester 6 • Computer Science & AI</p>
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#2F7D5B]/15 text-[#2F7D5B]">
                    No Schedule Conflicts
                  </span>
                </div>

                <div className="space-y-3">
                  {timetable.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-2xl border border-[#F3E8D2] bg-[#FBF7F0]/60 hover:bg-white hover:border-[#722F37] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-start space-x-3.5">
                        <div className="w-10 h-10 rounded-xl bg-[#722F37] text-white flex items-center justify-center text-xs font-bold shrink-0">
                          {item.day.slice(0, 3)}
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-sm text-[#292524]">{item.subject}</span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#F3E8D2] text-[#722F37]">
                              {item.code}
                            </span>
                          </div>
                          <p className="text-xs text-[#766C66] mt-0.5">
                            {item.faculty} • {item.room}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3 self-end sm:self-auto">
                        <span className="text-xs font-semibold text-[#722F37] bg-white px-2.5 py-1 rounded-lg border border-[#F3E8D2]">
                          {item.time}
                        </span>
                        <span className="text-[11px] font-bold text-[#2F7D5B]">{item.attendance}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: ATTENDANCE & TARGET CALCULATOR */}
            {activeTab === 'attendance' && (
              <div className="bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm space-y-6">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#722F37]">
                    Subject-wise Attendance & Target Calculator
                  </h3>
                  <p className="text-xs text-[#766C66]">
                    Authorized university record calculations. Mandatory requirement: 75% minimum.
                  </p>
                </div>

                <div className="space-y-4">
                  {attendance.map((att) => (
                    <div
                      key={att.id}
                      className="p-4 rounded-2xl border border-[#F3E8D2] bg-[#FBF7F0]/50 space-y-3"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center space-x-2">
                            <h4 className="font-bold text-sm text-[#292524]">{att.subject}</h4>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#F3E8D2] text-[#722F37]">
                              {att.code}
                            </span>
                          </div>
                          <p className="text-xs text-[#766C66] mt-0.5">Faculty: {att.faculty}</p>
                        </div>
                        <div className="text-right">
                          <span
                            className={`text-lg font-extrabold ${
                              att.percentage >= 85
                                ? 'text-[#2F7D5B]'
                                : att.percentage >= 75
                                ? 'text-[#C18A32]'
                                : 'text-[#B83232]'
                            }`}
                          >
                            {att.percentage}%
                          </span>
                          <div className="text-[10px] text-[#766C66]">
                            {att.attended}/{att.total} Classes Attended
                          </div>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="w-full bg-[#F3E8D2] h-2.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            att.percentage >= 85
                              ? 'bg-[#2F7D5B]'
                              : att.percentage >= 75
                              ? 'bg-[#C18A32]'
                              : 'bg-[#B83232]'
                          }`}
                          style={{ width: `${att.percentage}%` }}
                        />
                      </div>

                      {/* Target Calculator Hint */}
                      <div className="text-xs flex items-center justify-between text-[#766C66] pt-1">
                        <span>Status: <strong className="text-[#292524]">{att.status}</strong></span>
                        {att.targetClassesNeeded > 0 ? (
                          <span className="text-[#C18A32] font-semibold">
                            ⚠️ Attend next {att.targetClassesNeeded} classes consecutively to reach safe 80%
                          </span>
                        ) : (
                          <span className="text-[#2F7D5B] font-semibold">
                            ✓ Attendance target fulfilled
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: FACILITY BOOKING */}
            {activeTab === 'facilities' && (
              <div className="bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm space-y-6">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#722F37]">
                    Campus Laboratories & Collaborative Pods
                  </h3>
                  <p className="text-xs text-[#766C66]">
                    Real-time reservation system with IoT occupancy sensors.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {facilities.map((fac) => (
                    <div
                      key={fac.id}
                      className="p-5 rounded-2xl border border-[#F3E8D2] bg-[#FBF7F0]/40 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#F3E8D2] text-[#722F37]">
                            {fac.occupancyType}
                          </span>
                          <span
                            className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                              fac.status === 'Available'
                                ? 'bg-[#2F7D5B]/15 text-[#2F7D5B]'
                                : 'bg-[#C18A32]/15 text-[#C18A32]'
                            }`}
                          >
                            {fac.status}
                          </span>
                        </div>
                        <h4 className="font-bold text-sm text-[#292524]">{fac.name}</h4>
                        <p className="text-xs text-[#766C66] mt-1">{fac.building} • Cap: {fac.capacity} students</p>
                        <p className="text-[11px] text-[#766C66] mt-2 line-clamp-2">
                          <strong>Equipment:</strong> {fac.equipment}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#F3E8D2]">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#766C66] block mb-2">
                          Available Slots Today:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {fac.availableSlots && fac.availableSlots.length > 0 ? (
                            fac.availableSlots.map((slot, sIdx) => (
                              <button
                                key={sIdx}
                                onClick={() => bookFacility(fac.id, slot)}
                                className="px-2.5 py-1 rounded-lg bg-white hover:bg-[#722F37] text-[#722F37] hover:text-white text-xs font-semibold border border-[#F3E8D2] transition-colors"
                              >
                                {slot}
                              </button>
                            ))
                          ) : (
                            <span className="text-xs text-[#766C66] italic">No slots open today</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: TRANSIT GPS */}
            {activeTab === 'transport' && (
              <div className="bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm space-y-6">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#722F37]">
                    Live Campus Bus Transit & GPS Feeds
                  </h3>
                  <p className="text-xs text-[#766C66]">
                    Real-time telematics from campus fleet vehicles.
                  </p>
                </div>

                <div className="space-y-4">
                  {busRoutes.map((bus) => (
                    <div
                      key={bus.id}
                      className="p-5 rounded-2xl border border-[#F3E8D2] bg-[#FBF7F0]/40 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <Bus className="w-5 h-5 text-[#722F37]" />
                          <h4 className="font-bold text-sm text-[#292524]">{bus.routeNumber}</h4>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#2F7D5B]/15 text-[#2F7D5B]">
                            {bus.gpsStatus}
                          </span>
                        </div>
                        <p className="text-xs text-[#766C66]">
                          Driver: {bus.driverName} • Vehicle: {bus.vehicleNumber} • Capacity: {bus.capacity} seats
                        </p>
                        <p className="text-xs text-[#292524] font-medium">
                          Current Location: <strong>{bus.currentLocation}</strong>
                        </p>
                      </div>

                      <div className="text-right self-end md:self-auto">
                        <div className="text-sm font-bold text-[#722F37]">{bus.estimatedArrival}</div>
                        <div
                          className={`text-xs font-semibold ${
                            bus.delayMinutes > 0 ? 'text-[#B83232]' : 'text-[#2F7D5B]'
                          }`}
                        >
                          {bus.status}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 6: SMART LIBRARY */}
            {activeTab === 'library' && (
              <div className="bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#722F37]">
                      Smart Library Catalog
                    </h3>
                    <p className="text-xs text-[#766C66]">Search 300,000+ volumes, reserve titles, or read AI summaries.</p>
                  </div>

                  <div className="relative">
                    <Search className="w-4 h-4 text-[#766C66] absolute left-3 top-2.5" />
                    <input
                      type="text"
                      placeholder="Search title, author, topic..."
                      value={libSearch}
                      onChange={(e) => setLibSearch(e.target.value)}
                      className="pl-9 pr-3 py-1.5 rounded-xl border border-[#F3E8D2] text-xs bg-[#FBF7F0] focus:outline-none focus:ring-2 focus:ring-[#722F37]/30"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  {libraryBooks
                    .filter(b => b.title.toLowerCase().includes(libSearch.toLowerCase()) || b.author.toLowerCase().includes(libSearch.toLowerCase()))
                    .map((book) => (
                      <div
                        key={book.id}
                        className="p-4 rounded-2xl border border-[#F3E8D2] bg-[#FBF7F0]/40 flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <h4 className="font-bold text-sm text-[#292524]">{book.title}</h4>
                          <p className="text-xs text-[#766C66]">Author: {book.author} • ISBN: {book.isbn}</p>
                          <p className="text-[11px] text-[#766C66]">Location: {book.location}</p>
                          <p className="text-xs text-[#292524] pt-1 italic">{book.summary}</p>
                        </div>

                        <div className="flex flex-row md:flex-col items-end justify-between shrink-0 gap-2">
                          <span
                            className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                              book.copiesAvailable > 0
                                ? 'bg-[#2F7D5B]/15 text-[#2F7D5B]'
                                : 'bg-[#B83232]/15 text-[#B83232]'
                            }`}
                          >
                            {book.copiesAvailable} / {book.totalCopies} Available
                          </span>

                          <button
                            onClick={() => reserveBook(book.id)}
                            disabled={book.copiesAvailable === 0}
                            className="px-3.5 py-1.5 rounded-xl bg-[#722F37] hover:bg-[#4A1F27] text-white text-xs font-bold disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                          >
                            Reserve Copy
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* TAB 7: REPORT ISSUE / HELPDESK */}
            {activeTab === 'tickets' && (
              <div className="space-y-6">
                {/* Form to submit issue */}
                <div className="bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm">
                  <div className="flex items-center space-x-2 mb-4 pb-3 border-b border-[#F3E8D2]">
                    <AlertCircle className="w-5 h-5 text-[#722F37]" />
                    <h3 className="font-display font-bold text-lg text-[#722F37]">
                      Report a Campus Issue
                    </h3>
                  </div>

                  {ticketSubmittedSuccess && (
                    <div className="mb-4 p-3 rounded-2xl bg-[#2F7D5B]/10 border border-[#2F7D5B]/30 text-[#2F7D5B] text-xs font-bold flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Issue ticket submitted! Campus operations team has been notified.</span>
                    </div>
                  )}

                  <form onSubmit={handleTicketSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#292524] mb-1">
                          Issue Title
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Broken bench, Wi-Fi outage, lab equipment fault"
                          value={ticketForm.title}
                          onChange={(e) => setTicketForm({ ...ticketForm, title: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-[#F3E8D2] text-xs bg-[#FBF7F0] focus:ring-2 focus:ring-[#722F37]/30"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#292524] mb-1">
                          Category
                        </label>
                        <select
                          value={ticketForm.category}
                          onChange={(e) => setTicketForm({ ...ticketForm, category: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-[#F3E8D2] text-xs bg-[#FBF7F0] focus:ring-2 focus:ring-[#722F37]/30"
                        >
                          <option>Internet & Technical</option>
                          <option>Classroom Equipment</option>
                          <option>Hostel & Facilities</option>
                          <option>Transport & Bus</option>
                          <option>Library Issues</option>
                          <option>Administrative Documentation</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#292524] mb-1">
                          Exact Location
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Turing Block 3rd floor hallway"
                          value={ticketForm.location}
                          onChange={(e) => setTicketForm({ ...ticketForm, location: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-[#F3E8D2] text-xs bg-[#FBF7F0] focus:ring-2 focus:ring-[#722F37]/30"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#292524] mb-1">
                          Priority Level
                        </label>
                        <select
                          value={ticketForm.priority}
                          onChange={(e) => setTicketForm({ ...ticketForm, priority: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-[#F3E8D2] text-xs bg-[#FBF7F0] focus:ring-2 focus:ring-[#722F37]/30"
                        >
                          <option>Low</option>
                          <option>Medium</option>
                          <option>High</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#292524] mb-1">
                        Detailed Description
                      </label>
                      <textarea
                        rows="2"
                        placeholder="Provide details to assist the campus maintenance team..."
                        value={ticketForm.description}
                        onChange={(e) => setTicketForm({ ...ticketForm, description: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-[#F3E8D2] text-xs bg-[#FBF7F0] focus:ring-2 focus:ring-[#722F37]/30"
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="px-5 py-2.5 rounded-xl bg-[#722F37] hover:bg-[#4A1F27] text-white text-xs font-bold transition-all shadow-md"
                      >
                        Submit Ticket for AI Triage
                      </button>
                    </div>
                  </form>
                </div>

                {/* List of existing tickets */}
                <div className="bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm space-y-4">
                  <h4 className="font-display font-bold text-base text-[#292524]">
                    Your Submitted Tickets
                  </h4>
                  <div className="space-y-3">
                    {tickets.map((tck) => (
                      <div
                        key={tck.id}
                        className="p-4 rounded-2xl border border-[#F3E8D2] bg-[#FBF7F0]/40 flex flex-col md:flex-row md:items-center justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-sm text-[#292524]">{tck.title}</span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#F3E8D2] text-[#722F37]">
                              {tck.id}
                            </span>
                          </div>
                          <p className="text-xs text-[#766C66] mt-0.5">
                            {tck.category} • {tck.location} • Submitted: {tck.submittedAt}
                          </p>
                          <p className="text-[11px] text-[#2F7D5B] mt-1 font-medium">
                            Note: {tck.resolutionNote}
                          </p>
                        </div>

                        <div className="self-end md:self-auto flex items-center space-x-2">
                          <span
                            className={`text-xs font-bold px-3 py-1 rounded-full ${
                              tck.status === 'Resolved'
                                ? 'bg-[#2F7D5B]/15 text-[#2F7D5B]'
                                : tck.status === 'In Progress'
                                ? 'bg-[#C18A32]/15 text-[#C18A32]'
                                : 'bg-[#722F37]/15 text-[#722F37]'
                            }`}
                          >
                            {tck.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 8: AI STUDY MENTOR */}
            {activeTab === 'mentor' && (
              <div className="bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm space-y-6">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#722F37]">
                    CampusMate AI Study & Career Mentor
                  </h3>
                  <p className="text-xs text-[#766C66]">
                    Generate interactive topic notes, multi-choice quizzes, and coding debug guidance.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <input
                    type="text"
                    value={studyTopic}
                    onChange={(e) => setStudyTopic(e.target.value)}
                    placeholder="Enter academic topic (e.g. Convolutional Networks, Bellman Equations)..."
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#F3E8D2] text-xs bg-[#FBF7F0] focus:ring-2 focus:ring-[#722F37]/30"
                  />
                  <select
                    value={studyDifficulty}
                    onChange={(e) => setStudyDifficulty(e.target.value)}
                    className="px-3.5 py-2.5 rounded-xl border border-[#F3E8D2] text-xs bg-[#FBF7F0]"
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                  <button
                    onClick={handleGenerateStudyTopic}
                    className="px-5 py-2.5 rounded-xl bg-[#722F37] text-white text-xs font-bold hover:bg-[#4A1F27] transition-all flex items-center space-x-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Generate Notes & Quiz</span>
                  </button>
                </div>

                {/* Explanation Card */}
                <div className="p-5 rounded-2xl bg-[#FBF7F0] border border-[#F3E8D2] space-y-3">
                  <h4 className="font-bold text-sm text-[#722F37] flex items-center space-x-2">
                    <BookOpen className="w-4 h-4" />
                    <span>Concept Breakdown</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-[#292524] leading-relaxed">
                    {mentorResponse.explanation}
                  </p>

                  {/* Code snippet */}
                  <div className="mt-3 bg-[#260D12] rounded-xl p-3 text-xs font-mono text-[#F3E8D2] overflow-x-auto">
                    <pre>{mentorResponse.codeSnippet}</pre>
                  </div>
                </div>

                {/* Interactive Practice Quiz */}
                <div className="space-y-4 pt-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm text-[#292524]">
                      Practice Knowledge Check
                    </h4>
                    {quizScore && (
                      <span className="text-xs font-bold text-[#2F7D5B] bg-[#2F7D5B]/15 px-3 py-1 rounded-full">
                        Score: {quizScore.score}/{quizScore.total} Correct
                      </span>
                    )}
                  </div>

                  {mentorResponse.quiz.map((q, qIdx) => (
                    <div key={qIdx} className="p-4 rounded-2xl border border-[#F3E8D2] bg-white space-y-2.5">
                      <p className="text-xs font-bold text-[#292524]">
                        {qIdx + 1}. {q.question}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt, optIdx) => (
                          <button
                            key={optIdx}
                            onClick={() => handleQuizAnswer(qIdx, optIdx)}
                            className={`p-2.5 rounded-xl text-left text-xs font-medium border transition-all ${
                              quizAnswers[qIdx] === optIdx
                                ? 'bg-[#722F37] text-white border-[#722F37]'
                                : 'bg-[#FBF7F0] text-[#292524] border-[#F3E8D2] hover:bg-[#F3E8D2]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}

                  <div className="flex justify-end">
                    <button
                      onClick={calculateScore}
                      className="px-5 py-2 rounded-xl bg-[#2F7D5B] text-white text-xs font-bold hover:bg-[#2F7D5B]/90 transition-all"
                    >
                      Verify Answers
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 9: SCHOLARSHIPS */}
            {activeTab === 'scholarships' && (
              <div className="bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm space-y-6">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#722F37]">
                    Scholarships & Student Opportunities
                  </h3>
                  <p className="text-xs text-[#766C66]">
                    Verified financial aid opportunities, deadlines, and eligibility checklists.
                  </p>
                </div>

                <div className="space-y-4">
                  {scholarships.map((sch) => (
                    <div
                      key={sch.id}
                      className="p-5 rounded-2xl border border-[#F3E8D2] bg-[#FBF7F0]/40 space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center space-x-2">
                            <h4 className="font-bold text-sm text-[#292524]">{sch.title}</h4>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#2F7D5B]/15 text-[#2F7D5B]">
                              Verified
                            </span>
                          </div>
                          <p className="text-xs text-[#766C66] mt-0.5">
                            Provider: {sch.provider} • Value: <strong className="text-[#722F37]">{sch.amount}</strong>
                          </p>
                        </div>
                        <span className="text-xs font-bold text-[#B83232] bg-[#B83232]/10 px-3 py-1 rounded-full self-start sm:self-auto">
                          Deadline: {sch.deadline}
                        </span>
                      </div>

                      <div className="text-xs text-[#292524]">
                        <strong>Eligibility:</strong> {sch.eligibility}
                      </div>

                      <div className="pt-2 border-t border-[#F3E8D2] flex flex-wrap items-center justify-between gap-3">
                        <div className="text-[11px] text-[#766C66]">
                          <strong>Required:</strong> {sch.requiredDocs.join(' • ')}
                        </div>
                        <button
                          onClick={() =>
                            sendAIMessage(`Explain scholarship eligibility and required documents for: ${sch.title}`)
                          }
                          className="px-3.5 py-1.5 rounded-xl bg-[#722F37] text-white text-xs font-bold hover:bg-[#4A1F27] transition-all"
                        >
                          Check My Eligibility
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
