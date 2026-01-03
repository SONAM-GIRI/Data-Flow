
import React, { useState, useEffect, useRef } from 'react';
import { User, LeaveRequest, LeaveStatus, UserRole, Attendance, Holiday, AttendanceStatus } from '../types';
import { analyzeCompanyData } from '../services/geminiService';

interface AdminMgmtProps {
  users: User[];
  leaves: LeaveRequest[];
  attendance: Attendance[];
  holidays: Holiday[];
  onApproveLeave: (id: string, status: LeaveStatus, comment: string) => void;
  onUpdateSalary: (userId: string, newSalary: number) => void;
  onAddHoliday: (h: Partial<Holiday>) => void;
  onDeleteHoliday: (id: string) => void;
}

const AdminMgmt: React.FC<AdminMgmtProps> = ({ 
  users, 
  leaves, 
  attendance, 
  holidays, 
  onApproveLeave, 
  onUpdateSalary,
  onAddHoliday,
  onDeleteHoliday
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'employees' | 'approvals' | 'logs' | 'surveillance' | 'calendar'>('overview');
  const [editingSalary, setEditingSalary] = useState<string | null>(null);
  const [newSalary, setNewSalary] = useState<number>(0);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [logDate, setLogDate] = useState(new Date().toISOString().split('T')[0]);
  const [adminComments, setAdminComments] = useState<Record<string, string>>({});
  const videoRef = useRef<HTMLVideoElement>(null);
  const [cameraActive, setCameraActive] = useState(false);

  const pendingLeaves = leaves.filter(l => l.status === LeaveStatus.PENDING);
  const today = new Date().toISOString().split('T')[0];
  const todayAttendance = attendance.filter(a => a.date === today);
  const filteredLogs = attendance.filter(a => a.date === logDate);

  const handleAiAnalysis = async () => {
    setAnalyzing(true);
    const dataSummary = {
      totalEmployees: users.length,
      activeToday: todayAttendance.length,
      absentToday: users.length - todayAttendance.length,
      pendingLeavesCount: pendingLeaves.length,
      upcomingHolidays: holidays.filter(h => new Date(h.date) >= new Date()).slice(0, 3),
      departmentDistribution: Array.from(new Set(users.map(u => u.department))).map(dept => ({
        name: dept,
        count: users.filter(u => u.department === dept).length
      }))
    };
    const report = await analyzeCompanyData(dataSummary);
    setAiAnalysis(report);
    setAnalyzing(false);
  };

  useEffect(() => {
    if (activeTab === 'overview' && !aiAnalysis && !analyzing) {
      handleAiAnalysis();
    }
  }, [activeTab]);

  useEffect(() => {
    let stream: MediaStream | null = null;
    if (activeTab === 'surveillance') {
      const startCamera = async () => {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ video: true });
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            setCameraActive(true);
          }
        } catch (err) {
          console.error("Camera access denied:", err);
          setCameraActive(false);
        }
      };
      startCamera();
    }
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [activeTab]);

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-2 md:gap-6 border-b border-gray-100 mb-8 scrollbar-hide overflow-x-auto whitespace-nowrap">
        {[
          { id: 'overview', label: 'Command Center', icon: '⚡' },
          { id: 'employees', label: 'Employee Roster', icon: '👥' },
          { id: 'approvals', label: 'Approvals', icon: '📝' },
          { id: 'logs', label: 'Live Logs', icon: '📡' },
          { id: 'surveillance', label: 'Live Surveillance', icon: '📹' },
          { id: 'calendar', label: 'Calendar', icon: '🗓️' },
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`pb-4 px-2 md:px-4 font-bold transition-all border-b-2 flex items-center gap-2 ${
              activeTab === tab.id 
              ? 'border-[#2eb09c] text-[#2eb09c]' 
              : 'border-transparent text-gray-400 hover:text-gray-600 hover:border-gray-200'
            }`}
          >
            <span className="text-xl">{tab.icon}</span>
            <span className="text-sm md:text-base">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Command Center Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm relative overflow-hidden">
              <div className="flex items-center justify-between mb-8 relative z-10">
                <div>
                  <h3 className="text-2xl font-black text-[#1e293b] flex items-center gap-3">
                    <span className="p-2 bg-[#e8f6f3] rounded-xl text-[#2eb09c] text-xl">✨</span>
                    AI Strategic Briefing
                  </h3>
                  <p className="text-gray-400 mt-1 font-medium text-sm">Automated organizational analysis by Dayflow Intelligence</p>
                </div>
                <button 
                  onClick={handleAiAnalysis}
                  disabled={analyzing}
                  className="px-4 py-2 bg-[#f8fafc] text-[#1e293b] rounded-xl font-bold text-xs border border-gray-100 hover:bg-gray-50 transition-all flex items-center gap-2 shadow-sm"
                >
                  {analyzing ? 'Analyzing...' : 'Refresh Insights 🔄'}
                </button>
              </div>

              {analyzing ? (
                <div className="space-y-4 py-12 animate-pulse">
                  <div className="h-4 bg-gray-50 rounded-full w-3/4"></div>
                  <div className="h-4 bg-gray-100 rounded-full w-1/2"></div>
                  <div className="h-4 bg-gray-100 rounded-full w-5/6"></div>
                  <div className="h-4 bg-gray-100 rounded-full w-2/3"></div>
                </div>
              ) : aiAnalysis ? (
                <div className="prose prose-sm max-w-none text-[#334155] leading-relaxed">
                  <div className="whitespace-pre-wrap font-medium text-[15px] space-y-4">
                    {aiAnalysis.split('\n').map((line, i) => {
                       if (line.startsWith('#') || line.toUpperCase().includes('STRATEGIC') || line.toUpperCase().includes('WORKFORCE') || line.toUpperCase().includes('OPERATIONAL')) {
                         return <h4 key={i} className="text-[#1e293b] font-black text-lg mt-6 mb-2 border-l-4 border-[#2eb09c] pl-4">{line.replace(/#/g, '').trim()}</h4>;
                       }
                       return <p key={i} className="opacity-90">{line}</p>;
                    })}
                  </div>
                </div>
              ) : (
                <div className="py-20 text-center flex flex-col items-center">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-3xl mb-4">🔮</div>
                  <p className="text-gray-400 mb-6 font-medium">Ready to analyze your organization's health?</p>
                  <button onClick={handleAiAnalysis} className="px-6 py-3 bg-[#2eb09c] text-white rounded-2xl font-bold hover:bg-[#269a88] transition-all">Generate Strategy Report</button>
                </div>
              )}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#2eb09c]/5 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#111827] p-8 rounded-[40px] text-white shadow-xl">
                <h4 className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mb-6">Workforce Activity</h4>
                <div className="flex items-end justify-between mb-4">
                  <p className="text-4xl font-black">{users.length > 0 ? Math.round((todayAttendance.length / users.length) * 100) : 0}%</p>
                  <span className="text-[#2eb09c] text-sm font-bold flex items-center gap-1">
                    ↑ Active <span className="text-[10px] text-gray-500 font-medium tracking-normal capitalize">vs total headcount</span>
                  </span>
                </div>
                <p className="text-gray-400 text-sm">Currently clocked in: {todayAttendance.length} / {users.length}</p>
                <div className="mt-8 h-2.5 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-[#2eb09c] rounded-full transition-all duration-1000" style={{ width: `${users.length > 0 ? (todayAttendance.length / users.length) * 100 : 0}%` }}></div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm flex flex-col justify-between">
                <div>
                  <h4 className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mb-6">Immediate Actions</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-orange-50 rounded-2xl border border-orange-100 cursor-pointer" onClick={() => setActiveTab('approvals')}>
                      <span className="text-xs font-bold text-orange-700">{pendingLeaves.length} Pending Leaves</span>
                      <span className="text-[10px] font-black text-orange-600 underline">Review</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-[#e8f6f3] rounded-2xl border border-[#d1f0e9] cursor-pointer" onClick={() => setActiveTab('logs')}>
                      <span className="text-xs font-bold text-[#2eb09c]">{todayAttendance.length} Checked In</span>
                      <span className="text-[10px] font-black text-[#269a88] underline">View Logs</span>
                    </div>
                  </div>
                </div>
                <button onClick={() => setActiveTab('employees')} className="mt-6 w-full py-3 bg-gray-50 text-gray-700 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-gray-100 transition-all">Open Roster</button>
              </div>
            </div>
          </div>

          <div className="space-y-8">
             <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm">
                <h4 className="text-[#1e293b] font-black mb-6 flex items-center gap-2">
                  <span className="text-xl">📹</span> Office Preview
                </h4>
                <div 
                  onClick={() => setActiveTab('surveillance')}
                  className="bg-black aspect-video rounded-3xl overflow-hidden cursor-pointer group relative border-2 border-gray-100"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="px-4 py-2 bg-white text-[#1e293b] rounded-full text-xs font-black shadow-lg">VIEW LIVE FEED</span>
                  </div>
                  <div className="absolute top-4 right-4 flex items-center gap-2">
                     <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                     <span className="text-[10px] text-white font-black uppercase tracking-widest">Live</span>
                  </div>
                  <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400" className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-80 transition-opacity" alt="Office surveillance preview" />
                </div>
                <p className="text-xs text-gray-400 mt-4 font-medium text-center italic">Surveillance access limited to authorized HR personnel.</p>
             </div>

             <div className="bg-[#f8fafc] p-8 rounded-[40px] border border-gray-100 border-dashed">
                <h4 className="text-gray-500 font-bold mb-4 text-sm uppercase tracking-wider">Quick Metrics</h4>
                <div className="space-y-4">
                   {[
                     { label: 'Turnover Rate', value: '2.1%', trend: '↓ 0.3%', trendColor: 'text-[#2eb09c]' },
                     { label: 'Avg. Attendance', value: '94%', trend: '↑ 1.2%', trendColor: 'text-[#2eb09c]' },
                     { label: 'Happiness Index', value: '4.8/5', trend: 'stable', trendColor: 'text-gray-400' }
                   ].map((metric, i) => (
                     <div key={i} className="flex items-center justify-between">
                       <span className="text-sm font-medium text-gray-500">{metric.label}</span>
                       <div className="text-right">
                         <p className="text-sm font-black text-[#1e293b]">{metric.value}</p>
                         <p className={`text-[10px] font-bold ${metric.trendColor}`}>{metric.trend}</p>
                       </div>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      )}

      {/* Employee Roster Content */}
      {activeTab === 'employees' && (
        <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden animate-in slide-in-from-bottom-4 duration-500">
          <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
             <div>
                <h3 className="text-xl font-black text-[#1e293b]">Employee Directory</h3>
                <p className="text-sm text-gray-400">Total {users.length} registered employees</p>
             </div>
             <div className="flex gap-2">
                <input type="text" placeholder="Search employees..." className="px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm outline-none focus:border-[#2eb09c]" />
                <button className="px-6 py-2 bg-[#111827] text-white rounded-xl text-sm font-bold shadow-lg hover:bg-black transition-all">Add New</button>
             </div>
          </div>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 text-gray-400 text-[11px] font-black uppercase tracking-[0.1em]">
                <th className="px-8 py-6">Identity</th>
                <th className="px-8 py-6">Department</th>
                <th className="px-8 py-6">Compensation (Yearly)</th>
                <th className="px-8 py-6 text-right">Settings</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {users.map(u => (
                <tr key={u.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <img src={u.profilePic} className="w-12 h-12 rounded-2xl object-cover ring-2 ring-white shadow-sm" alt="" />
                      <div>
                        <p className="text-sm font-black text-[#1e293b]">{u.name}</p>
                        <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">{u.employeeId} • {u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="px-3 py-1.5 bg-[#f8fafc] text-[#475569] rounded-lg text-[10px] font-black uppercase tracking-widest border border-gray-100">
                      {u.department}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    {editingSalary === u.id ? (
                      <div className="flex items-center gap-2 animate-in zoom-in duration-200">
                        <input 
                          type="number"
                          value={newSalary}
                          autoFocus
                          onChange={(e) => setNewSalary(Number(e.target.value))}
                          className="w-32 px-4 py-2 bg-gray-50 border border-[#2eb09c] rounded-xl text-sm font-bold text-[#1e293b] outline-none"
                        />
                        <button onClick={() => { onUpdateSalary(u.id, newSalary); setEditingSalary(null); }} className="p-2 bg-[#2eb09c] text-white rounded-xl">✓</button>
                        <button onClick={() => setEditingSalary(null)} className="p-2 bg-gray-200 text-gray-600 rounded-xl">✕</button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                         <span className="text-sm font-black text-[#1e293b]">${u.baseSalary.toLocaleString()}</span>
                         <button onClick={() => { setEditingSalary(u.id); setNewSalary(u.baseSalary); }} className="opacity-0 group-hover:opacity-100 text-[#2eb09c] text-xs font-bold hover:underline">Edit</button>
                      </div>
                    )}
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="p-2 text-gray-300 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                       </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Approvals Content */}
      {activeTab === 'approvals' && (
        <div className="space-y-8 animate-in fade-in duration-500">
           <div className="flex items-center justify-between mb-4">
              <div>
                 <h3 className="text-2xl font-black text-[#1e293b]">Pending Approvals</h3>
                 <p className="text-sm text-gray-400">Review and action employee leave requests</p>
              </div>
              <div className="px-4 py-2 bg-orange-50 text-orange-600 rounded-2xl text-xs font-black uppercase tracking-widest border border-orange-100">
                {pendingLeaves.length} Awaiting Review
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pendingLeaves.map(leave => (
              <div key={leave.id} className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm space-y-6 hover:shadow-lg transition-all transform hover:-translate-y-1">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-[#f8fafc] rounded-2xl flex items-center justify-center text-[#2eb09c] font-black text-xl shadow-inner border border-gray-50">
                      {leave.userName?.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-black text-[#1e293b] text-lg">{leave.userName}</h4>
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{leave.type} LEAVE REQUEST</p>
                    </div>
                  </div>
                  <div className="text-right">
                     <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Period</p>
                     <p className="text-sm font-black text-[#1e293b]">{leave.startDate} to {leave.endDate}</p>
                  </div>
                </div>
                <div className="bg-[#f8fafc] p-6 rounded-3xl relative">
                  <span className="absolute -top-3 left-6 px-3 py-1 bg-white border border-gray-100 rounded-full text-[10px] font-bold text-gray-400 italic">Statement of Purpose</span>
                  <p className="text-sm text-[#475569] leading-relaxed font-medium">"{leave.reason}"</p>
                </div>
                
                {/* Comment Input Section */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">HR Feedback / Comment</label>
                  <textarea 
                    placeholder="Enter approval/rejection comment..."
                    value={adminComments[leave.id] || ''}
                    onChange={(e) => setAdminComments({...adminComments, [leave.id]: e.target.value})}
                    className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-medium outline-none focus:border-[#2eb09c] transition-all resize-none"
                    rows={2}
                  />
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={() => onApproveLeave(leave.id, LeaveStatus.APPROVED, adminComments[leave.id] || 'Leave approved.')} 
                    className="flex-1 py-4 bg-[#2eb09c] text-white rounded-2xl font-black shadow-xl shadow-teal-500/10 hover:bg-[#269a88] transition-all"
                  >
                    Approve
                  </button>
                  <button 
                    onClick={() => onApproveLeave(leave.id, LeaveStatus.REJECTED, adminComments[leave.id] || 'Request denied by HR.')} 
                    className="flex-1 py-4 bg-gray-50 text-[#475569] rounded-2xl font-black hover:bg-gray-100 transition-all"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
            {pendingLeaves.length === 0 && (
              <div className="col-span-2 py-32 text-center bg-[#f8fafc] rounded-[40px] border-2 border-dashed border-gray-100 flex flex-col items-center">
                 <span className="text-5xl mb-6">🥂</span>
                 <p className="text-gray-400 font-bold text-lg">Queue is empty. Everything processed!</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Live Logs Content */}
      {activeTab === 'logs' && (
        <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden animate-in slide-in-from-right-4 duration-500">
          <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between bg-white sticky top-0 z-10 gap-4">
             <div>
                <h3 className="font-black text-[#1e293b] text-xl">Operational Attendance Logs</h3>
                <p className="text-sm text-gray-400">Activity record for {logDate === today ? 'Today' : logDate}</p>
             </div>
             <div className="flex flex-wrap items-center gap-4">
                <input 
                  type="date" 
                  value={logDate} 
                  onChange={(e) => setLogDate(e.target.value)}
                  className="px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-xs font-bold text-gray-700 focus:ring-2 focus:ring-[#2eb09c] outline-none"
                />
                <button className="px-4 py-2 bg-gray-50 text-gray-500 rounded-xl text-xs font-bold border border-gray-100 hover:bg-gray-100">Export PDF</button>
                <div className="flex items-center gap-2 px-4 py-2 bg-[#e8f6f3] text-[#2eb09c] rounded-full text-[10px] font-black uppercase tracking-widest border border-[#d1f0e9]">
                   <span className="w-2 h-2 bg-[#2eb09c] rounded-full animate-pulse"></span> {logDate === today ? 'Live' : 'Archived'}
                </div>
             </div>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 text-gray-400 text-[11px] font-black uppercase tracking-[0.1em]">
                <th className="px-8 py-6">Employee</th>
                <th className="px-8 py-6">Clock In Time</th>
                <th className="px-8 py-6">Clock Out Time</th>
                <th className="px-8 py-6">Shift Duration</th>
                <th className="px-8 py-6 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {users.map(user => {
                const record = filteredLogs.find(a => a.userId === user.id);
                return (
                  <tr key={user.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-8 py-6 flex items-center gap-4">
                       <img src={user.profilePic} className="w-10 h-10 rounded-xl object-cover ring-2 ring-white" />
                       <div>
                          <p className="text-sm font-black text-[#1e293b]">{user.name}</p>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{user.employeeId}</p>
                       </div>
                    </td>
                    <td className="px-8 py-6 text-sm font-bold text-[#475569]">{record?.checkIn || '--:--'}</td>
                    <td className="px-8 py-6 text-sm font-bold text-[#475569]">{record?.checkOut || '--:--'}</td>
                    <td className="px-8 py-6 text-sm font-bold text-gray-400">
                      {record?.checkIn && record?.checkOut ? '8h 00m' : record?.checkIn ? 'In Progress' : '--'}
                    </td>
                    <td className="px-8 py-6 text-right">
                      <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${record ? (record.checkOut ? 'bg-gray-100 text-gray-500' : 'bg-[#e8f6f3] text-[#2eb09c]') : 'bg-red-50 text-red-500'}`}>
                        {record ? (record.checkOut ? 'COMPLETED' : 'ON-DUTY') : 'ABSENT'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Live Surveillance Content */}
      {activeTab === 'surveillance' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 animate-in zoom-in-95 duration-500">
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-[#111827] aspect-video rounded-[50px] overflow-hidden relative group border-[12px] border-white shadow-2xl">
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                muted 
                className="w-full h-full object-cover"
              />
              {!cameraActive && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#111827] text-white p-12 text-center">
                  <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center text-4xl mb-6 animate-pulse">🔒</div>
                  <h4 className="text-2xl font-black mb-2">Encrypted Feed Offline</h4>
                  <p className="text-gray-500 mt-2 max-w-sm font-medium leading-relaxed">Ensure physical camera connections are secure and administrative permissions are granted.</p>
                  <button className="mt-8 px-6 py-3 bg-[#2eb09c] rounded-2xl font-bold hover:bg-[#269a88] transition-all">Request Permissions</button>
                </div>
              )}
              {cameraActive && (
                <>
                  <div className="absolute top-8 right-8 px-5 py-2.5 bg-red-600/90 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full flex items-center gap-3 shadow-xl">
                    <span className="w-2.5 h-2.5 bg-white rounded-full animate-ping"></span>
                    Live Streaming
                  </div>
                  <div className="absolute bottom-8 left-8 p-6 bg-black/40 backdrop-blur-sm rounded-3xl border border-white/10 text-white/80">
                    <p className="text-[10px] font-black uppercase tracking-widest mb-1 opacity-60">Stream Identifier</p>
                    <p className="text-sm font-black tracking-tight">DAYFLOW_HQ_ENTRY_01</p>
                    <p className="text-[11px] font-medium mt-1">Bitrate: 4.8 Mbps • 1080p @ 60fps</p>
                  </div>
                </>
              )}
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {[
                 { label: 'Main Lobby', status: 'Offline' },
                 { label: 'Level 4 Workspace', status: 'Offline' },
                 { label: 'Break Room', status: 'Offline' },
                 { label: 'Server Vault', status: 'Encrypted' }
               ].map((cam, i) => (
                 <div key={i} className="aspect-video bg-[#111827] rounded-3xl flex flex-col items-center justify-center border border-gray-100 shadow-sm overflow-hidden group cursor-pointer relative hover:border-[#2eb09c] transition-all">
                    <span className="text-gray-600 text-[10px] font-black uppercase mb-1">{cam.label}</span>
                    <span className="text-gray-700 text-[9px] font-bold uppercase tracking-widest">{cam.status}</span>
                    <div className="absolute inset-0 bg-[#2eb09c]/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                       <span className="text-[#2eb09c] text-[10px] font-black">ACTIVATE FEED</span>
                    </div>
                 </div>
               ))}
            </div>
          </div>

          <div className="space-y-6">
             <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm">
                <h4 className="text-[#1e293b] font-black mb-6 flex items-center gap-2">
                  <span className="text-lg">📋</span> Surveillance Log
                </h4>
                <div className="space-y-6">
                  {todayAttendance.length > 0 ? (
                    todayAttendance.slice(0, 6).map((log, i) => {
                      const user = users.find(u => u.id === log.userId);
                      return (
                        <div key={i} className="flex gap-4 items-center p-2 rounded-2xl hover:bg-gray-50 transition-colors">
                          <img src={user?.profilePic} className="w-10 h-10 rounded-xl shadow-sm" />
                          <div>
                            <p className="text-sm font-black text-[#1e293b]">{user?.name}</p>
                            <p className="text-[10px] text-[#2eb09c] font-black uppercase tracking-widest">Clock In @ {log.checkIn}</p>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-center py-10">
                      <p className="text-gray-400 text-sm font-bold">No logs for current cycle.</p>
                    </div>
                  )}
                </div>
                <button 
                  onClick={() => setActiveTab('logs')}
                  className="w-full mt-8 py-4 bg-[#f8fafc] text-gray-500 font-black text-[10px] rounded-2xl hover:bg-gray-100 transition-all uppercase tracking-[0.15em] border border-gray-100"
                >
                  Full Attendance Archive
                </button>
             </div>

             <div className="bg-[#111827] p-8 rounded-[40px] text-white">
                <h4 className="text-gray-500 font-bold text-[10px] uppercase tracking-widest mb-6">Security Node</h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">Connection Status</span>
                    <span className="text-[#2eb09c] font-bold">Encrypted</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">Recording</span>
                    <span className="text-red-500 font-bold">Active</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">Uptime</span>
                    <span className="text-gray-300 font-bold">48d 12h</span>
                  </div>
                </div>
             </div>
          </div>
        </div>
      )}

      {/* Calendar Content */}
      {activeTab === 'calendar' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in slide-in-from-left-4 duration-500">
          <div className="lg:col-span-1 bg-[#111827] p-8 rounded-[40px] text-white shadow-2xl">
            <div className="flex items-center gap-4 mb-10">
               <div className="w-12 h-12 bg-[#2eb09c] rounded-2xl flex items-center justify-center text-2xl">📅</div>
               <div>
                  <h3 className="text-xl font-black">Event Planner</h3>
                  <p className="text-gray-500 text-xs">Schedule holidays & events</p>
               </div>
            </div>
            
            <form onSubmit={(e) => {
              e.preventDefault();
              const form = e.target as any;
              onAddHoliday({ name: form.name.value, date: form.date.value, type: form.type.value });
              form.reset();
            }} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Holiday Title</label>
                <input name="name" required className="w-full px-5 py-3.5 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-[#2eb09c] transition-all font-bold placeholder-gray-600" placeholder="e.g. Founder's Day" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Occasion Date</label>
                <input name="date" type="date" required className="w-full px-5 py-3.5 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-[#2eb09c] transition-all font-bold" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Event Category</label>
                <select name="type" className="w-full px-5 py-3.5 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-[#2eb09c] transition-all appearance-none font-bold">
                  <option value="PUBLIC" className="bg-[#111827]">Public (Government)</option>
                  <option value="COMPANY" className="bg-[#111827]">Company Specific</option>
                </select>
              </div>
              <button type="submit" className="w-full py-4.5 bg-[#2eb09c] text-white rounded-2xl font-black shadow-xl shadow-teal-500/20 hover:bg-[#269a88] transition-all transform hover:-translate-y-1 mt-4">Save To Calendar</button>
            </form>
          </div>
          
          <div className="lg:col-span-2 bg-white rounded-[40px] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
            <div className="p-8 border-b border-gray-50 flex items-center justify-between">
               <h3 className="font-black text-[#1e293b] text-xl">Corporate Event Timeline</h3>
               <div className="px-4 py-1.5 bg-[#f8fafc] text-gray-500 rounded-full text-[10px] font-black border border-gray-100">
                 YEAR 2024
               </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50/50 text-gray-400 text-[11px] font-black uppercase tracking-[0.1em] sticky top-0">
                    <th className="px-8 py-6">Holiday Name</th>
                    <th className="px-8 py-6">Scheduled Date</th>
                    <th className="px-8 py-6">Status</th>
                    <th className="px-8 py-6 text-right">Delete</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {holidays.sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime()).map(h => {
                    const isUpcoming = new Date(h.date).getTime() > new Date().getTime();
                    return (
                      <tr key={h.id} className={`hover:bg-gray-50/50 transition-colors ${!isUpcoming ? 'opacity-40 grayscale' : ''}`}>
                        <td className="px-8 py-6">
                          <p className="text-sm font-black text-[#1e293b]">{h.name}</p>
                          <p className={`text-[9px] font-bold uppercase tracking-widest ${h.type === 'PUBLIC' ? 'text-orange-500' : 'text-blue-500'}`}>{h.type}</p>
                        </td>
                        <td className="px-8 py-6 text-sm font-bold text-[#475569]">{h.date}</td>
                        <td className="px-8 py-6">
                           <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${isUpcoming ? 'bg-[#e8f6f3] text-[#2eb09c]' : 'bg-gray-200 text-gray-600'}`}>
                             {isUpcoming ? 'UPCOMING' : 'PASSED'}
                           </span>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <button onClick={() => onDeleteHoliday(h.id)} className="p-3 text-red-300 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {holidays.length === 0 && (
                    <tr>
                      <td colSpan={4} className="py-20 text-center">
                        <p className="text-gray-400 font-bold">No holidays registered in the calendar.</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMgmt;
