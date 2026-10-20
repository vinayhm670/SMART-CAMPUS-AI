import React, { useState } from 'react';
import { useCampus } from '../context/CampusContext';
import {
  Users,
  Award,
  Calendar,
  Clock,
  Sparkles,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Send,
  Plus
} from 'lucide-react';

export const FacultyDashboard = () => {
  const { currentUser, timetable, attendance, sendAIMessage } = useCampus();
  const [lessonPrompt, setLessonPrompt] = useState('Reinforcement Learning Policy Gradients');
  const [lessonPlan, setLessonPlan] = useState({
    title: 'Reinforcement Learning: Policy Gradient Methods',
    duration: '90 Minutes',
    outcomes: [
      'Derive the Policy Gradient Theorem from first principles',
      'Understand REINFORCE algorithm with baseline variance reduction',
      'Analyze actor-critic architecture trade-offs'
    ],
    timeline: [
      { time: '00-15m', activity: 'Recap value functions & MDP definition' },
      { time: '15-45m', activity: 'Mathematical derivation of grad J(theta)' },
      { time: '45-70m', activity: 'Live Python demo: CartPole balancing' },
      { time: '70-90m', activity: 'Q&A and student coding exercise' }
    ]
  });

  const [attendanceSheet, setAttendanceSheet] = useState([
    { roll: '23CS101', name: 'Aarav Patel', present: true },
    { roll: '23CS102', name: 'Ananya Sharma', present: true },
    { roll: '23CS108', name: 'Aditya Sharma', present: true },
    { roll: '23CS114', name: 'Bhavna Kulkarni', present: false },
    { roll: '23CS120', name: 'Deepak Nayak', present: true }
  ]);

  const toggleStudent = (roll) => {
    setAttendanceSheet(prev =>
      prev.map(s => (s.roll === roll ? { ...s, present: !s.present } : s))
    );
  };

  const generateLessonPlan = () => {
    setLessonPlan({
      title: `${lessonPrompt} — Structured Lesson Architecture`,
      duration: '90 Minutes',
      outcomes: [
        `Understand theoretical fundamentals of ${lessonPrompt}`,
        'Examine architectural bottlenecks and performance bounds',
        'Demonstrate practical implementation with error analysis'
      ],
      timeline: [
        { time: '00-20m', activity: 'Foundational concepts and motivation' },
        { time: '20-50m', activity: 'Core algorithms and mathematical formulation' },
        { time: '50-80m', activity: 'Collaborative lab problem-solving' },
        { time: '80-90m', activity: 'Formative assessment and summary' }
      ]
    });
  };

  return (
    <div className="min-h-screen bg-[#FBF7F0] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Faculty Header Card */}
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
                  Faculty Portal
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#F3E8D2]/90 mt-1">
                {currentUser.designation} • {currentUser.department} • Cabin: {currentUser.cabin}
              </p>
            </div>
          </div>
        </div>

        {/* 3 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-white rounded-3xl p-5 border border-[#F3E8D2] shadow-sm">
            <span className="text-xs text-[#766C66]">Today's Teaching Sessions</span>
            <div className="mt-2 text-3xl font-extrabold text-[#722F37]">3 Lectures</div>
            <p className="text-xs text-[#2F7D5B] font-bold mt-1">Next: Hall 302 at 09:00 AM</p>
          </div>

          <div className="bg-white rounded-3xl p-5 border border-[#F3E8D2] shadow-sm">
            <span className="text-xs text-[#766C66]">Average Class Attendance</span>
            <div className="mt-2 text-3xl font-extrabold text-[#2F7D5B]">88.8%</div>
            <p className="text-xs text-[#766C66] mt-1">Across 62 enrolled students</p>
          </div>

          <div className="bg-white rounded-3xl p-5 border border-[#F3E8D2] shadow-sm">
            <span className="text-xs text-[#766C66]">Students Needing Academic Support</span>
            <div className="mt-2 text-3xl font-extrabold text-[#C18A32]">3 Identified</div>
            <p className="text-xs text-[#766C66] mt-1">Attendance under 78% threshold</p>
          </div>
        </div>

        {/* Attendance Logging Section */}
        <div className="bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#F3E8D2]">
            <div>
              <h3 className="font-display font-bold text-lg text-[#722F37]">
                Live Attendance Logger — CS601 (Neural Networks)
              </h3>
              <p className="text-xs text-[#766C66]">Hall 302 • Mon 09:00 AM</p>
            </div>
            <span className="text-xs font-bold text-[#2F7D5B] bg-[#2F7D5B]/15 px-3 py-1 rounded-full">
              {attendanceSheet.filter(s => s.present).length}/{attendanceSheet.length} Present
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {attendanceSheet.map((student) => (
              <div
                key={student.roll}
                onClick={() => toggleStudent(student.roll)}
                className={`p-3 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                  student.present
                    ? 'bg-[#2F7D5B]/10 border-[#2F7D5B]/40 text-[#292524]'
                    : 'bg-[#B83232]/10 border-[#B83232]/40 text-[#292524]'
                }`}
              >
                <div>
                  <div className="text-xs font-bold">{student.name}</div>
                  <div className="text-[10px] text-[#766C66]">Roll: {student.roll}</div>
                </div>
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                    student.present ? 'bg-[#2F7D5B] text-white' : 'bg-[#B83232] text-white'
                  }`}
                >
                  {student.present ? 'Present' : 'Absent'}
                </span>
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => alert('Attendance successfully committed to university records!')}
              className="px-5 py-2.5 rounded-xl bg-[#722F37] text-white text-xs font-bold hover:bg-[#4A1F27] transition-all"
            >
              Commit Attendance to Portal
            </button>
          </div>
        </div>

        {/* AI Lesson Planner Module */}
        <div className="bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm space-y-5">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-[#722F37]" />
            <h3 className="font-display font-bold text-lg text-[#722F37]">
              AI-Assisted Lesson Planner
            </h3>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <input
              type="text"
              value={lessonPrompt}
              onChange={(e) => setLessonPrompt(e.target.value)}
              placeholder="Topic name (e.g. Transformers, Slurm GPU Scheduling)..."
              className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#F3E8D2] text-xs bg-[#FBF7F0]"
            />
            <button
              onClick={generateLessonPlan}
              className="px-5 py-2.5 rounded-xl bg-[#722F37] text-white text-xs font-bold hover:bg-[#4A1F27] transition-all flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Generate 90-Min Plan</span>
            </button>
          </div>

          <div className="p-5 rounded-2xl bg-[#FBF7F0] border border-[#F3E8D2] space-y-4">
            <h4 className="font-bold text-base text-[#292524]">{lessonPlan.title}</h4>
            <div>
              <span className="text-xs font-bold text-[#722F37] uppercase">Key Learning Outcomes:</span>
              <ul className="mt-1 list-disc list-inside text-xs text-[#766C66] space-y-1">
                {lessonPlan.outcomes.map((o, idx) => (
                  <li key={idx}>{o}</li>
                ))}
              </ul>
            </div>

            <div>
              <span className="text-xs font-bold text-[#722F37] uppercase">Classroom Timeline:</span>
              <div className="mt-2 space-y-1.5">
                {lessonPlan.timeline.map((t, idx) => (
                  <div key={idx} className="flex items-center space-x-3 text-xs">
                    <span className="font-mono font-bold text-[#722F37] bg-white px-2 py-0.5 rounded border border-[#F3E8D2]">
                      {t.time}
                    </span>
                    <span className="text-[#292524]">{t.activity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
