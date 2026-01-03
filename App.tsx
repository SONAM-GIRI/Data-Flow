
import React, { useState, useEffect } from 'react';
import { User, UserRole, AppState, Attendance, LeaveRequest, Payroll, AttendanceStatus, LeaveStatus, OnboardingTask, OnboardingTaskStatus, Holiday } from './types';
import { INITIAL_USERS, INITIAL_HOLIDAYS } from './constants';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Profile from './components/Profile';
import AttendanceComp from './components/Attendance';
import Leaves from './components/Leaves';
import PayrollComp from './components/Payroll';
import AdminMgmt from './components/AdminMgmt';
import Onboarding from './components/Onboarding';
import Landing from './components/Landing';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'login' | 'app'>('landing');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('dayflow_state');
    if (saved) return JSON.parse(saved);
    return {
      currentUser: null,
      users: INITIAL_USERS,
      attendance: [],
      leaves: [],
      payrolls: [
        { id: 'p1', userId: '2', month: 'May', year: 2024, baseSalary: 7916, bonus: 0, deductions: 1200, netPay: 6716, status: 'PAID' }
      ],
      onboardingTasks: [
        { id: 't1', userId: '2', title: 'Upload ID Proof', description: 'Please upload a clear scan of your national ID or passport.', status: OnboardingTaskStatus.PENDING, category: 'DOCUMENT', dueDate: '2024-06-01' },
        { id: 't2', userId: '2', title: 'Complete Security Training', description: 'Watch the security guidelines video and complete the quiz.', status: OnboardingTaskStatus.COMPLETED, category: 'TRAINING', dueDate: '2024-06-05' }
      ],
      holidays: INITIAL_HOLIDAYS
    };
  });

  const [authData, setAuthData] = useState({ 
    firstName: '', 
    lastName: '', 
    email: '', 
    password: '', 
    confirmPassword: '',
    role: UserRole.EMPLOYEE, 
    employeeId: '' 
  });
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    localStorage.setItem('dayflow_state', JSON.stringify(state));
  }, [state]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = state.users.find(u => u.email === authData.email);
    if (user) {
      setState(prev => ({ ...prev, currentUser: user }));
      setView('app');
    } else {
      alert("Invalid credentials. Try admin@dayflow.com or john@dayflow.com");
    }
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (authData.password !== authData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      employeeId: authData.employeeId,
      name: `${authData.firstName} ${authData.lastName}`,
      email: authData.email,
      role: authData.role,
      address: '',
      phone: '',
      profilePic: `https://picsum.photos/seed/${authData.firstName}/200`,
      department: 'General',
      joinDate: new Date().toISOString().split('T')[0],
      baseSalary: 60000,
      status: 'ACTIVE'
    };
    setState(prev => ({ ...prev, users: [...prev.users, newUser], currentUser: newUser }));
    setView('app');
  };

  const handleLogout = () => {
    setState(prev => ({ ...prev, currentUser: null }));
    setView('landing');
    setActiveTab('dashboard');
  };

  const updateProfile = (updated: User) => {
    setState(prev => ({
      ...prev,
      currentUser: updated,
      users: prev.users.map(u => u.id === updated.id ? updated : u)
    }));
  };

  const markAttendance = (type: 'in' | 'out') => {
    if (!state.currentUser) return;
    const today = new Date().toISOString().split('T')[0];
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    if (type === 'in') {
      const newRec: Attendance = {
        id: Math.random().toString(36).substr(2, 9),
        userId: state.currentUser.id,
        date: today,
        checkIn: now,
        status: AttendanceStatus.PRESENT
      };
      setState(prev => ({ ...prev, attendance: [...prev.attendance, newRec] }));
    } else {
      setState(prev => ({
        ...prev,
        attendance: prev.attendance.map(r => r.userId === state.currentUser?.id && r.date === today ? { ...r, checkOut: now } : r)
      }));
    }
  };

  const submitLeave = (partial: Partial<LeaveRequest>) => {
    if (!state.currentUser) return;
    const newLeave: LeaveRequest = {
      id: Math.random().toString(36).substr(2, 9),
      userId: state.currentUser.id,
      userName: state.currentUser.name,
      status: LeaveStatus.PENDING,
      startDate: partial.startDate!,
      endDate: partial.endDate!,
      reason: partial.reason!,
      type: partial.type!
    };
    setState(prev => ({ ...prev, leaves: [...prev.leaves, newLeave] }));
  };

  const approveLeave = (id: string, status: LeaveStatus, comment: string) => {
    setState(prev => ({
      ...prev,
      leaves: prev.leaves.map(l => l.id === id ? { ...l, status, adminComment: comment } : l)
    }));
  };

  const updateSalary = (userId: string, newSalary: number) => {
    setState(prev => ({
      ...prev,
      users: prev.users.map(u => u.id === userId ? { ...u, baseSalary: newSalary } : u)
    }));
  };

  const addHoliday = (holiday: Partial<Holiday>) => {
    const newHoliday: Holiday = {
      id: Math.random().toString(36).substr(2, 9),
      name: holiday.name!,
      date: holiday.date!,
      type: holiday.type!
    };
    setState(prev => ({ ...prev, holidays: [...prev.holidays, newHoliday] }));
  };

  const deleteHoliday = (id: string) => {
    setState(prev => ({ ...prev, holidays: prev.holidays.filter(h => h.id !== id) }));
  };

  const toggleOnboardingTask = (taskId: string) => {
    setState(prev => ({
      ...prev,
      onboardingTasks: prev.onboardingTasks.map(t => 
        t.id === taskId 
          ? { ...t, status: t.status === OnboardingTaskStatus.COMPLETED ? OnboardingTaskStatus.PENDING : OnboardingTaskStatus.COMPLETED } 
          : t
      )
    }));
  };

  const addOnboardingTask = (task: Partial<OnboardingTask>) => {
    const newTask: OnboardingTask = {
      id: Math.random().toString(36).substr(2, 9),
      userId: task.userId!,
      title: task.title!,
      description: task.description!,
      status: OnboardingTaskStatus.PENDING,
      dueDate: task.dueDate!,
      category: task.category || 'TRAINING'
    };
    setState(prev => ({ ...prev, onboardingTasks: [...prev.onboardingTasks, newTask] }));
  };

  const deleteOnboardingTask = (taskId: string) => {
    setState(prev => ({
      ...prev,
      onboardingTasks: prev.onboardingTasks.filter(t => t.id !== taskId)
    }));
  };

  if (view === 'landing') {
    return (
      <Landing 
        onGetStarted={() => { setIsSignUp(true); setView('login'); }}
        onSignIn={() => { setIsSignUp(false); setView('login'); }}
      />
    );
  }

  if (view === 'login') {
    return (
      <div className="min-h-screen bg-white flex flex-col md:flex-row">
        {isSignUp ? (
          /* SIGN UP VIEW */
          <>
            <div className="w-full md:w-1/2 p-8 md:p-20 overflow-y-auto">
              <button onClick={() => setView('login')} className="flex items-center gap-2 text-gray-400 hover:text-gray-600 mb-8 font-medium">
                <span>←</span> Back to Login
              </button>
              <div className="flex items-center gap-3 mb-12">
                <div className="w-10 h-10 bg-[#1e293b] rounded-lg flex items-center justify-center text-white font-bold text-xl">D</div>
                <span className="text-xl font-bold tracking-tight text-[#1e293b]">Dayflow</span>
              </div>
              <h1 className="text-4xl font-black text-[#1e293b] mb-2 tracking-tight">Create your account</h1>
              <p className="text-gray-500 mb-10 font-medium">Join Dayflow to manage your HR operations</p>
              
              <form onSubmit={handleSignUp} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-[#1e293b]">First Name</label>
                    <input type="text" placeholder="John" required className="w-full px-4 py-3 bg-[#f8fafc] border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-gray-900" onChange={e => setAuthData({...authData, firstName: e.target.value})} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-[#1e293b]">Last Name</label>
                    <input type="text" placeholder="Doe" required className="w-full px-4 py-3 bg-[#f8fafc] border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-gray-900" onChange={e => setAuthData({...authData, lastName: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-[#1e293b]">Employee ID</label>
                  <input type="text" placeholder="EMP003" required className="w-full px-4 py-3 bg-[#f8fafc] border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-gray-900" onChange={e => setAuthData({...authData, employeeId: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-[#1e293b]">Email Address</label>
                  <input type="email" placeholder="you@company.com" required className="w-full px-4 py-3 bg-[#f8fafc] border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-gray-900" onChange={e => setAuthData({...authData, email: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-[#1e293b]">Role</label>
                  <select className="w-full px-4 py-3 bg-[#f8fafc] border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-gray-900" onChange={e => setAuthData({...authData, role: e.target.value as UserRole})}>
                    <option value={UserRole.EMPLOYEE}>Employee</option>
                    <option value={UserRole.ADMIN}>Admin / HR</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-[#1e293b]">Password</label>
                  <div className="relative">
                    <input type={showPassword ? "text" : "password"} placeholder="Min. 8 characters" required className="w-full px-4 py-3 bg-[#f8fafc] border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-gray-900 pr-12" onChange={e => setAuthData({...authData, password: e.target.value})} />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">👁️</button>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-[#1e293b]">Confirm Password</label>
                  <input type="password" placeholder="Confirm your password" required className="w-full px-4 py-3 bg-[#f8fafc] border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none text-gray-900" onChange={e => setAuthData({...authData, confirmPassword: e.target.value})} />
                </div>
                <button className="w-full py-4 bg-[#2eb09c] text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-[#269a88] transition-all shadow-xl shadow-emerald-50">
                  <span className="text-lg">👤+</span> Create Account
                </button>
                <p className="text-center text-xs text-gray-400 leading-relaxed px-4">
                  By creating an account, you agree to our <button type="button" className="text-[#2eb09c] hover:underline">Terms of Service</button> and <button type="button" className="text-[#2eb09c] hover:underline">Privacy Policy</button>
                </p>
              </form>
            </div>
            <div className="hidden md:flex w-1/2 bg-[#111827] flex-col items-center justify-center text-center p-20 relative overflow-hidden">
               <div className="relative z-10 space-y-8">
                  <div className="w-24 h-24 bg-[#1e3a3a] rounded-3xl flex items-center justify-center mx-auto mb-6">
                    <span className="text-[#2eb09c] text-5xl font-bold">👤+</span>
                  </div>
                  <h2 className="text-5xl font-black text-white tracking-tight">Join Our Platform</h2>
                  <p className="text-gray-400 text-lg max-w-sm mx-auto leading-relaxed">
                    Get started with Dayflow and transform how your organization manages human resources.
                  </p>
                  <div className="space-y-4 pt-10 text-left max-w-xs mx-auto">
                    {[
                      'Complete employee management',
                      'Automated attendance tracking',
                      'Streamlined leave workflow'
                    ].map((feat, i) => (
                      <div key={i} className="flex items-center gap-4 text-gray-300">
                        <div className="w-6 h-6 rounded-full border-2 border-emerald-500 flex items-center justify-center text-emerald-500 text-[10px]">✓</div>
                        <span className="font-semibold">{feat}</span>
                      </div>
                    ))}
                  </div>
               </div>
               <div className="absolute top-0 right-0 w-96 h-96 bg-[#2eb09c]/10 blur-[150px] rounded-full"></div>
            </div>
          </>
        ) : (
          /* LOGIN VIEW */
          <>
            <div className="hidden md:flex w-1/2 bg-[#111827] flex-col items-start justify-center p-20 relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-20">
                  <div className="w-12 h-12 bg-[#2eb09c] rounded-xl flex items-center justify-center text-white font-bold text-2xl">D</div>
                  <span className="text-2xl font-bold tracking-tight text-white">Dayflow</span>
                </div>
                <h1 className="text-6xl font-black text-white leading-tight mb-8 tracking-tight">
                  Streamline Your <br />
                  HR Operations
                </h1>
                <p className="text-xl text-gray-400 max-w-md leading-relaxed mb-16 font-medium">
                  Manage employees, track attendance, process leave requests, and handle payroll - all in one unified platform.
                </p>
                <div className="grid grid-cols-2 gap-6 w-full max-w-md">
                   <div className="bg-[#1f2937]/50 p-6 rounded-2xl border border-gray-700/30 backdrop-blur-sm">
                      <p className="text-3xl font-black text-white mb-1">500+</p>
                      <p className="text-sm text-gray-400">Companies Trust Us</p>
                   </div>
                   <div className="bg-[#1f2937]/50 p-6 rounded-2xl border border-gray-700/30 backdrop-blur-sm">
                      <p className="text-3xl font-black text-white mb-1">50k+</p>
                      <p className="text-sm text-gray-400">Employees Managed</p>
                   </div>
                </div>
              </div>
              <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-t from-[#2eb09c]/10 to-transparent"></div>
            </div>
            <div className="w-full md:w-1/2 p-8 md:p-24 flex flex-col justify-center">
              <div className="max-w-md w-full mx-auto">
                <h2 className="text-4xl font-black text-[#1e293b] mb-2 tracking-tight">Welcome back</h2>
                <p className="text-gray-500 mb-12 font-medium">Sign in to your account to continue</p>
                
                <form onSubmit={handleLogin} className="space-y-8">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#1e293b]">Email Address</label>
                    <input type="email" placeholder="you@company.com" required className="w-full px-5 py-4 bg-[#f8fafc] border border-gray-100 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-gray-900" onChange={e => setAuthData({...authData, email: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#1e293b]">Password</label>
                    <div className="relative">
                      <input type={showPassword ? "text" : "password"} placeholder="Enter your password" required className="w-full px-5 py-4 bg-[#f8fafc] border border-gray-100 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-gray-900 pr-12" onChange={e => setAuthData({...authData, password: e.target.value})} />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">👁️</button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500" />
                      <span className="text-sm text-gray-500 font-medium">Remember me</span>
                    </label>
                    <button type="button" className="text-sm font-bold text-[#2eb09c] hover:underline">Forgot password?</button>
                  </div>
                  <button className="w-full py-5 bg-[#2eb09c] text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-[#269a88] transition-all shadow-xl shadow-emerald-50 transform hover:-translate-y-0.5 active:translate-y-0">
                    <span className="text-xl">→]</span> Sign In
                  </button>
                </form>
                
                <div className="mt-12 text-center">
                  <p className="text-gray-500 font-medium">Don't have an account? <button onClick={() => setIsSignUp(true)} className="text-[#2eb09c] font-bold hover:underline">Create Account →</button></p>
                </div>

                <div className="mt-12 p-5 bg-emerald-50 rounded-2xl border border-emerald-100">
                  <p className="text-[10px] text-[#2eb09c] font-black uppercase mb-3 tracking-widest text-center">Quick Access for Testing</p>
                  <div className="flex gap-4">
                    <button onClick={() => setAuthData({...authData, email: 'admin@dayflow.com'})} className="flex-1 py-2.5 bg-white text-xs font-bold text-[#1e293b] rounded-xl shadow-sm hover:shadow-md transition-all">HR Admin</button>
                    <button onClick={() => setAuthData({...authData, email: 'john@dayflow.com'})} className="flex-1 py-2.5 bg-white text-xs font-bold text-[#1e293b] rounded-xl shadow-sm hover:shadow-md transition-all">Employee</button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    );
  }

  const user = state.currentUser!;
  const userAttendance = state.attendance.filter(a => a.userId === user.id);
  const userLeaves = state.leaves.filter(l => l.userId === user.id);
  const userPayrolls = state.payrolls.filter(p => p.userId === user.id);

  return (
    <Layout 
      user={user} 
      onLogout={handleLogout} 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
    >
      {activeTab === 'dashboard' && (
        <Dashboard 
          user={user} 
          attendanceRecords={userAttendance} 
          leaves={userLeaves} 
          onQuickAction={setActiveTab}
          onCheckIn={() => markAttendance('in')}
          onCheckOut={() => markAttendance('out')}
        />
      )}
      {activeTab === 'onboarding' && (
        <Onboarding 
          currentUser={user}
          users={state.users}
          tasks={state.onboardingTasks}
          onToggleTask={toggleOnboardingTask}
          onAddTask={addOnboardingTask}
          onDeleteTask={deleteOnboardingTask}
        />
      )}
      {activeTab === 'profile' && (
        <Profile 
          user={user} 
          isAdmin={user.role === UserRole.ADMIN} 
          onUpdate={updateProfile} 
        />
      )}
      {activeTab === 'attendance' && (
        <AttendanceComp 
          user={user} 
          records={userAttendance} 
          onCheckIn={() => markAttendance('in')} 
          onCheckOut={() => markAttendance('out')} 
        />
      )}
      {activeTab === 'leaves' && (
        <Leaves 
          user={user} 
          leaves={userLeaves} 
          onSubmit={submitLeave} 
        />
      )}
      {activeTab === 'payroll' && (
        <PayrollComp 
          user={user} 
          payrolls={userPayrolls} 
        />
      )}
      {activeTab === 'admin-mgmt' && user.role === UserRole.ADMIN && (
        <AdminMgmt 
          users={state.users} 
          leaves={state.leaves} 
          attendance={state.attendance}
          holidays={state.holidays}
          onApproveLeave={approveLeave} 
          onUpdateSalary={updateSalary}
          onAddHoliday={addHoliday}
          onDeleteHoliday={deleteHoliday}
        />
      )}
    </Layout>
  );
};

export default App;
