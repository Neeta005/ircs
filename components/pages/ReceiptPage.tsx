'use client'

import { CheckCircle2, Activity, ArrowRight } from 'lucide-react'
import { useApp } from '@/components/AppProvider'

export default function ReceiptPage() {
  const { setCurrentPage } = useApp()
  const registrationId = `REG${Date.now().toString().slice(-6)}`
  const transactionId = `TXN${Date.now()}`
  const date = new Date().toLocaleDateString('en-IN')

  return (
    <div className="min-h-screen bg-[#F4F5FA]">
      <div className="max-w-lg mx-auto pt-20 px-8">
        {/* Success Icon */}
        <div className="text-center mb-6">
          <CheckCircle2 className="w-16 h-16 text-[#1A7A4A] mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-[#1A7A4A]">Payment Successful</h1>
          <p className="text-[#64748B] text-sm mt-2">Your registration is confirmed</p>
        </div>

        {/* Transaction ID */}
        <div className="bg-[#F4F5FA] rounded-lg p-4 text-center mb-6">
          <p className="text-xs text-[#64748B] mb-1">Transaction ID</p>
          <code className="font-mono text-sm font-semibold text-[#0F172A]">{transactionId}</code>
        </div>

        {/* Receipt Card */}
        <div className="bg-white rounded-xl border border-[#E2E5ED] p-6 mb-6 shadow-sm">
          {/* Header */}
          <div className="text-center pb-4 mb-4 border-b border-[#E2E5ED]">
            <p className="font-bold text-[#0F172A]">Indian Red Cross Society</p>
            <p className="text-xs text-[#64748B]">Haryana State Branch</p>
          </div>

          {/* Details */}
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-[#64748B]">Registration No.</span>
              <span className="font-semibold text-[#0F172A]">{registrationId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Program</span>
              <span className="font-semibold text-[#0F172A]">Basic Road Safety & First Aid</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Amount Paid</span>
              <span className="font-semibold text-[#0F172A]">₹300 (incl. GST)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Date</span>
              <span className="font-semibold text-[#0F172A]">{date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Mode</span>
              <span className="font-semibold text-[#0F172A]">Online</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Training Centre</span>
              <span className="font-semibold text-[#0F172A]">Ambala City</span>
            </div>
          </div>
        </div>

        {/* Audit Note */}
        <div className="bg-[#EAF7F0] rounded-lg p-4 mb-6 flex gap-3">
          <Activity className="w-4 h-4 text-[#1A7A4A] flex-shrink-0 mt-0.5" />
          <div className="text-xs text-[#1A7A4A]">
            <p className="font-semibold mb-1">Immutable Audit Record</p>
            <p>This transaction has been recorded in the tamper-evident audit ledger. Entry #{Math.random().toString().substring(2, 10)}</p>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => setCurrentPage('login')}
          className="w-full h-11 rounded-lg font-semibold text-sm bg-[#C41E3A] hover:bg-[#A01830] text-white transition-all flex items-center justify-center gap-2"
        >
          Proceed to Login <ArrowRight className="w-4 h-4" />
        </button>

        {/* Next Steps */}
        <div className="mt-8 p-4 bg-[#EEF1FA] rounded-lg border border-[#1A2B5E]/20">
          <p className="text-xs font-semibold text-[#1A2B5E] mb-2">Next Steps:</p>
          <ul className="text-xs text-[#1A2B5E] space-y-1">
            <li>• Check your email for login credentials</li>
            <li>• Access your dashboard using Registration Number</li>
            <li>• Complete your online training modules</li>
            <li>• Pass the proctored assessment to get your certificate</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
