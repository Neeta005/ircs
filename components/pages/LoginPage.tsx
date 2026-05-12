'use client'

import { useState, useEffect } from 'react'
import { Eye, EyeOff, Shield, RefreshCw, Loader2, CheckCircle2, X, ArrowLeft, ShieldCheck, Lock } from 'lucide-react'
import { useApp } from '@/components/AppProvider'

export default function LoginPage() {
  const { setCurrentPage, login, requestOTP, state } = useApp()
  const [registrationNo, setRegistrationNo] = useState('2002653033')
  const [dob, setDob] = useState('1995-06-15')
  const [showPassword, setShowPassword] = useState(false)
  const [captchaCode, setCaptchaCode] = useState('')
  const [captchaInput, setCaptchaInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
    const code = Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
    setCaptchaCode(code)
    setCaptchaInput('')
  }

  useEffect(() => {
    generateCaptcha()
  }, [])

  const isCaptchaValid = captchaInput.toUpperCase() === captchaCode
  const isFormComplete = registrationNo && dob && isCaptchaValid

  const handleLogin = async () => {
    setIsLoading(true)
    const result = login(registrationNo, dob)
    if (result.success) {
      setCurrentPage('dashboard')
    }
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#F4F5FA]">
      <div className="max-w-md mx-auto pt-12 px-4">
        <div className="bg-white rounded-xl border border-[#E2E5ED] p-8 shadow-sm">
          <div className="flex items-center justify-center w-12 h-12 mx-auto mb-6 bg-[#C41E3A]/10 rounded-full">
            <Lock className="w-6 h-6 text-[#C41E3A]" />
          </div>

          <h1 className="text-2xl font-bold text-center text-[#0F172A] mb-2">Applicant Login</h1>
          <p className="text-center text-[#64748B] text-sm mb-8">Access your training dashboard</p>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-semibold text-[#0F172A] mb-2">Registration Number</label>
              <input
                type="text"
                value={registrationNo}
                onChange={(e) => setRegistrationNo(e.target.value)}
                placeholder="2002653033"
                className="w-full h-11 px-4 border border-[#E2E5ED] rounded-lg focus:ring-2 focus:ring-[#C41E3A] focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0F172A] mb-2">Date of Birth</label>
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full h-11 px-4 border border-[#E2E5ED] rounded-lg focus:ring-2 focus:ring-[#C41E3A] focus:border-transparent"
              />
            </div>
          </div>

          <div className="mb-6 p-4 bg-[#FDF2F4] border border-[#C41E3A]/20 rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-semibold text-[#0F172A]">Security Verification</label>
              <button
                onClick={generateCaptcha}
                className="text-xs text-[#C41E3A] hover:text-[#A01830] font-semibold flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" />
                New Code
              </button>
            </div>

            <div className="bg-white border-2 border-[#E2E5ED] rounded-lg p-3 mb-3 font-mono text-2xl text-center tracking-widest text-[#C41E3A] font-bold">
              {captchaCode}
            </div>

            <input
              type="text"
              value={captchaInput}
              onChange={(e) => setCaptchaInput(e.target.value.toUpperCase())}
              placeholder="Enter code"
              maxLength={6}
              className="w-full h-10 px-3 border border-[#E2E5ED] rounded-lg focus:ring-2 focus:ring-[#C41E3A] focus:border-transparent text-center font-mono text-lg tracking-wider"
            />
          </div>

          <button
            onClick={handleLogin}
            disabled={!isFormComplete || isLoading}
            className={`w-full h-11 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
              isFormComplete && !isLoading
                ? 'bg-[#C41E3A] hover:bg-[#A01830] text-white'
                : 'bg-[#E2E5ED] text-[#64748B] cursor-not-allowed'
            }`}
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Shield className="w-4 h-4" />}
            {isLoading ? 'Verifying...' : 'Login'}
          </button>

          <button
            onClick={() => setCurrentPage('home')}
            className="w-full mt-3 h-11 rounded-lg font-semibold text-sm border border-[#E2E5ED] bg-white hover:bg-[#F4F5FA] text-[#0F172A] transition-all flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
        </div>

        <div className="mt-8 text-center text-xs text-[#64748B]">
          <p className="mb-2">Demo Credentials:</p>
          <p className="font-mono">Reg: 2002653033 | DOB: 1995-06-15</p>
        </div>
      </div>
    </div>
  )
}
