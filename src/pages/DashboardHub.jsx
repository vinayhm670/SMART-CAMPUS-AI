import React from 'react';
import { useCampus } from '../context/CampusContext';
import { StudentDashboard } from './StudentDashboard';
import { FacultyDashboard } from './FacultyDashboard';
import { AdminDashboard } from './AdminDashboard';
import { OperationsDashboard } from './OperationsDashboard';
import { UserCheck, Shield } from 'lucide-react';

export const DashboardHub = () => {
  const { currentRole, setCurrentRole } = useCampus();

  return (
    <div>
      {/* Role Navigation Bar Banner */}
      <div className="bg-[#4A1F27] text-white py-2.5 px-4 text-xs border-b border-[#F3E8D2]/20">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <Shield className="w-4 h-4 text-[#F3E8D2]" />
            <span className="font-semibold text-[#F3E8D2]">Interactive Role Switcher:</span>
            <span className="text-[#F7EEDF]/80">Explore the platform from all 4 university perspectives</span>
          </div>

          <div className="flex items-center space-x-1.5">
            {[
              { role: 'student', label: '🎓 Student' },
              { role: 'faculty', label: '👩‍🏫 Faculty' },
              { role: 'admin', label: '🏛️ Admin' },
              { role: 'operations', label: '🛠️ Operations' }
            ].map(r => (
              <button
                key={r.role}
                onClick={() => setCurrentRole(r.role)}
                className={`px-3 py-1 rounded-lg font-bold text-[11px] transition-all ${
                  currentRole === r.role
                    ? 'bg-[#F3E8D2] text-[#4A1F27] shadow-sm'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Render active role dashboard */}
      {currentRole === 'student' && <StudentDashboard />}
      {currentRole === 'faculty' && <FacultyDashboard />}
      {currentRole === 'admin' && <AdminDashboard />}
      {currentRole === 'operations' && <OperationsDashboard />}
    </div>
  );
};
