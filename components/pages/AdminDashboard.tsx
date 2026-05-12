'use client'

import { useState } from 'react'
import { useApp } from '@/components/AppProvider'
import { ArrowLeft, Plus, Trash2, Edit2, Eye, Users, Video, FileText, BarChart3, Settings, LogOut, Search, Filter, Download, Upload, ChevronRight, Clock, DollarSign, CheckCircle2, AlertCircle } from 'lucide-react'
import { TrainingContentManager } from '@/components/TrainingContentManager'

interface TrainingCourse {
  id: string
  name: string
  description: string
  videoDuration: number
  videoUrl: string
  assessmentCount: number
  totalEnrolled: number
  completed: number
  createdAt: string
}

interface ApprovalsData {
  id: string
  candidateName: string
  registrationId: string
  course: string
  score: number
  status: 'pending' | 'approved' | 'rejected'
  submittedAt: string
}

export default function AdminDashboard() {
  const { setCurrentPage } = useApp()
  const [activeTab, setActiveTab] = useState<'dashboard' | 'courses' | 'content' | 'approvals' | 'users' | 'analytics'>('dashboard')
  const [courses, setCourses] = useState<TrainingCourse[]>([
    {
      id: 'c1',
      name: 'Basic Road Safety & First Aid',
      description: 'Essential road safety and first aid training for driving licenses',
      videoDuration: 180,
      videoUrl: 'https://example.com/video1.mp4',
      assessmentCount: 10,
      totalEnrolled: 1250,
      completed: 890,
      createdAt: '2025-05-01',
    },
    {
      id: 'c2',
      name: 'Professional First Aid',
      description: 'Comprehensive first aid training for corporate and industrial sectors',
      videoDuration: 480,
      videoUrl: 'https://example.com/video2.mp4',
      assessmentCount: 15,
      totalEnrolled: 450,
      completed: 320,
      createdAt: '2025-04-15',
    },
  ])

  const [approvals, setApprovals] = useState<ApprovalsData[]>([
    {
      id: 'a1',
      candidateName: 'Prathmesh Khedekar',
      registrationId: '2002653033',
      course: 'Basic Road Safety & First Aid',
      score: 93,
      status: 'pending',
      submittedAt: '2025-05-11',
    },
    {
      id: 'a2',
      candidateName: 'Rajesh Kumar',
      registrationId: '2002650456',
      course: 'Professional First Aid',
      score: 87,
      status: 'approved',
      submittedAt: '2025-05-10',
    },
  ])

  const [showAddCourse, setShowAddCourse] = useState(false)
  const [formData, setFormData] = useState({ name: '', description: '', videoDuration: '', assessmentCount: '' })

  const stats = [
    { label: 'Total Courses', value: courses.length, icon: Video, color: 'bg-blue-50' },
    { label: 'Total Enrollments', value: courses.reduce((sum, c) => sum + c.totalEnrolled, 0), icon: Users, color: 'bg-green-50' },
    { label: 'Pending Approvals', value: approvals.filter(a => a.status === 'pending').length, icon: AlertCircle, color: 'bg-yellow-50' },
    { label: 'Avg Completion Rate', value: '71%', icon: CheckCircle2, color: 'bg-purple-50' },
  ]

  const handleAddCourse = () => {
    if (formData.name && formData.description) {
      const newCourse: TrainingCourse = {
        id: `c${courses.length + 1}`,
        name: formData.name,
        description: formData.description,
        videoDuration: parseInt(formData.videoDuration) || 120,
        videoUrl: 'https://example.com/video.mp4',
        assessmentCount: parseInt(formData.assessmentCount) || 10,
        totalEnrolled: 0,
        completed: 0,
        createdAt: new Date().toISOString().split('T')[0],
      }
      setCourses([...courses, newCourse])
      setFormData({ name: '', description: '', videoDuration: '', assessmentCount: '' })
      setShowAddCourse(false)
    }
  }

  const handleApproveCertificate = (id: string) => {
    setApprovals(approvals.map(a => a.id === id ? { ...a, status: 'approved' as const } : a))
  }

  const handleRejectCertificate = (id: string) => {
    setApprovals(approvals.map(a => a.id === id ? { ...a, status: 'rejected' as const } : a))
  }

  const handleDeleteCourse = (id: string) => {
    setCourses(courses.filter(c => c.id !== id))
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
              <h1 className="text-2xl font-bold text-[#0F172A]">Admin Dashboard</h1>
              <p className="text-sm text-[#64748B]">Manage training content and approvals</p>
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
          {(['dashboard', 'courses', 'content', 'approvals', 'users', 'analytics'] as const).map(tab => (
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
              {stats.map((stat, i) => {
                const Icon = stat.icon
                return (
                  <div key={i} className="bg-white rounded-xl border border-[#E2E5ED] p-6">
                    <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                      <Icon className="w-6 h-6 text-[#C41E3A]" />
                    </div>
                    <p className="text-[#64748B] text-sm font-medium mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold text-[#0F172A]">{stat.value}</p>
                  </div>
                )
              })}
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl border border-[#E2E5ED] p-6">
              <h2 className="text-lg font-bold text-[#0F172A] mb-4">Pending Approvals</h2>
              <div className="space-y-3">
                {approvals.filter(a => a.status === 'pending').map(approval => (
                  <div key={approval.id} className="flex items-center justify-between p-4 border border-[#E2E5ED] rounded-lg">
                    <div>
                      <p className="font-semibold text-[#0F172A]">{approval.candidateName}</p>
                      <p className="text-sm text-[#64748B]">{approval.registrationId} • {approval.course} • Score: {approval.score}%</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleApproveCertificate(approval.id)}
                        className="px-4 py-2 bg-[#059669] hover:bg-[#047857] text-white rounded-lg font-semibold text-sm transition-colors"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleRejectCertificate(approval.id)}
                        className="px-4 py-2 border border-[#E2E5ED] hover:bg-[#F4F5FA] text-[#0F172A] rounded-lg font-semibold text-sm transition-colors"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Content Tab */}
        {activeTab === 'content' && (
          <TrainingContentManager />
        )}

        {/* Courses Tab */}
        {activeTab === 'courses' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#0F172A]">Training Courses</h2>
              <button
                onClick={() => setShowAddCourse(true)}
                className="flex items-center gap-2 px-4 py-2 bg-[#C41E3A] hover:bg-[#A01830] text-white rounded-lg font-semibold text-sm transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Course
              </button>
            </div>

            {/* Add Course Form */}
            {showAddCourse && (
              <div className="bg-white rounded-xl border border-[#E2E5ED] p-6">
                <h3 className="font-bold text-[#0F172A] mb-4">Create New Course</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#0F172A] mb-2">Course Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g., Advanced First Aid"
                      className="w-full px-3 py-2 border border-[#E2E5ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0F172A] mb-2">Video Duration (mins)</label>
                    <input
                      type="number"
                      value={formData.videoDuration}
                      onChange={e => setFormData({ ...formData, videoDuration: e.target.value })}
                      placeholder="120"
                      className="w-full px-3 py-2 border border-[#E2E5ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-[#0F172A] mb-2">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Course description..."
                    className="w-full px-3 py-2 border border-[#E2E5ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
                    rows={3}
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-[#0F172A] mb-2">Assessment Questions</label>
                  <input
                    type="number"
                    value={formData.assessmentCount}
                    onChange={e => setFormData({ ...formData, assessmentCount: e.target.value })}
                    placeholder="10"
                    className="w-full px-3 py-2 border border-[#E2E5ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={handleAddCourse}
                    className="flex-1 px-4 py-2 bg-[#C41E3A] hover:bg-[#A01830] text-white rounded-lg font-semibold transition-colors"
                  >
                    Create Course
                  </button>
                  <button
                    onClick={() => setShowAddCourse(false)}
                    className="flex-1 px-4 py-2 border border-[#E2E5ED] hover:bg-[#F4F5FA] text-[#0F172A] rounded-lg font-semibold transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Courses List */}
            <div className="space-y-4">
              {courses.map(course => (
                <div key={course.id} className="bg-white rounded-xl border border-[#E2E5ED] p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-[#0F172A]">{course.name}</h3>
                      <p className="text-sm text-[#64748B] mt-1">{course.description}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 hover:bg-[#F4F5FA] rounded-lg transition-colors text-[#0F172A]">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteCourse(course.id)}
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors text-[#C41E3A]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-[#64748B]" />
                      <span className="text-[#0F172A]">{course.videoDuration} mins</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <FileText className="w-4 h-4 text-[#64748B]" />
                      <span className="text-[#0F172A]">{course.assessmentCount} questions</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="w-4 h-4 text-[#64748B]" />
                      <span className="text-[#0F172A]">{course.totalEnrolled} enrolled</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                      <span className="text-[#0F172A]">{course.completed} completed</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Approvals Tab */}
        {activeTab === 'approvals' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#0F172A]">Certificate Approvals</h2>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Search by name or ID..."
                  className="px-4 py-2 border border-[#E2E5ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C41E3A] text-sm"
                />
              </div>
            </div>

            {/* Approvals Table */}
            <div className="bg-white rounded-xl border border-[#E2E5ED] overflow-hidden">
              <table className="w-full">
                <thead className="border-b border-[#E2E5ED] bg-[#F4F5FA]">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-[#0F172A]">Candidate</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-[#0F172A]">Registration ID</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-[#0F172A]">Course</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-[#0F172A]">Score</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-[#0F172A]">Status</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-[#0F172A]">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {approvals.map(approval => (
                    <tr key={approval.id} className="border-b border-[#E2E5ED] hover:bg-[#F4F5FA] transition-colors">
                      <td className="px-6 py-4 text-sm font-semibold text-[#0F172A]">{approval.candidateName}</td>
                      <td className="px-6 py-4 text-sm text-[#64748B]">{approval.registrationId}</td>
                      <td className="px-6 py-4 text-sm text-[#64748B]">{approval.course}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-[#0F172A]">{approval.score}%</td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                          approval.status === 'approved' ? 'bg-green-100 text-[#059669]' :
                          approval.status === 'rejected' ? 'bg-red-100 text-[#C41E3A]' :
                          'bg-yellow-100 text-[#EA580C]'
                        }`}>
                          {approval.status.charAt(0).toUpperCase() + approval.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        {approval.status === 'pending' && (
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleApproveCertificate(approval.id)}
                              className="px-3 py-1 bg-[#059669] hover:bg-[#047857] text-white rounded text-xs font-semibold transition-colors"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleRejectCertificate(approval.id)}
                              className="px-3 py-1 border border-[#E2E5ED] hover:bg-[#F4F5FA] text-[#0F172A] rounded text-xs font-semibold transition-colors"
                            >
                              Reject
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="bg-white rounded-xl border border-[#E2E5ED] p-6">
            <h2 className="text-xl font-bold text-[#0F172A] mb-4">User Management</h2>
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-[#E2E5ED] mx-auto mb-4" />
              <p className="text-[#64748B] font-semibold">User management coming soon</p>
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="bg-white rounded-xl border border-[#E2E5ED] p-6">
            <h2 className="text-xl font-bold text-[#0F172A] mb-4">Analytics & Reports</h2>
            <div className="text-center py-12">
              <BarChart3 className="w-12 h-12 text-[#E2E5ED] mx-auto mb-4" />
              <p className="text-[#64748B] font-semibold">Analytics coming soon</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
