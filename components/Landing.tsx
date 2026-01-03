
import React from 'react';

interface LandingProps {
  onGetStarted: () => void;
  onSignIn: () => void;
}

const Landing: React.FC<LandingProps> = ({ onGetStarted, onSignIn }) => {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-[#1e293b] rounded-lg flex items-center justify-center text-white font-bold text-xl">D</div>
            <span className="text-xl font-bold tracking-tight text-[#1e293b]">Dayflow</span>
          </div>
          <div className="flex items-center gap-8">
            <button onClick={onSignIn} className="text-sm font-semibold text-gray-600 hover:text-gray-900 transition-colors">Sign In</button>
            <button onClick={onGetStarted} className="bg-[#2eb09c] hover:bg-[#269a88] text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-emerald-100">
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-[#e8f6f3] text-[#2eb09c] px-4 py-1.5 rounded-full text-sm font-semibold mb-8 border border-[#d1f0e9]">
            <span>⚡</span>
            <span>Streamline your HR operations</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-black text-[#1e293b] mb-6 tracking-tight leading-tight">
            Modern HR <br />
            Management <br />
            <span className="text-[#2eb09c]">Made Simple</span>
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            Dayflow brings all your HR operations into one unified platform. From employee onboarding to payroll processing, manage everything effortlessly.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={onGetStarted} className="w-full sm:w-auto bg-[#2eb09c] hover:bg-[#269a88] text-white px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-xl shadow-emerald-100 flex items-center justify-center gap-2">
              Start Free Trial <span>→</span>
            </button>
            <button className="w-full sm:w-auto bg-white border border-gray-200 text-gray-700 px-8 py-4 rounded-xl text-lg font-bold hover:bg-gray-50 transition-all">
              View Demo
            </button>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="px-6 pb-32">
        <div className="max-w-5xl mx-auto bg-[#f8fafc] p-4 rounded-3xl border border-gray-100 shadow-2xl">
          <div className="bg-white rounded-2xl p-8 border border-gray-100">
             <div className="flex items-center gap-2 mb-8">
               <div className="w-3 h-3 rounded-full bg-red-400"></div>
               <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
               <div className="w-3 h-3 rounded-full bg-green-400"></div>
             </div>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { label: 'Total Employees', value: '156', color: 'text-[#1e293b]' },
                  { label: 'Present Today', value: '142', color: 'text-[#2eb09c]' },
                  { label: 'Pending Leaves', value: '12', color: 'text-orange-500' },
                  { label: 'Payroll', value: '$485K', color: 'text-[#2eb09c]' }
                ].map((stat, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <p className="text-xs font-medium text-gray-400 mb-1">{stat.label}</p>
                    <p className={`text-3xl font-black ${stat.color}`}>{stat.value}</p>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-[#f8fafc] py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black text-[#1e293b] mb-4 tracking-tight">Everything you need to manage HR</h2>
            <p className="text-gray-500 max-w-xl mx-auto">A comprehensive suite of tools designed to simplify your human resource operations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Employee Management',
                desc: 'Complete employee profiles with onboarding workflows and document management.',
                icon: '👥'
              },
              {
                title: 'Attendance Tracking',
                desc: 'Real-time check-in/out system with automated attendance reports.',
                icon: '⏰'
              },
              {
                title: 'Leave Management',
                desc: 'Streamlined leave requests with approval workflows and balance tracking.',
                icon: '📅'
              },
              {
                title: 'Payroll Processing',
                desc: 'Automated salary calculations with customizable allowances and deductions.',
                icon: '💰'
              },
              {
                title: 'Role-Based Access',
                desc: 'Secure access control with admin and employee permission levels.',
                icon: '🛡️'
              },
              {
                title: 'Analytics & Reports',
                desc: 'Comprehensive insights into workforce metrics and trends.',
                icon: '📊'
              }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-[#e8f6f3] rounded-2xl flex items-center justify-center text-2xl mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-[#1e293b] mb-3">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto">
           <div className="bg-gradient-to-br from-[#1e293b] to-[#1e3a40] rounded-[40px] p-16 text-center text-white relative overflow-hidden">
              <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Ready to transform your HR operations?</h2>
                <p className="text-blue-100/70 max-w-xl mx-auto mb-10 text-lg">Join thousands of companies that trust Dayflow to manage their workforce efficiently.</p>
                <button onClick={onGetStarted} className="bg-[#2eb09c] hover:bg-[#269a88] text-white px-10 py-4 rounded-2xl text-lg font-bold transition-all shadow-xl shadow-black/20">
                  Get Started for Free →
                </button>
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[100px] rounded-full"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full"></div>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#1e293b] rounded flex items-center justify-center text-white font-bold">D</div>
            <span className="font-bold text-[#1e293b]">Dayflow</span>
          </div>
          <p className="text-sm text-gray-400">© 2024 Dayflow. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
