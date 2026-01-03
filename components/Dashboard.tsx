
import React from 'react';
import { User, LeaveStatus } from '../types';

interface DashboardProps {
  user: User;
  attendanceRecords: any[];
  leaves: any[];
  onQuickAction: (tab: string) => void;
  onCheckIn: () => void;
  onCheckOut: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, attendanceRecords, leaves, onQuickAction, onCheckIn, onCheckOut }) => {
  const today = new Date().toISOString().split('T')[0];
  const todayRecord = attendanceRecords.find(r => r.date === today);
  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const stats = [
    { label: 'Days Present', value: '--', sub: 'This month', icon: '✅', iconBg: 'bg-[#e8f6f3]', iconColor: 'text-[#2eb09c]' },
    { label: 'Leave Balance', value: '15', sub: 'Days remaining', icon: '📅', iconBg: 'bg-[#e8f6f3]', iconColor: 'text-[#2eb09c]' },
    { label: 'Pending Requests', value: leaves.filter(l => l.status === LeaveStatus.PENDING).length.toString(), sub: 'Awaiting approval', icon: '⚠️', iconBg: 'bg-[#fef3c7]', iconColor: 'text-[#f59e0b]' },
    { label: 'This Month\'s Pay', value: '--', sub: 'Net salary', icon: '$', iconBg: 'bg-[#f1f5f9]', iconColor: 'text-[#64748b]' },
  ];

  const quickActions = [
    { id: 'profile', title: 'My Profile', desc: 'View and update your info', icon: '👤' },
    { id: 'leaves', title: 'Apply for Leave', desc: 'Submit leave request', icon: '📅' },
    { id: 'payroll', title: 'View Payslip', desc: 'Download salary details', icon: '$' },
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-bold text-[#1e293b]">{getGreeting()}, {user.name.split(' ')[0]}! 👋</h1>
        <p className="text-gray-500 mt-1">Here's your personal dashboard</p>
      </header>

      {/* Attendance Section */}
      <section className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-lg font-bold text-[#1e293b] mb-1">Today's Attendance</h3>
          <p className="text-sm text-gray-500">Current time: {currentTime}</p>
        </div>
        
        <div className="flex gap-4">
          <button 
            onClick={onCheckIn}
            disabled={!!todayRecord}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold transition-all ${
              todayRecord 
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-[#2eb09c] text-white shadow-lg shadow-teal-50 hover:bg-[#269a88]'
            }`}
          >
            <span className="text-lg">🕒</span> Check In
          </button>
          <button 
            onClick={onCheckOut}
            disabled={!todayRecord || !!todayRecord.checkOut}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold transition-all ${
              !todayRecord || todayRecord.checkOut
                ? 'bg-[#94a3b8] text-white opacity-60 cursor-not-allowed'
                : 'bg-[#94a3b8] text-white hover:bg-slate-600'
            }`}
          >
            <span className="text-lg">🕒</span> Check Out
          </button>
        </div>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm group hover:border-[#2eb09c] transition-colors">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">{stat.label}</p>
                <p className="text-3xl font-black text-[#1e293b] mb-1">{stat.value}</p>
                <p className="text-xs text-gray-400 font-medium">{stat.sub}</p>
              </div>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl ${stat.iconBg} ${stat.iconColor} font-bold`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <section>
        <h3 className="text-xl font-bold text-[#1e293b] mb-6">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickActions.map((action) => (
            <button
              key={action.id}
              onClick={() => onQuickAction(action.id)}
              className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm text-left hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 bg-[#f8fafc] rounded-xl flex items-center justify-center text-xl mb-6 group-hover:bg-[#e8f6f3] group-hover:text-[#2eb09c] transition-colors">
                {action.icon}
              </div>
              <h4 className="text-xl font-bold text-[#1e293b] mb-2">{action.title}</h4>
              <p className="text-sm text-gray-400 font-medium">{action.desc}</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
