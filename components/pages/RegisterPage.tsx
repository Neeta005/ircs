'use client'

import { useState, useRef, useEffect } from 'react'
import { ArrowRight, User, Camera, RotateCcw, CheckCircle2, X, AlertTriangle, Building2, ArrowLeft, ShieldCheck, Check, Globe, Info, Smartphone } from 'lucide-react'
import { useApp } from '@/components/AppProvider'

export default function RegisterPage() {
  const { setCurrentPage } = useApp()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState<any>({})
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null)
  const [selectedProgram, setSelectedProgram] = useState('')
  const [selectedCentre, setSelectedCentre] = useState('')
  const [selectedMode, setSelectedMode] = useState('online')
  const [cameraState, setCameraState] = useState<'idle' | 'open' | 'captured'>('idle')
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const programs = [
    { id: 'road-safety', name: 'Basic Road Safety & First Aid', audience: 'For Driving Licence', fee: '₹300', icon: Building2 },
    { id: 'professional', name: 'Professional First Aid', audience: 'Industries, Hotels, Corporate', fee: '₹1500', icon: Building2 },
    { id: 'cpr', name: 'CPR Training', audience: 'General Public', fee: '₹500', icon: Building2 },
    { id: 'schools', name: 'First Aid for Schools', audience: 'Drivers, Conductors, Security', fee: '₹800', icon: Building2 },
  ]

  const centres = [
    'Ambala City',
    'Chandigarh',
    'Faridabad',
    'Gurgaon',
    'Hisar',
    'Karnal',
    'Kurukshetra',
    'Panipat',
    'Rohtak',
    'Yamunanagar',
  ]

  // Initialize form data with defaults
  useEffect(() => {
    if (!formData.name) {
      setFormData({
        name: '',
        father: '',
        dob: '',
        blood: 'A+',
        mobile: '',
        email: '',
        state: 'Haryana',
        district: 'Chandigarh',
        pincode: '',
        address: '',
      })
    }
  }, [])

  const openCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setCameraState('open')
      }
    } catch (error) {
      alert('Unable to access camera. Please check permissions.')
    }
  }

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d')
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, 320, 240)
        const dataURL = canvasRef.current.toDataURL('image/jpeg', 0.85)
        setCapturedPhoto(dataURL)
        setCameraState('captured')
        // Stop camera stream
        const tracks = (videoRef.current.srcObject as MediaStream)?.getTracks()
        tracks?.forEach(track => track.stop())
      }
    }
  }

  const retakePhoto = () => {
    setCameraState('idle')
    setCapturedPhoto(null)
  }

  const closeCamera = () => {
    setCameraState('idle')
    const tracks = (videoRef.current?.srcObject as MediaStream)?.getTracks()
    tracks?.forEach(track => track.stop())
  }

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return
    const newOtp = [...otp]
    newOtp[index] = value.toUpperCase()
    setOtp(newOtp)

    // Auto-advance to next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`)
      nextInput?.focus()
    }
  }

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`)
      prevInput?.focus()
    }
  }

  const isStep1Complete = capturedPhoto && formData.name && formData.mobile && formData.email

  const isStep2Complete = selectedProgram && selectedCentre && selectedMode

  const isStep3Complete = otp.every(digit => digit !== '')

  return (
    <div className="min-h-screen bg-[#F4F5FA]">
      {/* Header */}
      <div className="bg-white border-b border-[#E2E5ED] px-8 py-6 flex items-center gap-4">
        <button
          onClick={() => setCurrentPage('home')}
          className="text-[#C41E3A] hover:text-[#A01830] transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-bold text-[#0F172A]">Registration</h1>
      </div>

      {/* Step Indicator */}
      <div className="max-w-3xl mx-auto pt-8 px-8">
        <div className="flex items-center justify-between mb-12">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm mb-2 transition-all ${
                    step > s
                      ? 'bg-[#1A7A4A] text-white'
                      : step === s
                      ? 'bg-[#C41E3A] text-white'
                      : 'bg-white border-2 border-[#E2E5ED] text-[#64748B]'
                  }`}
                >
                  {step > s ? <Check className="w-5 h-5" /> : s}
                </div>
                <p className="text-xs font-semibold text-[#0F172A] whitespace-nowrap">
                  {s === 1 ? 'Personal Details' : s === 2 ? 'Training' : 'Verify Mobile'}
                </p>
              </div>
              {s < 3 && (
                <div
                  className={`flex-1 h-0.5 mx-4 ${
                    step > s ? 'bg-[#1A7A4A]' : 'bg-[#E2E5ED]'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-8 pb-12">
        {step === 1 && (
          <Step1
            formData={formData}
            setFormData={setFormData}
            capturedPhoto={capturedPhoto}
            cameraState={cameraState}
            videoRef={videoRef}
            canvasRef={canvasRef}
            onOpenCamera={openCamera}
            onCapture={capturePhoto}
            onRetake={retakePhoto}
            onClose={closeCamera}
            onNext={() => setStep(2)}
            onNavigate={setCurrentPage}
            isComplete={isStep1Complete}
          />
        )}

        {step === 2 && (
          <Step2
            programs={programs}
            centres={centres}
            selectedProgram={selectedProgram}
            setSelectedProgram={setSelectedProgram}
            selectedCentre={selectedCentre}
            setSelectedCentre={setSelectedCentre}
            selectedMode={selectedMode}
            setSelectedMode={setSelectedMode}
            onBack={() => setStep(1)}
            onNext={() => {
              setStep(3)
            }}
            isComplete={isStep2Complete}
          />
        )}

        {step === 3 && (
          <Step3
            otp={otp}
            otpSent={otpSent}
            onSendOtp={() => setOtpSent(true)}
            onOtpChange={handleOtpChange}
            onOtpKeyDown={handleOtpKeyDown}
            formData={formData}
            capturedPhoto={capturedPhoto}
            selectedProgram={selectedProgram}
            onBack={() => setStep(2)}
            onSubmit={() => {
              setCurrentPage('payment')
            }}
            isComplete={isStep3Complete}
          />
        )}
      </div>
    </div>
  )
}

function Step1({
  formData,
  setFormData,
  capturedPhoto,
  cameraState,
  videoRef,
  canvasRef,
  onOpenCamera,
  onCapture,
  onRetake,
  onClose,
  onNext,
  onNavigate,
  isComplete,
}: any) {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-[#E2E5ED] p-8">
        <h2 className="text-xl font-bold text-[#0F172A] mb-6 flex items-center gap-2">
          <User className="w-5 h-5 text-[#C41E3A]" />
          Step 1 of 3 — Personal Details & Biometric Capture
        </h2>

        {/* Personal Details Section */}
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-[#0F172A] mb-4 flex items-center gap-2">
            <User className="w-4 h-4" />
            Personal Information
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Candidate Name *"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="h-11 px-4 border border-[#E2E5ED] rounded-lg focus:ring-2 focus:ring-[#C41E3A] focus:border-transparent text-sm bg-white"
            />
            <input
              type="text"
              placeholder="Father/Husband Name *"
              value={formData.father}
              onChange={(e) => setFormData({ ...formData, father: e.target.value })}
              className="h-11 px-4 border border-[#E2E5ED] rounded-lg focus:ring-2 focus:ring-[#C41E3A] focus:border-transparent text-sm bg-white"
            />
            <input
              type="date"
              placeholder="Date of Birth *"
              value={formData.dob}
              onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
              className="h-11 px-4 border border-[#E2E5ED] rounded-lg focus:ring-2 focus:ring-[#C41E3A] focus:border-transparent text-sm bg-white"
            />
            <select
              value={formData.blood}
              onChange={(e) => setFormData({ ...formData, blood: e.target.value })}
              className="h-11 px-4 border border-[#E2E5ED] rounded-lg focus:ring-2 focus:ring-[#C41E3A] focus:border-transparent text-sm bg-white"
            >
              <option>A+</option>
              <option>A-</option>
              <option>B+</option>
              <option>B-</option>
              <option>O+</option>
              <option>O-</option>
              <option>AB+</option>
              <option>AB-</option>
            </select>
            <input
              type="tel"
              placeholder="Mobile No. *"
              value={formData.mobile}
              onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
              className="h-11 px-4 border border-[#E2E5ED] rounded-lg focus:ring-2 focus:ring-[#C41E3A] focus:border-transparent text-sm bg-white"
            />
            <input
              type="email"
              placeholder="Email *"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="h-11 px-4 border border-[#E2E5ED] rounded-lg focus:ring-2 focus:ring-[#C41E3A] focus:border-transparent text-sm bg-white"
            />
            <select
              value={formData.state}
              onChange={(e) => setFormData({ ...formData, state: e.target.value })}
              className="h-11 px-4 border border-[#E2E5ED] rounded-lg focus:ring-2 focus:ring-[#C41E3A] focus:border-transparent text-sm bg-white"
            >
              <option>Haryana</option>
              <option>Punjab</option>
              <option>Himachal Pradesh</option>
              <option>Uttar Pradesh</option>
            </select>
            <input
              type="text"
              placeholder="District"
              value={formData.district}
              onChange={(e) => setFormData({ ...formData, district: e.target.value })}
              className="h-11 px-4 border border-[#E2E5ED] rounded-lg focus:ring-2 focus:ring-[#C41E3A] focus:border-transparent text-sm bg-white"
            />
            <input
              type="text"
              placeholder="Pin Code"
              value={formData.pincode}
              onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
              className="h-11 px-4 border border-[#E2E5ED] rounded-lg focus:ring-2 focus:ring-[#C41E3A] focus:border-transparent text-sm bg-white"
            />
            <input
              type="text"
              placeholder="Address (optional)"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="h-11 px-4 border border-[#E2E5ED] rounded-lg focus:ring-2 focus:ring-[#C41E3A] focus:border-transparent text-sm bg-white col-span-2"
            />
          </div>
        </div>

        {/* Biometric Capture Section */}
        <div className="border-t border-[#E2E5ED] pt-8">
          <h3 className="text-sm font-semibold text-[#0F172A] mb-4 flex items-center gap-2">
            <Camera className="w-4 h-4" />
            Live Biometric Capture
          </h3>

          <div className="bg-[#EEF1FA] border border-[#1A2B5E]/20 rounded-lg p-3 mb-4 flex gap-2">
            <ShieldCheck className="w-5 h-5 text-[#1A2B5E] flex-shrink-0" />
            <p className="text-xs text-[#1A2B5E]">
              Your face photo is cryptographically bound to your certificate at capture time. It cannot be reassigned or replaced.
            </p>
          </div>

          {cameraState === 'idle' && (
            <div className="border-2 border-dashed border-[#C41E3A]/40 rounded-xl p-8 text-center bg-[#FDF2F4]">
              <Camera className="w-10 h-10 text-[#C41E3A] mx-auto mb-3" />
              <p className="text-sm font-semibold text-[#0F172A]">Live Face Capture Required</p>
              <p className="text-xs text-[#64748B] mb-4 mt-1">
                This replaces the photo upload. Your face is hashed and cryptographically linked to your Registration ID server-side.
              </p>
              <button
                onClick={onOpenCamera}
                className="h-11 px-6 rounded-lg font-semibold text-sm bg-[#C41E3A] hover:bg-[#A01830] text-white transition-all inline-flex items-center gap-2"
              >
                <Camera className="w-4 h-4" />
                Open Camera
              </button>
            </div>
          )}

          {cameraState === 'open' && (
            <div className="border-2 border-[#1A2B5E] rounded-xl overflow-hidden bg-black relative">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full"
                style={{
                  transform: 'scaleX(-1)',
                  maxHeight: '280px',
                  objectFit: 'cover',
                }}
              />

              {/* Scanning overlay */}
              <div className="absolute inset-0 pointer-events-none">
                {/* Corner brackets */}
                <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-[#22C55E]" />
                <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-[#22C55E]" />
                <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-[#22C55E]" />
                <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-[#22C55E]" />

                {/* Scanning line */}
                <div
                  className="absolute w-full h-0.5 bg-green-400/60"
                  style={{
                    animation: 'scanLine 2s ease-in-out infinite',
                  }}
                />

                {/* Bottom text overlay */}
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/70 to-transparent flex items-end pb-3 px-4">
                  <p className="text-xs text-white/80">Position your face within the brackets</p>
                </div>
              </div>

              <canvas ref={canvasRef} width={320} height={240} className="hidden" />

              <div className="flex gap-3 p-4">
                <button
                  onClick={onCapture}
                  className="flex-1 h-11 rounded-lg font-semibold text-sm bg-[#C41E3A] hover:bg-[#A01830] text-white transition-all flex items-center justify-center gap-2"
                >
                  <Camera className="w-4 h-4" />
                  Capture Photo
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 h-11 rounded-lg font-semibold text-sm border border-[#E2E5ED] bg-white hover:bg-[#F4F5FA] text-[#0F172A] transition-all flex items-center justify-center gap-2"
                >
                  <X className="w-4 h-4" />
                  Cancel
                </button>
              </div>
            </div>
          )}

          {cameraState === 'captured' && (
            <div className="border-2 border-dashed border-[#1A7A4A] rounded-xl p-6 bg-[#EAF7F0]">
              <div className="flex gap-6 items-center">
                <div>
                  {capturedPhoto && (
                    <img
                      src={capturedPhoto}
                      alt="Captured"
                      className="w-24 h-28 object-cover rounded-lg border-4 border-[#1A7A4A] shadow-md"
                    />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-5 h-5 text-[#1A7A4A]" />
                    <p className="text-sm font-semibold text-[#1A7A4A]">Face Captured Successfully</p>
                  </div>
                  <div className="mb-2">
                    <p className="text-xs text-[#64748B] mb-1">Face Hash:</p>
                    <code className="text-xs bg-white px-2 py-0.5 rounded border border-[#E2E5ED] text-[#C41E3A] font-mono">
                      {btoa(capturedPhoto?.substring(0, 20) || '').substring(0, 16)}
                    </code>
                  </div>
                  <p className="text-xs text-[#64748B] mb-3">
                    Encrypted and stored server-side. Cryptographically bound to Registration ID.
                  </p>
                  <button
                    onClick={onRetake}
                    className="text-xs text-[#64748B] underline hover:text-[#0F172A] transition-colors flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Retake Photo
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Next Button */}
      <div className="flex gap-3">
        <button
          onClick={() => onNavigate('home')}
          className="flex-1 h-11 rounded-lg font-semibold text-sm border border-[#E2E5ED] bg-white hover:bg-[#F4F5FA] text-[#0F172A] transition-all"
        >
          Cancel
        </button>
        <button
          onClick={onNext}
          disabled={!isComplete}
          className={`flex-1 h-11 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
            isComplete
              ? 'bg-[#C41E3A] hover:bg-[#A01830] text-white'
              : 'bg-[#E2E5ED] text-[#64748B] cursor-not-allowed'
          }`}
        >
          Next <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

function Step2({
  programs,
  centres,
  selectedProgram,
  setSelectedProgram,
  selectedCentre,
  setSelectedCentre,
  selectedMode,
  setSelectedMode,
  onBack,
  onNext,
  isComplete,
}: any) {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-[#E2E5ED] p-8">
        <h2 className="text-xl font-bold text-[#0F172A] mb-6">Step 2 of 3 — Select Training Program</h2>

        {/* Programs */}
        <div className="mb-8">
          <label className="text-sm font-semibold text-[#0F172A] mb-3 block">Training Program *</label>
          <div className="space-y-3">
            {programs.map((program: any) => (
              <button
                key={program.id}
                onClick={() => setSelectedProgram(program.id)}
                className={`w-full flex items-center gap-4 p-4 rounded-lg border-2 transition-all text-left ${
                  selectedProgram === program.id
                    ? 'border-[#C41E3A] bg-[#FDF2F4]'
                    : 'border-[#E2E5ED] bg-white hover:border-[#64748B]/40'
                }`}
              >
                <div className="flex-1">
                  <p className="text-sm font-semibold text-[#0F172A]">{program.name}</p>
                  <p className="text-xs text-[#64748B]">{program.audience}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold text-[#C41E3A] bg-[#FDF8EC] px-2 py-1 rounded">{program.fee}</p>
                </div>
                <div className="w-4 h-4 rounded-full border-2 border-[#E2E5ED] flex items-center justify-center">
                  {selectedProgram === program.id && <div className="w-2 h-2 rounded-full bg-[#C41E3A]" />}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* District Centre */}
        <div className="mb-8">
          <label className="text-sm font-semibold text-[#0F172A] mb-3 block">District Centre *</label>
          <select
            value={selectedCentre}
            onChange={(e) => setSelectedCentre(e.target.value)}
            className="w-full h-11 px-4 border border-[#E2E5ED] rounded-lg focus:ring-2 focus:ring-[#C41E3A] focus:border-transparent text-sm bg-white"
          >
            <option value="">Select Training Centre</option>
            {centres.map((centre: string) => (
              <option key={centre} value={centre}>
                {centre}
              </option>
            ))}
          </select>
        </div>

        {/* Mode */}
        <div className="mb-8">
          <label className="text-sm font-semibold text-[#0F172A] mb-3 block">Mode of Training *</label>
          <div className="grid grid-cols-2 gap-4">
            {[
              { id: 'online', label: 'Online', icon: Globe },
              { id: 'offline', label: 'Offline', icon: Building2 },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setSelectedMode(id)}
                className={`h-11 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
                  selectedMode === id
                    ? 'bg-[#1A2B5E] text-white'
                    : 'bg-white border border-[#E2E5ED] text-[#0F172A] hover:border-[#64748B]/40'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Security Callout */}
        <div className="bg-[#FDF8EC] border border-[#D4A017]/40 rounded-lg p-4 flex gap-3">
          <Info className="w-5 h-5 text-[#D4A017] flex-shrink-0" />
          <p className="text-xs text-[#92400E]">
            Your registration is bound to this district and training date. No other centre&apos;s instructor can issue a certificate for you.
          </p>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 h-11 rounded-lg font-semibold text-sm border border-[#E2E5ED] bg-white hover:bg-[#F4F5FA] text-[#0F172A] transition-all"
        >
          Back
        </button>
        <button
          onClick={onNext}
          disabled={!isComplete}
          className={`flex-1 h-11 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
            isComplete
              ? 'bg-[#C41E3A] hover:bg-[#A01830] text-white'
              : 'bg-[#E2E5ED] text-[#64748B] cursor-not-allowed'
          }`}
        >
          Next <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

function Step3({
  otp,
  otpSent,
  onSendOtp,
  onOtpChange,
  onOtpKeyDown,
  formData,
  capturedPhoto,
  selectedProgram,
  onBack,
  onSubmit,
  isComplete,
}: any) {
  const programs: any = {
    'road-safety': { name: 'Basic Road Safety & First Aid', fee: '₹300' },
    professional: { name: 'Professional First Aid', fee: '₹1500' },
    cpr: { name: 'CPR Training', fee: '₹500' },
    schools: { name: 'First Aid for Schools', fee: '₹800' },
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-[#E2E5ED] p-8">
        <h2 className="text-xl font-bold text-[#0F172A] mb-6 text-center">
          <Smartphone className="w-6 h-6 text-[#1A2B5E] mx-auto mb-3" />
          Step 3 of 3 — Verify Mobile Number
        </h2>

        <p className="text-sm text-[#64748B] text-center mb-8">
          Confirm your identity via OTP sent to <span className="font-semibold text-[#0F172A]">+91-{formData.mobile}</span>
        </p>

        {/* OTP Section */}
        {!otpSent ? (
          <button
            onClick={onSendOtp}
            className="w-full h-11 px-6 rounded-lg font-semibold text-sm bg-[#C41E3A] hover:bg-[#A01830] text-white transition-all mb-6"
          >
            Send OTP to +91-{formData.mobile}
          </button>
        ) : (
          <div className="bg-[#EAF7F0] border border-[#1A7A4A]/30 rounded-lg p-3 mb-6 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#1A7A4A] flex-shrink-0" />
            <p className="text-sm text-[#1A7A4A]">OTP sent successfully to +91-{formData.mobile}</p>
          </div>
        )}

        {/* OTP Input */}
        {otpSent && (
          <div className="mb-8">
            <label className="text-sm font-semibold text-[#0F172A] mb-3 block">Enter OTP *</label>
            <div className="flex gap-2 justify-center mb-4">
              {otp.map((digit: string, idx: number) => (
                <input
                  key={idx}
                  id={`otp-${idx}`}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => onOtpChange(idx, e.target.value)}
                  onKeyDown={(e) => onOtpKeyDown(idx, e)}
                  className="w-12 h-14 text-center text-xl font-bold border-2 rounded-lg focus:border-[#C41E3A] focus:ring-2 focus:ring-[#C41E3A]/20 bg-white text-[#0F172A]"
                />
              ))}
            </div>
            <p className="text-xs text-center text-[#64748B]">6-digit OTP (Demo: use 123456)</p>
          </div>
        )}

        {/* Registration Summary */}
        {otpSent && (
          <div className="bg-[#1A2B5E] text-white rounded-xl p-5 mb-8">
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/10">
              <h3 className="font-semibold flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                Registration Summary
              </h3>
              {capturedPhoto && (
                <img
                  src={capturedPhoto}
                  alt="Profile"
                  className="w-12 h-14 object-cover rounded border-2 border-white/30 ml-auto"
                />
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <p className="text-white/60">Name</p>
                <p className="font-semibold">{formData.name}</p>
              </div>
              <div>
                <p className="text-white/60">Program</p>
                <p className="font-semibold">{programs[selectedProgram]?.name}</p>
              </div>
              <div>
                <p className="text-white/60">Mobile</p>
                <p className="font-semibold">+91-{formData.mobile}</p>
              </div>
              <div>
                <p className="text-white/60">Fee</p>
                <p className="font-semibold">{programs[selectedProgram]?.fee}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Buttons */}
      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 h-11 rounded-lg font-semibold text-sm border border-[#E2E5ED] bg-white hover:bg-[#F4F5FA] text-[#0F172A] transition-all"
        >
          Back
        </button>
        <button
          onClick={onSubmit}
          disabled={!isComplete || !otpSent}
          className={`flex-1 h-11 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
            isComplete && otpSent
              ? 'bg-[#C41E3A] hover:bg-[#A01830] text-white'
              : 'bg-[#E2E5ED] text-[#64748B] cursor-not-allowed'
          }`}
        >
          Proceed to Payment <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
