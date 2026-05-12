'use client'

import { useState } from 'react'
import { Plus, ArrowLeft, LogIn } from 'lucide-react'
import { useApp } from '@/components/AppProvider'

export default function DepartmentLoginPage() {
  const { setCurrentPage } = useApp()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  return (
    <div className="min-h-screen bg-[#F4F5FA]">
      {/* Header */}
      <div className="bg-white border-b border-[#E2E5ED] px-8 py-4 flex items-center gap-3">
        <button
          onClick={() => setCurrentPage('login')}
          className="text-[#C41E3A] hover:text-[#A01830] transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#C41E3A] rounded-lg flex items-center justify-center">
            <Plus className="w-4 h-4 text-white stroke-[3]" />
          </div>
          <div>
            <p className="text-sm font-bold text-[#0F172A]">Indian Red Cross Society</p>
            <p className="text-xs text-[#64748B]">Instructor Portal</p>
          </div>
        </div>
      </div>

      {/* Login Card */}
      <div className="max-w-md mx-auto pt-12 px-8">
        <div className="bg-white rounded-xl border border-[#E2E5ED] p-8 shadow-sm text-center">
          <div className="w-12 h-12 bg-[#1A7A4A] rounded-full flex items-center justify-center mx-auto mb-6">
            <Plus className="w-6 h-6 text-white stroke-[3]" />
          </div>

          <h2 className="text-2xl font-bold text-[#0F172A] mb-2">Instructor Portal</h2>
          <p className="text-sm text-[#64748B] mb-8">Training Management & Assessment</p>

          <div className="bg-[#EAF7F0] rounded-lg p-4 mb-8">
            <p className="text-xs text-[#1A7A4A] font-semibold mb-3">Demo Access Credentials:</p>
            <div className="text-left space-y-2">
              <p className="text-xs text-[#1A7A4A]">Username: <code className="bg-white px-2 py-1 rounded">instructor</code></p>
              <p className="text-xs text-[#1A7A4A]">Password: <code className="bg-white px-2 py-1 rounded">instructor123</code></p>
              <p className="text-xs text-[#1A7A4A]">Centre: <code className="bg-white px-2 py-1 rounded">Ambala City</code></p>
            </div>
          </div>

          <div className="bg-[#FDF8EC] rounded-lg p-3 mb-8 text-left">
            <p className="text-xs text-[#92400E] font-semibold mb-2">Key Features (Demo):</p>
            <ul className="text-xs text-[#92400E] space-y-1">
              <li>• View registered candidates</li>
              <li>• Monitor assessment progress</li>
              <li>• Issue certificates (read-only demo)</li>
              <li>• Audit trail & compliance reporting</li>
            </ul>
          </div>

          <button
            onClick={() => setCurrentPage('home')}
            className="w-full h-11 rounded-lg font-semibold text-sm bg-[#1A7A4A] hover:bg-[#156538] text-white transition-all mb-4"
          >
            Access Instructor Portal
          </button>

          <p className="text-xs text-[#64748B]">
            This is a <span className="font-semibold">demo prototype</span> showing system architecture
          </p>
        </div>
      </div>
    </div>
  )
}
