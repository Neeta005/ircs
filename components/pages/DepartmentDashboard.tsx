'use client'

import { useState } from 'react'
import { useApp } from '@/components/AppProvider'
import { ArrowLeft, Plus, Trash2, Edit2, MapPin, Users, AlertCircle, BarChart3, Settings, LogOut, Building2, Phone, Mail, CheckCircle2, Zap } from 'lucide-react'

interface TrainingCenter {
  id: string
  name: string
  district: string
  address: string
  phone: string
  email: string
  coordinator: string
  totalCapacity: number
  currentEnrolled: number
  coursesOffered: number
  status: 'active' | 'inactive'
  createdAt: string
}

interface CenterStats {
  totalCenters: number
  totalCapacity: number
  totalEnrolled: number
  avgUtilization: string
}

export default function DepartmentDashboard() {
  const { setCurrentPage } = useApp()
  const [activeTab, setActiveTab] = useState<'dashboard' | 'centers' | 'reports' | 'settings'>('dashboard')
  const [centers, setCenters] = useState<TrainingCenter[]>([
    {
      id: 'tc1',
      name: 'Chandigarh City Center',
      district: 'Chandigarh',
      address: 'Red Cross Bhawan, Sector 16, Chandigarh',
      phone: '+91-172-2608770',
      email: 'chandigarh@redcross.in',
      coordinator: 'Dr. Rajesh Kumar',
      totalCapacity: 150,
      currentEnrolled: 98,
      coursesOffered: 4,
      status: 'active',
      createdAt: '2024-01-15',
    },
    {
      id: 'tc2',
      name: 'Ambala Training Center',
      district: 'Ambala',
      address: 'Red Cross Building, Railway Road, Ambala City',
      phone: '+91-171-2604567',
      email: 'ambala@redcross.in',
      coordinator: 'Priya Sharma',
      totalCapacity: 120,
      currentEnrolled: 76,
      coursesOffered: 3,
      status: 'active',
      createdAt: '2024-02-10',
    },
    {
      id: 'tc3',
      name: 'Hisar Regional Hub',
      district: 'Hisar',
      address: 'Red Cross Hostel, Civil Lines, Hisar',
      phone: '+91-1662-234567',
      email: 'hisar@redcross.in',
      coordinator: 'Vikram Singh',
      totalCapacity: 200,
      currentEnrolled: 142,
      coursesOffered: 4,
      status: 'active',
      createdAt: '2024-03-05',
    },
  ])

  const [showAddCenter, setShowAddCenter] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    district: '',
    address: '',
    phone: '',
    email: '',
    coordinator: '',
    capacity: '',
  })

  const stats: CenterStats = {
    totalCenters: centers.length,
    totalCapacity: centers.reduce((sum, c) => sum + c.totalCapacity, 0),
    totalEnrolled: centers.reduce((sum, c) => sum + c.currentEnrolled, 0),
    avgUtilization: Math.round((centers.reduce((sum, c) => sum + c.currentEnrolled, 0) / centers.reduce((sum, c) => sum + c.totalCapacity, 0)) * 100) + '%',
  }

  const handleAddCenter = () => {
    if (formData.name && formData.district && formData.address) {
      const newCenter: TrainingCenter = {
        id: `tc${centers.length + 1}`,
        name: formData.name,
        district: formData.district,
        address: formData.address,
        phone: formData.phone,
        email: formData.email,
        coordinator: formData.coordinator,
        totalCapacity: parseInt(formData.capacity) || 100,
        currentEnrolled: 0,
        coursesOffered: 0,
        status: 'active',
        createdAt: new Date().toISOString().split('T')[0],
      }
      setCenters([...centers, newCenter])
      setFormData({ name: '', district: '', address: '', phone: '', email: '', coordinator: '', capacity: '' })
      setShowAddCenter(false)
    }
  }

  const handleDeleteCenter = (id: string) => {
    setCenters(centers.filter(c => c.id !== id))
  }

  const getUtilizationColor = (enrolled: number, capacity: number) => {
    const percentage = (enrolled / capacity) * 100
    if (percentage >= 80) return 'text-red-600'
    if (percentage >= 60) return 'text-yellow-600'
    return 'text-green-600'
  }

  return (
    <div className="min-h-screen bg-[#F4F5FA]">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-[#E2E5ED] shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setCurrentPage('home')}
              className="p-2 hover:bg-[#F4F5FA] rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#0F172A]" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-[#0F172A]">Department Dashboard</h1>
              <p className="text-sm text-[#64748B]">Haryana State Branch - Training Center Management</p>
            </div>
          </div>
          <button
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-2 px-4 py-2 text-[#C41E3A] hover:bg-red-50 rounded-lg transition-colors font-semibold text-sm"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-[#E2E5ED]">
          {(['dashboard', 'centers', 'reports', 'settings'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 font-semibold text-sm transition-colors border-b-2 ${
                activeTab === tab
                  ? 'border-[#C41E3A] text-[#C41E3A]'
                  : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-white rounded-xl border border-[#E2E5ED] p-6">
                <div className="bg-blue-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Building2 className="w-6 h-6 text-blue-600" />
                </div>
                <p className="text-[#64748B] text-sm font-medium mb-1">Total Centers</p>
                <p className="text-2xl font-bold text-[#0F172A]">{stats.totalCenters}</p>
              </div>

              <div className="bg-white rounded-xl border border-[#E2E5ED] p-6">
                <div className="bg-green-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-[#64748B] text-sm font-medium mb-1">Total Capacity</p>
                <p className="text-2xl font-bold text-[#0F172A]">{stats.totalCapacity}</p>
              </div>

              <div className="bg-white rounded-xl border border-[#E2E5ED] p-6">
                <div className="bg-purple-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-6 h-6 text-purple-600" />
                </div>
                <p className="text-[#64748B] text-sm font-medium mb-1">Currently Enrolled</p>
                <p className="text-2xl font-bold text-[#0F172A]">{stats.totalEnrolled}</p>
              </div>

              <div className="bg-white rounded-xl border border-[#E2E5ED] p-6">
                <div className="bg-yellow-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-yellow-600" />
                </div>
                <p className="text-[#64748B] text-sm font-medium mb-1">Avg Utilization</p>
                <p className="text-2xl font-bold text-[#0F172A]">{stats.avgUtilization}</p>
              </div>
            </div>

            {/* Quick Overview */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border border-[#E2E5ED] p-6">
                <h2 className="text-lg font-bold text-[#0F172A] mb-4">Center Status Overview</h2>
                <div className="space-y-3">
                  {centers.slice(0, 3).map(center => (
                    <div key={center.id} className="flex items-center justify-between p-3 border border-[#E2E5ED] rounded-lg">
                      <div>
                        <p className="font-semibold text-[#0F172A] text-sm">{center.name}</p>
                        <p className="text-xs text-[#64748B]">{center.district}</p>
                      </div>
                      <div className="text-right">
                        <p className={`text-sm font-bold ${getUtilizationColor(center.currentEnrolled, center.totalCapacity)}`}>
                          {Math.round((center.currentEnrolled / center.totalCapacity) * 100)}%
                        </p>
                        <p className="text-xs text-[#64748B]">{center.currentEnrolled}/{center.totalCapacity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl border border-[#E2E5ED] p-6">
                <h2 className="text-lg font-bold text-[#0F172A] mb-4">Recent Updates</h2>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <div className="bg-green-100 w-2 h-2 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="text-sm font-semibold text-[#0F172A]">Hisar center enrollment at 71%</p>
                      <p className="text-xs text-[#64748B]">2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="bg-yellow-100 w-2 h-2 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="text-sm font-semibold text-[#0F172A]">Chandigarh center approaching capacity</p>
                      <p className="text-xs text-[#64748B]">4 hours ago</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="bg-blue-100 w-2 h-2 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="text-sm font-semibold text-[#0F172A]">New coordinator added to Ambala</p>
                      <p className="text-xs text-[#64748B]">1 day ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Centers Tab */}
        {activeTab === 'centers' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#0F172A]">Training Centers</h2>
              <button
                onClick={() => setShowAddCenter(true)}
                className="flex items-center gap-2 px-4 py-2 bg-[#C41E3A] hover:bg-[#A01830] text-white rounded-lg font-semibold text-sm transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Center
              </button>
            </div>

            {/* Add Center Form */}
            {showAddCenter && (
              <div className="bg-white rounded-xl border border-[#E2E5ED] p-6">
                <h3 className="font-bold text-[#0F172A] mb-4">Create New Training Center</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#0F172A] mb-2">Center Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g., Delhi North Center"
                      className="w-full px-3 py-2 border border-[#E2E5ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0F172A] mb-2">District</label>
                    <input
                      type="text"
                      value={formData.district}
                      onChange={e => setFormData({ ...formData, district: e.target.value })}
                      placeholder="e.g., Delhi"
                      className="w-full px-3 py-2 border border-[#E2E5ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-[#0F172A] mb-2">Address</label>
                  <textarea
                    value={formData.address}
                    onChange={e => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Full center address..."
                    className="w-full px-3 py-2 border border-[#E2E5ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
                    rows={2}
                  />
                </div>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#0F172A] mb-2">Phone</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91-xxx-xxx-xxx"
                      className="w-full px-3 py-2 border border-[#E2E5ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0F172A] mb-2">Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder="center@redcross.in"
                      className="w-full px-3 py-2 border border-[#E2E5ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0F172A] mb-2">Capacity</label>
                    <input
                      type="number"
                      value={formData.capacity}
                      onChange={e => setFormData({ ...formData, capacity: e.target.value })}
                      placeholder="150"
                      className="w-full px-3 py-2 border border-[#E2E5ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-[#0F172A] mb-2">Coordinator Name</label>
                  <input
                    type="text"
                    value={formData.coordinator}
                    onChange={e => setFormData({ ...formData, coordinator: e.target.value })}
                    placeholder="e.g., Dr. John Smith"
                    className="w-full px-3 py-2 border border-[#E2E5ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={handleAddCenter}
                    className="flex-1 px-4 py-2 bg-[#C41E3A] hover:bg-[#A01830] text-white rounded-lg font-semibold transition-colors"
                  >
                    Create Center
                  </button>
                  <button
                    onClick={() => setShowAddCenter(false)}
                    className="flex-1 px-4 py-2 border border-[#E2E5ED] hover:bg-[#F4F5FA] text-[#0F172A] rounded-lg font-semibold transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Centers List */}
            <div className="space-y-4">
              {centers.map(center => (
                <div key={center.id} className="bg-white rounded-xl border border-[#E2E5ED] p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex gap-4 flex-1">
                      <div className="bg-blue-50 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-[#0F172A]">{center.name}</h3>
                        <p className="text-sm text-[#64748B] mt-1">{center.address}</p>
                        <div className="flex gap-6 mt-3">
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-[#64748B]" />
                            <span className="text-sm text-[#64748B]">{center.phone}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-[#64748B]" />
                            <span className="text-sm text-[#64748B]">{center.email}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 hover:bg-[#F4F5FA] rounded-lg transition-colors text-[#0F172A]">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteCenter(center.id)}
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors text-[#C41E3A]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-4 pt-4 border-t border-[#E2E5ED]">
                    <div>
                      <p className="text-xs font-semibold text-[#64748B] mb-1">Coordinator</p>
                      <p className="text-sm font-semibold text-[#0F172A]">{center.coordinator}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#64748B] mb-1">Capacity</p>
                      <p className="text-sm font-semibold text-[#0F172A]">{center.totalCapacity} seats</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#64748B] mb-1">Enrolled</p>
                      <p className="text-sm font-semibold text-[#0F172A]">{center.currentEnrolled} / {center.totalCapacity}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#64748B] mb-1">Utilization</p>
                      <p className={`text-sm font-bold ${getUtilizationColor(center.currentEnrolled, center.totalCapacity)}`}>
                        {Math.round((center.currentEnrolled / center.totalCapacity) * 100)}%
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reports Tab */}
        {activeTab === 'reports' && (
          <div className="bg-white rounded-xl border border-[#E2E5ED] p-6">
            <h2 className="text-xl font-bold text-[#0F172A] mb-4">Reports & Analytics</h2>
            <div className="text-center py-12">
              <BarChart3 className="w-12 h-12 text-[#E2E5ED] mx-auto mb-4" />
              <p className="text-[#64748B] font-semibold">Reports coming soon</p>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-xl border border-[#E2E5ED] p-6">
            <h2 className="text-xl font-bold text-[#0F172A] mb-4">Department Settings</h2>
            <div className="text-center py-12">
              <Settings className="w-12 h-12 text-[#E2E5ED] mx-auto mb-4" />
              <p className="text-[#64748B] font-semibold">Settings coming soon</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
