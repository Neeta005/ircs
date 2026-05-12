'use client'

import { useState } from 'react'
import { useApp } from '@/components/AppProvider'
import { CreditCard, Loader2, Lock, Check, QrCode, ArrowLeft } from 'lucide-react'

export default function PaymentPage() {
  const { setCurrentPage } = useApp()
  const [activeTab, setActiveTab] = useState<'upi' | 'card' | 'wallet'>('upi')
  const [isProcessing, setIsProcessing] = useState(false)

  const program = { name: 'Basic Road Safety & First Aid', fee: 300, gst: 54 }

  const handlePayment = () => {
    setIsProcessing(true)
    setTimeout(() => {
      setCurrentPage('receipt')
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-[#F4F5FA]">
      {/* Header */}
      <div className="bg-white border-b border-[#E2E5ED] px-8 py-6 flex items-center gap-4">
        <button
          onClick={() => setCurrentPage('register')}
          className="text-[#C41E3A] hover:text-[#A01830] transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-[#C41E3A]" />
          <h1 className="text-2xl font-bold text-[#0F172A]">Secure Payment</h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-8 py-12">
        <div className="grid grid-cols-3 gap-6">
          {/* Left Column - Payment Methods */}
          <div className="col-span-2">
            <div className="bg-white rounded-xl border border-[#E2E5ED] p-8">
              {/* Tabs */}
              <div className="flex gap-2 mb-6 p-1 bg-[#F4F5FA] rounded-lg w-fit">
                {['upi', 'card', 'wallet'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
                      activeTab === tab
                        ? 'bg-[#C41E3A] text-white'
                        : 'bg-transparent text-[#64748B] hover:text-[#0F172A]'
                    }`}
                  >
                    {tab.toUpperCase()}
                  </button>
                ))}
              </div>

              {/* UPI Tab */}
              {activeTab === 'upi' && (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-[#0F172A] mb-2 block">UPI ID</label>
                    <input
                      type="text"
                      value="prathmesh@oksbi"
                      readOnly
                      className="w-full h-11 px-4 border border-[#E2E5ED] rounded-lg text-sm bg-[#F4F5FA] text-[#64748B]"
                    />
                  </div>

                  <div className="text-center text-xs text-[#64748B] py-4">— or scan QR code —</div>

                  <div className="w-32 h-32 bg-[#111] rounded-lg mx-auto flex items-center justify-center">
                    <QrCode className="w-16 h-16 text-white/30" />
                  </div>
                </div>
              )}

              {/* Card Tab */}
              {activeTab === 'card' && (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-[#0F172A] mb-2 block">Card Number</label>
                    <input
                      type="text"
                      value="4111 1111 1111 1111"
                      readOnly
                      className="w-full h-11 px-4 border border-[#E2E5ED] rounded-lg text-sm bg-[#F4F5FA] text-[#64748B]"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-[#0F172A] mb-2 block">Cardholder Name</label>
                    <input
                      type="text"
                      value="PRATHMESH KHEDEKAR"
                      readOnly
                      className="w-full h-11 px-4 border border-[#E2E5ED] rounded-lg text-sm bg-[#F4F5FA] text-[#64748B]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold text-[#0F172A] mb-2 block">Expiry</label>
                      <input
                        type="text"
                        value="12/28"
                        readOnly
                        className="w-full h-11 px-4 border border-[#E2E5ED] rounded-lg text-sm bg-[#F4F5FA] text-[#64748B]"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-[#0F172A] mb-2 block">CVV</label>
                      <input
                        type="text"
                        value="•••"
                        readOnly
                        className="w-full h-11 px-4 border border-[#E2E5ED] rounded-lg text-sm bg-[#F4F5FA] text-[#64748B]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Wallet Tab */}
              {activeTab === 'wallet' && (
                <div className="space-y-3">
                  {['PhonePe', 'Paytm', 'Amazon Pay'].map((wallet) => (
                    <div key={wallet} className="p-4 border border-[#E2E5ED] rounded-lg hover:border-[#C41E3A] cursor-pointer transition-colors flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full border-2 border-[#E2E5ED] hover:border-[#C41E3A]" />
                      <span className="text-sm font-medium text-[#0F172A]">{wallet}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Payment Button */}
              <button
                onClick={handlePayment}
                disabled={isProcessing}
                className={`w-full mt-6 h-11 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 text-white ${
                  isProcessing
                    ? 'bg-[#64748B] cursor-not-allowed'
                    : 'bg-[#C41E3A] hover:bg-[#A01830]'
                }`}
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Processing via IDBI Bank...
                  </>
                ) : (
                  <>
                    Pay ₹{program.fee} Securely
                  </>
                )}
              </button>

              {/* Security Badge */}
              <div className="mt-4 text-center text-xs text-[#64748B] flex items-center justify-center gap-2">
                <Lock className="w-4 h-4" />
                256-bit SSL · PCI-DSS Level 1 · IDBI Payment Gateway
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="space-y-6">
            {/* Order Summary Card */}
            <div className="bg-white rounded-xl border border-[#E2E5ED] p-6">
              <h3 className="font-semibold text-[#0F172A] mb-4">Order Summary</h3>

              <div className="space-y-3 mb-4 pb-4 border-b border-[#E2E5ED]">
                <div>
                  <p className="font-semibold text-sm text-[#0F172A]">{program.name}</p>
                  <p className="text-xs text-[#64748B]">Ambala City Centre</p>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-xs text-[#64748B]">
                  <span>Base Fee</span>
                  <span>₹{program.fee}</span>
                </div>
                <div className="flex justify-between text-xs text-[#64748B]">
                  <span>GST (18%)</span>
                  <span>₹{program.gst}</span>
                </div>
              </div>

              <div className="border-t border-[#E2E5ED] pt-4">
                <div className="flex justify-between">
                  <span className="font-semibold text-[#0F172A]">Total</span>
                  <span className="text-lg font-bold text-[#C41E3A]">₹{program.fee + program.gst}</span>
                </div>
              </div>
            </div>

            {/* Security Assurance */}
            <div className="bg-[#1A2B5E] text-white rounded-xl p-5">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Transaction Security
              </h3>

              <div className="space-y-2 text-xs">
                {[
                  'Payment cryptographically linked to your biometric hash',
                  'Registration non-transferable — bound to face capture',
                  'Instructor portal has zero certificate generation access',
                  'Certificate generated only after passing proctored assessment',
                ].map((point, idx) => (
                  <div key={idx} className="flex gap-2">
                    <Check className="w-3 h-3 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span className="text-white/80">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
