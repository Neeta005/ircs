'use client'

import { useState, useRef } from 'react'
import { useApp } from '@/components/AppProvider'
import { User, BookOpen, ClipboardList, Award, CreditCard, Bell, Settings, LogOut, Check, Lock, Play, Activity, ShieldCheck, AlertTriangle, CheckCircle2, Info, FileText, Download, QrCode } from 'lucide-react'


export default function DashboardPage() {
  const { setCurrentPage } = useApp()
  const [activeTab, setActiveTab] = useState('profile')
  const [videoProgress, setVideoProgress] = useState(75)
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null)

  const navItems = [
    { id: 'profile', label: 'My Profile', icon: User, completed: false },
    { id: 'training', label: 'Training', icon: BookOpen, completed: false },
    { id: 'assessment', label: 'Assessment', icon: ClipboardList, completed: false, locked: true },
    { id: 'certificate', label: 'Certificate', icon: Award, completed: false, locked: true },
    { id: 'payments', label: 'Payment History', icon: CreditCard, completed: false },
  ]

  return (
    <div className="min-h-screen bg-[#F4F5FA] flex">
      {/* Sidebar */}
      <div className="w-56 bg-[#1A2B5E] min-h-screen flex flex-col fixed left-0 top-0">
        {/* Top Section */}
        <div className="p-5 border-b border-white/10">
          {capturedPhoto ? (
            <img
              src={capturedPhoto}
              alt="Profile"
              className="w-14 h-14 rounded-full object-cover border-3 border-white/20 shadow-lg mb-3"
            />
          ) : (
            <div className="w-14 h-14 bg-[#C41E3A] rounded-full flex items-center justify-center mb-3">
              <User className="w-6 h-6 text-white" />
            </div>
          )}

          <p className="text-sm font-semibold text-white">Prathmesh Khedekar</p>
          <p className="text-xs text-white/50">Reg: 2002653033</p>

          <div className="mt-2 inline-flex bg-[#1A7A4A]/30 text-emerald-300 text-xs px-2 py-0.5 rounded-full items-center gap-1">
            <ShieldCheck className="w-3 h-3" />
            Verified
          </div>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 py-4">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            return (
              <button
                key={item.id}
                onClick={() => !item.locked && setActiveTab(item.id)}
                disabled={item.locked}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm cursor-pointer transition-all ${
                  isActive
                    ? 'bg-white/10 text-white border-l-2 border-[#C41E3A] font-medium'
                    : item.locked
                    ? 'text-white/30 cursor-not-allowed'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="flex-1">{item.label}</span>
                {item.completed && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
                {item.locked && <Lock className="w-3 h-3" />}
              </button>
            )
          })}
        </nav>

        {/* Divider */}
        <div className="border-t border-white/10 mx-4" />

        {/* System Status */}
        <div className="p-4">
          <p className="text-[10px] font-semibold text-white/30 tracking-widest mb-3">SYSTEM STATUS</p>
          <div className="space-y-2 text-xs">
            {[
              { label: 'Session Active', status: true },
              { label: 'Face Auth', status: true },
              { label: 'IP Trusted', status: true },
              { label: 'Audit Logging', status: true },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <Activity className="w-3 h-3 text-white/60" />
                <span className="text-white/60">{item.label}</span>
                <span className={`ml-auto text-lg ${item.status ? 'text-emerald-400' : 'text-red-400'}`}>●</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Logout */}
        <div className="p-4 border-t border-white/10">
          <button
            onClick={() => setCurrentPage('home')}
            className="w-full flex items-center justify-center gap-2 h-10 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors text-sm font-semibold"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-56 w-[calc(100%-14rem)] min-h-screen flex flex-col">
        {/* Top Bar */}
        <div className="bg-white border-b border-[#E2E5ED] h-14 px-6 flex items-center justify-between sticky top-0">
          <h2 className="text-base font-semibold text-[#0F172A]">
            {navItems.find(item => item.id === activeTab)?.label || 'Dashboard'}
          </h2>

          <div className="flex items-center gap-4">
            <button className="relative">
              <Bell className="w-5 h-5 text-[#64748B] hover:text-[#0F172A]" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#DC2626] rounded-full" />
            </button>
            <button className="text-[#64748B] hover:text-[#0F172A]">
              <Settings className="w-5 h-5" />
            </button>
            {capturedPhoto ? (
              <img src={capturedPhoto} alt="Avatar" className="w-8 h-8 rounded-full object-cover border border-[#E2E5ED]" />
            ) : (
              <div className="w-8 h-8 bg-[#C41E3A] rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-6">
          {activeTab === 'profile' && <ProfileTab capturedPhoto={capturedPhoto} />}
          {activeTab === 'training' && <TrainingTab videoProgress={videoProgress} setVideoProgress={setVideoProgress} />}
          {activeTab === 'assessment' && <AssessmentTab />}
          {activeTab === 'certificate' && <CertificateTab />}
          {activeTab === 'payments' && <PaymentsTab />}
        </div>
      </div>
    </div>
  )
}

function ProfileTab({ capturedPhoto }: any) {
  const demoData = {
    name: 'Prathmesh Khedekar',
    father: 'Suresh Prabhakar Khedekar',
    dob: '10/06/1999',
    blood: 'B+',
    mobile: '9876543210',
    email: 'prathmesh@email.com',
    address: 'Room No 210, Pundlik Apt, Thane',
  }

  return (
    <div className="grid grid-cols-2 gap-6">
      {/* Personal Details */}
      <div className="bg-white rounded-xl border border-[#E2E5ED] p-6">
        <h3 className="font-semibold text-[#0F172A] mb-4">Personal Details</h3>

        <div className="space-y-0">
          {[
            { label: 'Full Name', value: demoData.name },
            { label: "Father's Name", value: demoData.father },
            { label: 'Date of Birth', value: demoData.dob },
            { label: 'Blood Group', value: demoData.blood },
            { label: 'Mobile', value: demoData.mobile },
            { label: 'Email', value: demoData.email },
            { label: 'Address', value: demoData.address },
          ].map((item, idx) => (
            <div
              key={idx}
              className={`py-3 px-4 flex justify-between text-sm ${idx % 2 === 0 ? 'bg-[#F8F9FB]' : 'bg-white'} border-b border-[#E2E5ED] last:border-b-0`}
            >
              <span className="text-[#64748B] text-xs">{item.label}</span>
              <span className="font-medium text-[#0F172A]">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Registration Info */}
      <div className="bg-white rounded-xl border border-[#E2E5ED] p-6">
        <h3 className="font-semibold text-[#0F172A] mb-4">Registration</h3>

        {capturedPhoto && (
          <img
            src={capturedPhoto}
            alt="Profile"
            className="w-20 h-24 object-cover rounded-lg border-2 border-[#E2E5ED] mb-4 shadow-sm"
          />
        )}

        <div className="space-y-0">
          {[
            { label: 'Registration No.', value: '2002653033' },
            { label: 'Training Program', value: 'Basic Road Safety & First Aid' },
            { label: 'Training Centre', value: 'Ambala City' },
            { label: 'Training Date', value: '15/05/2026' },
            { label: 'Mode', value: 'Online' },
            { label: 'Payment Status', value: 'Paid', badge: true },
            { label: 'Biometric', value: 'Bound', icon: ShieldCheck },
          ].map((item, idx) => (
            <div
              key={idx}
              className={`py-3 px-4 flex justify-between items-center text-sm ${idx % 2 === 0 ? 'bg-[#F8F9FB]' : 'bg-white'} border-b border-[#E2E5ED] last:border-b-0`}
            >
              <span className="text-[#64748B] text-xs">{item.label}</span>
              <div className="flex items-center gap-2">
                {item.icon && <ShieldCheck className="w-3 h-3 text-[#1A7A4A]" />}
                {item.badge ? (
                  <span className="bg-[#EAF7F0] text-[#1A7A4A] text-xs px-2 py-0.5 rounded-full font-semibold">
                    {item.value}
                  </span>
                ) : (
                  <span className="font-medium text-[#0F172A]">{item.value}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function TrainingTab({ videoProgress, setVideoProgress }: any) {
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const handlePlayClick = () => {
    setIsPlaying(!isPlaying)
    if (videoRef.current) {
      if (!isPlaying) {
        videoRef.current.play()
        // Simulate video progress
        const interval = setInterval(() => {
          setVideoProgress((prev: number) => {
            if (prev >= 100) {
              clearInterval(interval)
              setIsPlaying(false)
              return 100
            }
            return prev + 5
          })
        }, 3000)
      } else {
        videoRef.current.pause()
      }
    }
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Prevent seeking - show alert
    e.preventDefault()
    alert('Video seek is locked to prevent cheating. You must watch the entire video.')
  }

  return (
    <div className="space-y-6">
      {/* Video Player */}
      <div className="bg-white rounded-xl border border-[#E2E5ED] overflow-hidden">
        <div className="bg-[#0F172A] aspect-video flex items-center justify-center relative group">
          {/* Actual Video */}
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            onEnded={() => setIsPlaying(false)}
          >
            <source src="https://commondatastorage.googleapis.com/gtv-videos-library/sample/BigBuckBunny.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {!isPlaying && (
            <>
              <BookOpen className="absolute w-12 h-12 text-white/20" />
              <button
                onClick={handlePlayClick}
                className="absolute w-16 h-16 bg-[#C41E3A] hover:bg-[#A01830] rounded-full flex items-center justify-center shadow-xl transition-all z-10"
              >
                <Play className="w-6 h-6 text-white ml-1" />
              </button>
            </>
          )}

          {/* Overlay Info */}
          <div className="absolute inset-0 pointer-events-none">
            <p className="absolute bottom-4 left-4 text-white text-sm font-semibold">Chapter 1: Road Safety Fundamentals</p>
            <p className="absolute bottom-4 right-4 text-white/50 text-xs">Chapter 1 of 4 • {videoProgress}%</p>
          </div>

          {/* Progress Bar */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent pb-4 px-4 pt-8">
            <input
              type="range"
              min="0"
              max="100"
              value={videoProgress}
              onChange={handleSeek}
              className="w-full h-1.5 bg-white/20 rounded-full cursor-not-allowed appearance-none opacity-50"
              style={{
                background: `linear-gradient(to right, #C41E3A 0%, #C41E3A ${videoProgress}%, rgba(255,255,255,0.2) ${videoProgress}%, rgba(255,255,255,0.2) 100%)`
              }}
              disabled
            />
            <div className="flex items-center justify-between mt-2 text-xs text-white/60">
              <span>{videoProgress}%</span>
              <div className="flex items-center gap-1">
                <Lock className="w-3 h-3" />
                <span>Seek locked</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chapters */}
      <div className="grid grid-cols-2 gap-4">
        {[
          { num: 1, name: 'Road Safety Fundamentals', duration: '1h 15m', status: 'active', icon: Play },
          { num: 2, name: 'First Aid Basics', duration: '1h 30m', status: 'locked', icon: Lock },
          { num: 3, name: 'Emergency Response', duration: '1h 20m', status: 'locked', icon: Lock },
          { num: 4, name: 'Practical Scenarios', duration: '2h', status: 'locked', icon: Lock },
        ].map((chapter) => {
          const Icon = chapter.icon
          return (
            <div
              key={chapter.num}
              className="bg-white border rounded-xl p-4 flex items-center gap-4"
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  chapter.status === 'locked'
                    ? 'bg-[#E2E5ED] text-[#64748B]'
                    : 'bg-[#C41E3A] text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#0F172A] truncate">{chapter.name}</p>
                <p className="text-xs text-[#64748B]">{chapter.duration}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Completion Message */}
      <div className="bg-[#EAF7F0] border border-[#1A7A4A]/30 rounded-xl p-4 flex gap-3">
        <CheckCircle2 className="w-5 h-5 text-[#1A7A4A] flex-shrink-0" />
        <div>
          <p className="text-sm font-semibold text-[#1A7A4A]">75% Complete</p>
          <p className="text-xs text-[#1A7A4A] mt-1">Continue watching to unlock the assessment. You need 100% completion to proceed.</p>
        </div>
      </div>
    </div>
  )
}

function AssessmentTab() {
  return (
    <div className="max-w-2xl">
      <div className="bg-white rounded-xl border border-[#E2E5ED] p-8">
        <div className="text-center">
          <Lock className="w-16 h-16 text-[#E2E5ED] mx-auto mb-4" />
          <h3 className="text-xl font-bold text-[#0F172A] mb-2">Assessment Locked</h3>
          <p className="text-[#64748B] mb-6">
            Complete all training chapters (100%) to unlock the proctored assessment
          </p>

          <div className="bg-[#FDF8EC] rounded-lg p-4 mb-6 text-left">
            <p className="text-sm font-semibold text-[#92400E] mb-3">Requirements:</p>
            <ul className="space-y-2 text-sm text-[#92400E]">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4" />
                Watch all 4 training chapters (currently 75% complete)
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4" />
                Pass proctored assessment with webcam monitoring
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4" />
                Score minimum 60% to pass
              </li>
            </ul>
          </div>

          <div className="bg-[#EEF1FA] rounded-lg p-4 border border-[#1A2B5E]/20">
            <p className="text-xs text-[#1A2B5E] flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Assessment requires active webcam, stable internet, and quiet environment
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function CertificateTab() {
  return (
    <div className="max-w-2xl">
      <div className="bg-white rounded-xl border border-[#E2E5ED] p-8">
        <div className="text-center">
          <Award className="w-16 h-16 text-[#E2E5ED] mx-auto mb-4" />
          <h3 className="text-xl font-bold text-[#0F172A] mb-2">Certificate Locked</h3>
          <p className="text-[#64748B] mb-6">
            Your certificate will be generated after passing the assessment
          </p>

          <div className="space-y-3">
            <div className="flex items-center gap-3 text-left">
              <div className="w-8 h-8 rounded-full bg-[#C41E3A] text-white flex items-center justify-center flex-shrink-0 text-sm font-bold">
                1
              </div>
              <div>
                <p className="text-sm font-medium text-[#0F172A]">Complete training (75%)</p>
                <p className="text-xs text-[#64748B]">Watch all chapters</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-left">
              <div className="w-8 h-8 rounded-full bg-[#E2E5ED] text-[#64748B] flex items-center justify-center flex-shrink-0 text-sm font-bold">
                2
              </div>
              <div>
                <p className="text-sm font-medium text-[#0F172A]">Pass assessment</p>
                <p className="text-xs text-[#64748B]">Score 60% or higher</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-left">
              <div className="w-8 h-8 rounded-full bg-[#E2E5ED] text-[#64748B] flex items-center justify-center flex-shrink-0 text-sm font-bold">
                3
              </div>
              <div>
                <p className="text-sm font-medium text-[#0F172A]">Download certificate</p>
                <p className="text-xs text-[#64748B]">Cryptographically signed & QR verified</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PaymentsTab() {
  return (
    <div className="bg-white rounded-xl border border-[#E2E5ED] overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b border-[#E2E5ED] bg-[#F4F5FA]">
            <th className="px-6 py-3 text-left text-xs font-semibold text-[#0F172A]">Date</th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-[#0F172A]">Program</th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-[#0F172A]">Amount</th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-[#0F172A]">Transaction ID</th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-[#0F172A]">Status</th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-[#0F172A]">Receipt</th>
          </tr>
        </thead>
        <tbody>
          {[
            {
              date: '11/05/2026',
              program: 'Basic Road Safety & First Aid',
              amount: '₹300',
              txn: 'TXN1715425600000',
              status: 'Success',
            },
          ].map((payment, idx) => (
            <tr key={idx} className="border-b border-[#E2E5ED] hover:bg-[#F8F9FB]">
              <td className="px-6 py-4 text-sm text-[#0F172A]">{payment.date}</td>
              <td className="px-6 py-4 text-sm text-[#0F172A]">{payment.program}</td>
              <td className="px-6 py-4 text-sm font-semibold text-[#0F172A]">{payment.amount}</td>
              <td className="px-6 py-4 text-sm font-mono text-[#64748B]">{payment.txn}</td>
              <td className="px-6 py-4">
                <span className="inline-flex items-center gap-1 bg-[#EAF7F0] text-[#1A7A4A] px-2 py-1 rounded-full text-xs font-semibold">
                  <Check className="w-3 h-3" />
                  {payment.status}
                </span>
              </td>
              <td className="px-6 py-4">
                <button className="text-[#C41E3A] hover:text-[#A01830] flex items-center gap-1 text-sm">
                  <Download className="w-4 h-4" />
                  Download
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
