'use client'

import { useState } from 'react'
import { ArrowRight, Zap, Shield, Video, Lock, Fingerprint, Building2, Clock, LogIn, Mail, Globe, Bell, Plus, Search, Link2, X, Eye, EyeOff } from 'lucide-react'
import { useApp } from '@/components/AppProvider'

export default function HomePage() {
  const { setCurrentPage } = useApp()
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [loginTab, setLoginTab] = useState<'applicant' | 'admin' | 'department'>('applicant')
  const [adminUsername, setAdminUsername] = useState('')
  const [adminPassword, setAdminPassword] = useState('')
  const [adminShowPassword, setAdminShowPassword] = useState(false)
  const [departmentUsername, setDepartmentUsername] = useState('')
  const [departmentPassword, setDepartmentPassword] = useState('')
  const [departmentShowPassword, setDepartmentShowPassword] = useState(false)
  const programs = [
    {
      icon: Building2,
      name: 'Basic Road Safety & First Aid',
      audience: 'For Driving Licence',
      fee: '₹300',
      duration: '3 hrs',
      color: '#C41E3A',
    },
    {
      icon: Building2,
      name: 'Professional First Aid',
      audience: 'Industries, Hotels, Corporate',
      fee: '₹1500',
      duration: '8 hrs',
      color: '#2563EB',
    },
    {
      icon: Building2,
      name: 'CPR Training',
      audience: 'General Public',
      fee: '₹500',
      duration: '4 hrs',
      color: '#059669',
    },
    {
      icon: Building2,
      name: 'First Aid for Schools',
      audience: 'Drivers, Conductors, Security',
      fee: '₹800',
      duration: '6 hrs',
      color: '#EA580C',
    },
  ]

  const fraudFeatures = [
    {
      icon: Shield,
      title: 'Cryptographic Certificate',
      description: 'SHA-256 hash signed server-side. No template exists to steal or Photoshop. Generated live with candidate photo pixel-embedded.',
      color: 'blue',
    },
    {
      icon: Video,
      title: 'AI Proctored Assessment',
      description: 'Webcam monitors throughout the test. Face-detection flags absence or impersonation. No passing without confirmed physical presence.',
      color: 'purple',
    },
    {
      icon: Lock,
      title: 'Video Lock Technology',
      description: 'Training videos cannot be skipped or fast-forwarded. Assessment only unlocks after 100% completion confirmed server-side.',
      color: 'red',
    },
    {
      icon: Fingerprint,
      title: 'Biometric Registration',
      description: 'Live face captured and hashed at registration. Cryptographically bound to the certificate — cannot be reassigned.',
      color: 'emerald',
    },
    {
      icon: Link2,
      title: 'Immutable Audit Trail',
      description: 'Every action logged to a tamper-evident ledger in real time. Downloads, logins, and attempts all tracked with IP and device fingerprint.',
      color: 'orange',
    },
    {
      icon: Search,
      title: 'Live QR Verification',
      description: 'Any certificate QR scan hits the live database. Photo + hash verified instantly. Forgeries are flagged automatically.',
      color: 'sky',
    },
  ]

  const colorMap = {
    blue: { bg: 'bg-blue-50', text: 'text-blue-600' },
    purple: { bg: 'bg-purple-50', text: 'text-purple-600' },
    red: { bg: 'bg-red-50', text: 'text-red-600' },
    emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600' },
    orange: { bg: 'bg-orange-50', text: 'text-orange-600' },
    sky: { bg: 'bg-sky-50', text: 'text-sky-600' },
  }

  return (
    <div className="min-h-screen bg-[#F4F5FA]">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-[#E2E5ED] shadow-sm h-16 px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[#C41E3A] rounded-lg flex items-center justify-center">
            <Plus className="w-5 h-5 text-white stroke-[3]" />
          </div>
          <div>
            <p className="text-sm font-bold text-[#0F172A]">Indian Red Cross Society</p>
            <p className="text-xs text-[#64748B]">Haryana State Branch — Portal 2.0</p>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <button className="text-sm font-medium text-[#64748B] hover:text-[#0F172A] transition-colors">
            Home
          </button>
          <button className="text-sm font-medium text-[#64748B] hover:text-[#0F172A] transition-colors">
            Verify Certificate
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setShowLoginModal(true)
              setLoginTab('applicant')
            }}
            className="h-11 px-6 rounded-lg font-semibold text-sm border-2 border-[#C41E3A] text-[#C41E3A] hover:bg-[#C41E3A] hover:text-white transition-all flex items-center gap-2"
          >
            <LogIn className="w-4 h-4" />
            Sign In
          </button>
          <button
            onClick={() => setCurrentPage('register')}
            className="h-11 px-6 rounded-lg font-semibold text-sm bg-[#C41E3A] hover:bg-[#A01830] text-white transition-all flex items-center gap-2"
          >
            Register
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1A2B5E] via-[#1e3570] to-[#0f1a3d] py-20 px-8">
        {/* Grid pattern background */}
        <div
          className="absolute inset-0 opacity-6"
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        <div className="relative max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex-1 pr-12">
            {/* Badge */}
            <div className="inline-flex bg-white/10 text-white border border-white/20 rounded-full px-4 py-1.5 text-xs font-semibold gap-2 items-center mb-6">
              <Zap className="w-3 h-3" />
              Advanced Security
            </div>

            {/* Main heading */}
            <h1 className="text-5xl font-bold text-white mb-2">
              Fraud-Proof Training Portal
            </h1>
            <p className="text-[#D4A017] text-3xl font-bold mb-4">
              for Road Safety Certification
            </p>

            <p className="text-white/70 text-base max-w-xl mb-8">
              Enterprise-grade anti-fraud system with biometric verification, AI proctoring, and cryptographic certificates. 2.4 Lakh+ certified with zero forged certificates.
            </p>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setCurrentPage('register')}
                className="bg-[#C41E3A] hover:bg-[#A01830] text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Register Now <ArrowRight className="w-4 h-4 inline ml-2" />
              </button>
              <button className="h-11 px-6 rounded-lg font-semibold text-sm border border-white/30 text-white hover:bg-white/10 transition-all">
                Verify Certificate
              </button>
            </div>
          </div>

          {/* Floating stat cards */}
          <div className="relative w-64 h-80">
            <div className="absolute right-0 top-0 bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 w-48">
              <p className="text-2xl font-bold text-white">2.4L+</p>
              <p className="text-xs text-white/70">Certified Professionals</p>
            </div>
            <div className="absolute right-12 top-32 bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 w-48">
              <p className="text-2xl font-bold text-[#22C55E]">0</p>
              <p className="text-xs text-white/70">Forged Certificates</p>
            </div>
            <div className="absolute right-0 bottom-0 bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 w-48">
              <p className="text-2xl font-bold text-[#FCD34D]">99.2%</p>
              <p className="text-xs text-white/70">Verification Accuracy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Anti-Fraud Section */}
      <section className="py-16 px-8 bg-[#F4F5FA]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-[#C41E3A] uppercase tracking-wider mb-2">
              Security Architecture
            </p>
            <h2 className="text-3xl font-bold text-[#0F172A] mb-4">
              6-Layer Anti-Fraud System
            </h2>
            <p className="text-[#64748B] text-base max-w-2xl mx-auto">
              Enterprise-grade fraud detection powered by biometric verification, AI monitoring, and cryptographic verification
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {fraudFeatures.map((feature, idx) => {
              const Icon = feature.icon
              const colors = colorMap[feature.color as keyof typeof colorMap] || colorMap.blue
              return (
                <div key={idx} className="bg-white rounded-xl border border-[#E2E5ED] p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className={`${colors.bg} ${colors.text} w-10 h-10 rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#0F172A] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-16 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-[#0F172A] mb-2">
              Training Programs
            </h2>
            <p className="text-[#64748B]">
              Choose from our comprehensive suite of certified training programs
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {programs.map((program, idx) => {
              const Icon = program.icon
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl border-l-4 p-6 border border-[#E2E5ED]"
                  style={{ borderLeftColor: program.color }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                        style={{ backgroundColor: `${program.color}20` }}
                      >
                        <Icon className="w-5 h-5" style={{ color: program.color }} />
                      </div>
                      <h3 className="text-sm font-bold text-[#0F172A]">
                        {program.name}
                      </h3>
                      <p className="text-xs text-[#64748B] mt-1">
                        {program.audience}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-[#FDF8EC] text-[#92400E] font-semibold text-xs px-2 py-1 rounded">
                      {program.fee}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-[#64748B]">
                      <Clock className="w-3 h-3" />
                      {program.duration}
                    </span>
                  </div>

                  <button
                    onClick={() => setCurrentPage('register')}
                    className="w-full h-10 rounded-lg font-semibold text-sm bg-[#C41E3A] hover:bg-[#A01830] text-white transition-all flex items-center justify-center gap-2"
                  >
                    Enroll Now
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#E2E5ED]">
              <div>
                <h2 className="text-2xl font-bold text-[#0F172A]">Login</h2>
                <p className="text-sm text-[#64748B]">Indian Red Cross Society Portal</p>
              </div>
              <button
                onClick={() => setShowLoginModal(false)}
                className="p-2 hover:bg-[#F4F5FA] rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-[#0F172A]" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-[#E2E5ED]">
              {(['applicant', 'admin', 'department'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setLoginTab(tab)}
                  className={`flex-1 py-3 px-4 font-semibold text-sm transition-colors border-b-2 ${
                    loginTab === tab
                      ? 'border-[#C41E3A] text-[#C41E3A]'
                      : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="p-6">
              {loginTab === 'applicant' && (
                <div className="space-y-4">
                  <p className="text-sm text-[#64748B] mb-4">Sign in with your registration details</p>
                  <button
                    onClick={() => {
                      setShowLoginModal(false)
                      setCurrentPage('login')
                    }}
                    className="w-full py-3 bg-[#C41E3A] hover:bg-[#A01830] text-white rounded-lg font-semibold transition-colors"
                  >
                    Go to Applicant Login
                  </button>
                </div>
              )}

              {loginTab === 'admin' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#0F172A] mb-2">Admin ID</label>
                    <input
                      type="text"
                      value={adminUsername}
                      onChange={e => setAdminUsername(e.target.value)}
                      placeholder="Enter admin ID"
                      className="w-full px-4 py-2 border border-[#E2E5ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0F172A] mb-2">Password</label>
                    <div className="relative">
                      <input
                        type={adminShowPassword ? 'text' : 'password'}
                        value={adminPassword}
                        onChange={e => setAdminPassword(e.target.value)}
                        placeholder="Enter password"
                        className="w-full px-4 py-2 border border-[#E2E5ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
                      />
                      <button
                        onClick={() => setAdminShowPassword(!adminShowPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                      >
                        {adminShowPassword ? <EyeOff className="w-4 h-4 text-[#64748B]" /> : <Eye className="w-4 h-4 text-[#64748B]" />}
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      if (adminUsername && adminPassword) {
                        setShowLoginModal(false)
                        setCurrentPage('admin-dashboard')
                      }
                    }}
                    className="w-full py-3 bg-[#C41E3A] hover:bg-[#A01830] text-white rounded-lg font-semibold transition-colors disabled:opacity-50"
                    disabled={!adminUsername || !adminPassword}
                  >
                    Admin Login
                  </button>
                  <p className="text-xs text-[#64748B] text-center">Demo credentials: admin / password123</p>
                </div>
              )}

              {loginTab === 'department' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#0F172A] mb-2">Department ID</label>
                    <input
                      type="text"
                      value={departmentUsername}
                      onChange={e => setDepartmentUsername(e.target.value)}
                      placeholder="Enter department ID"
                      className="w-full px-4 py-2 border border-[#E2E5ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0F172A] mb-2">Password</label>
                    <div className="relative">
                      <input
                        type={departmentShowPassword ? 'text' : 'password'}
                        value={departmentPassword}
                        onChange={e => setDepartmentPassword(e.target.value)}
                        placeholder="Enter password"
                        className="w-full px-4 py-2 border border-[#E2E5ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
                      />
                      <button
                        onClick={() => setDepartmentShowPassword(!departmentShowPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                      >
                        {departmentShowPassword ? <EyeOff className="w-4 h-4 text-[#64748B]" /> : <Eye className="w-4 h-4 text-[#64748B]" />}
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      if (departmentUsername && departmentPassword) {
                        setShowLoginModal(false)
                        setCurrentPage('department-dashboard')
                      }
                    }}
                    className="w-full py-3 bg-[#C41E3A] hover:bg-[#A01830] text-white rounded-lg font-semibold transition-colors disabled:opacity-50"
                    disabled={!departmentUsername || !departmentPassword}
                  >
                    Department Login
                  </button>
                  <p className="text-xs text-[#64748B] text-center">Demo credentials: dept / password123</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#1A2B5E] text-white/70 py-8 px-8 text-sm">
        <div className="max-w-6xl mx-auto grid grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-[#C41E3A] rounded-lg flex items-center justify-center">
                <Plus className="w-4 h-4 text-white stroke-[3]" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Indian Red Cross Society</p>
                <p className="text-[10px]">Haryana State Branch</p>
              </div>
            </div>
            <p className="text-xs">
              Red Cross Bhawan, Madhya Marg, Sector-16A, Chandigarh 160016
            </p>
          </div>

          <div>
            <p className="font-semibold text-white mb-2">Contact Us</p>
            <p className="text-xs mb-1">Helpdesk: +91-7696438770</p>
            <p className="text-xs">Email: helpdesredcross@gmail.com</p>
          </div>

          <div className="text-right">
            <p className="font-semibold text-white mb-3">Our Social Networks</p>
            <div className="flex justify-end gap-3">
              <button className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center">
                <Globe className="w-4 h-4" />
              </button>
              <button className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center">
                <Mail className="w-4 h-4" />
              </button>
              <button className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center">
                <Bell className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
