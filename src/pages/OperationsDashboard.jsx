import React from 'react';
import { useCampus } from '../context/CampusContext';
import {
  Wrench,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Building2,
  FileText
} from 'lucide-react';

export const OperationsDashboard = () => {
  const { currentUser, tickets, updateTicketStatus } = useCampus();

  const handleStatusChange = (ticketId, nextStatus) => {
    updateTicketStatus(ticketId, nextStatus, `Status updated to ${nextStatus} by ${currentUser.name}`);
  };

  return (
    <div className="min-h-screen bg-[#FBF7F0] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Operations Header */}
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
                  Operations Staff
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#F3E8D2]/90 mt-1">
                {currentUser.designation} • {currentUser.department} • Zone: {currentUser.zone}
              </p>
            </div>
          </div>
        </div>

        {/* Work Order Cards */}
        <div className="bg-white rounded-3xl p-6 border border-[#F3E8D2] shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#F3E8D2]">
            <div>
              <h3 className="font-display font-bold text-lg text-[#722F37]">
                Assigned Work Orders & Maintenance Tasks
              </h3>
              <p className="text-xs text-[#766C66]">Live dispatch and ticket resolution console.</p>
            </div>
            <span className="text-xs font-bold text-[#722F37] bg-[#F3E8D2] px-3 py-1 rounded-full">
              {tickets.filter(t => t.status !== 'Resolved').length} Active Tasks
            </span>
          </div>

          <div className="space-y-4">
            {tickets.map((tck) => (
              <div
                key={tck.id}
                className="p-5 rounded-2xl border border-[#F3E8D2] bg-[#FBF7F0]/40 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <Wrench className="w-4 h-4 text-[#722F37]" />
                    <span className="font-bold text-sm text-[#292524]">{tck.title}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#F3E8D2] text-[#722F37]">
                      {tck.priority} Priority
                    </span>
                  </div>
                  <p className="text-xs text-[#766C66]">
                    Location: <strong>{tck.location}</strong> • Category: {tck.category} • Reported: {tck.submittedAt}
                  </p>
                  <p className="text-xs text-[#2F7D5B] font-medium">
                    Current Note: {tck.resolutionNote}
                  </p>
                </div>

                <div className="flex items-center space-x-2 self-end md:self-auto">
                  {tck.status !== 'In Progress' && tck.status !== 'Resolved' && (
                    <button
                      onClick={() => handleStatusChange(tck.id, 'In Progress')}
                      className="px-3.5 py-1.5 rounded-xl bg-[#C18A32] text-white text-xs font-bold hover:bg-[#a67426] transition-all"
                    >
                      Start Work
                    </button>
                  )}
                  {tck.status !== 'Resolved' && (
                    <button
                      onClick={() => handleStatusChange(tck.id, 'Resolved')}
                      className="px-3.5 py-1.5 rounded-xl bg-[#2F7D5B] text-white text-xs font-bold hover:bg-[#236347] transition-all"
                    >
                      Mark Resolved
                    </button>
                  )}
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
    </div>
  );
};
