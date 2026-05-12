'use client'

import { useState } from 'react'
import { Upload, File, Trash2, Edit2, Eye, CheckCircle2, AlertCircle, Play, Pause, Volume2, Settings } from 'lucide-react'

interface TrainingVideo {
  id: string
  title: string
  description: string
  duration: number
  size: string
  status: 'draft' | 'published' | 'archived'
  uploadedDate: string
  videoUrl: string
  thumbnail?: string
  views: number
  assessmentLinked: boolean
}

export function TrainingContentManager() {
  const [videos, setVideos] = useState<TrainingVideo[]>([
    {
      id: 'v1',
      title: 'Road Safety Fundamentals',
      description: 'Basic road safety rules and traffic regulations',
      duration: 45,
      size: '245 MB',
      status: 'published',
      uploadedDate: '2025-05-01',
      videoUrl: 'https://example.com/video1.mp4',
      views: 1250,
      assessmentLinked: true,
    },
    {
      id: 'v2',
      title: 'First Aid Basics',
      description: 'Emergency medical response and first aid techniques',
      duration: 60,
      size: '328 MB',
      status: 'published',
      uploadedDate: '2025-04-28',
      videoUrl: 'https://example.com/video2.mp4',
      views: 980,
      assessmentLinked: true,
    },
    {
      id: 'v3',
      title: 'CPR Techniques',
      description: 'Cardiopulmonary resuscitation methods and best practices',
      duration: 35,
      size: '198 MB',
      status: 'draft',
      uploadedDate: '2025-05-10',
      videoUrl: 'https://example.com/video3.mp4',
      views: 0,
      assessmentLinked: false,
    },
  ])

  const [showUploadModal, setShowUploadModal] = useState(false)
  const [selectedTab, setSelectedTab] = useState<'all' | 'published' | 'draft' | 'archived'>('all')
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    duration: '',
  })

  const handlePublishVideo = (id: string) => {
    setVideos(videos.map(v => v.id === id ? { ...v, status: 'published' as const } : v))
  }

  const handleArchiveVideo = (id: string) => {
    setVideos(videos.map(v => v.id === id ? { ...v, status: 'archived' as const } : v))
  }

  const handleDeleteVideo = (id: string) => {
    setVideos(videos.filter(v => v.id !== id))
  }

  const handleUploadVideo = () => {
    if (formData.title && formData.description && formData.duration) {
      const newVideo: TrainingVideo = {
        id: `v${videos.length + 1}`,
        title: formData.title,
        description: formData.description,
        duration: parseInt(formData.duration),
        size: Math.floor(Math.random() * 300) + 100 + ' MB',
        status: 'draft',
        uploadedDate: new Date().toISOString().split('T')[0],
        videoUrl: 'https://example.com/video.mp4',
        views: 0,
        assessmentLinked: false,
      }
      setVideos([...videos, newVideo])
      setFormData({ title: '', description: '', duration: '' })
      setShowUploadModal(false)
    }
  }

  const filteredVideos = videos.filter(v => selectedTab === 'all' || v.status === selectedTab)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published':
        return 'bg-green-100 text-green-700'
      case 'draft':
        return 'bg-yellow-100 text-yellow-700'
      case 'archived':
        return 'bg-gray-100 text-gray-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#0F172A]">Training Content Manager</h2>
          <p className="text-sm text-[#64748B] mt-1">Upload and manage training videos and content</p>
        </div>
        <button
          onClick={() => setShowUploadModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[#C41E3A] hover:bg-[#A01830] text-white rounded-lg font-semibold text-sm transition-colors"
        >
          <Upload className="w-4 h-4" />
          Upload Video
        </button>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
            <h3 className="text-xl font-bold text-[#0F172A] mb-4">Upload Training Video</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-2">Video Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., Emergency Response Procedures"
                  className="w-full px-4 py-2 border border-[#E2E5ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Video description and learning objectives..."
                  className="w-full px-4 py-2 border border-[#E2E5ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-2">Duration (minutes)</label>
                <input
                  type="number"
                  value={formData.duration}
                  onChange={e => setFormData({ ...formData, duration: e.target.value })}
                  placeholder="e.g., 45"
                  className="w-full px-4 py-2 border border-[#E2E5ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleUploadVideo}
                  className="flex-1 py-2 bg-[#C41E3A] hover:bg-[#A01830] text-white rounded-lg font-semibold transition-colors"
                >
                  Upload
                </button>
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="flex-1 py-2 border border-[#E2E5ED] hover:bg-[#F4F5FA] text-[#0F172A] rounded-lg font-semibold transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex gap-2 border-b border-[#E2E5ED]">
        {(['all', 'published', 'draft', 'archived'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setSelectedTab(tab)}
            className={`px-4 py-3 font-semibold text-sm transition-colors border-b-2 ${
              selectedTab === tab
                ? 'border-[#C41E3A] text-[#C41E3A]'
                : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
            {selectedTab === tab && (
              <span className="ml-2 px-2 py-0.5 bg-[#C41E3A] text-white text-xs rounded-full">
                {videos.filter(v => tab === 'all' || v.status === tab).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Videos Grid */}
      <div className="space-y-4">
        {filteredVideos.length === 0 ? (
          <div className="text-center py-12">
            <File className="w-12 h-12 text-[#E2E5ED] mx-auto mb-4" />
            <p className="text-[#64748B] font-semibold">No videos found</p>
          </div>
        ) : (
          filteredVideos.map(video => (
            <div key={video.id} className="bg-white rounded-xl border border-[#E2E5ED] p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-blue-50 w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Play className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#0F172A]">{video.title}</h3>
                      <p className="text-sm text-[#64748B]">{video.description}</p>
                    </div>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(video.status)}`}>
                  {video.status.charAt(0).toUpperCase() + video.status.slice(1)}
                </span>
              </div>

              <div className="grid grid-cols-5 gap-4 mb-4 pt-4 border-t border-[#E2E5ED]">
                <div>
                  <p className="text-xs font-semibold text-[#64748B] mb-1">Duration</p>
                  <p className="text-sm font-semibold text-[#0F172A]">{video.duration} min</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#64748B] mb-1">File Size</p>
                  <p className="text-sm font-semibold text-[#0F172A]">{video.size}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#64748B] mb-1">Uploaded</p>
                  <p className="text-sm font-semibold text-[#0F172A]">{video.uploadedDate}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#64748B] mb-1">Views</p>
                  <p className="text-sm font-semibold text-[#0F172A]">{video.views}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#64748B] mb-1">Assessment</p>
                  <div className="flex items-center gap-1">
                    {video.assessmentLinked ? (
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-yellow-600" />
                    )}
                    <p className="text-sm font-semibold text-[#0F172A]">{video.assessmentLinked ? 'Linked' : 'None'}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                {video.status === 'draft' && (
                  <button
                    onClick={() => handlePublishVideo(video.id)}
                    className="flex-1 px-4 py-2 bg-green-100 hover:bg-green-200 text-green-700 rounded-lg font-semibold text-sm transition-colors"
                  >
                    Publish
                  </button>
                )}
                <button
                  onClick={() => handleArchiveVideo(video.id)}
                  className="flex-1 px-4 py-2 border border-[#E2E5ED] hover:bg-[#F4F5FA] text-[#0F172A] rounded-lg font-semibold text-sm transition-colors"
                >
                  {video.status === 'archived' ? 'Unarchive' : 'Archive'}
                </button>
                <button className="px-4 py-2 border border-[#E2E5ED] hover:bg-[#F4F5FA] text-[#0F172A] rounded-lg transition-colors">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteVideo(video.id)}
                  className="px-4 py-2 border border-red-200 hover:bg-red-50 text-red-600 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-4 gap-4 pt-6">
        <div className="bg-white rounded-xl border border-[#E2E5ED] p-4">
          <p className="text-xs font-semibold text-[#64748B] mb-2">Total Videos</p>
          <p className="text-2xl font-bold text-[#0F172A]">{videos.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-[#E2E5ED] p-4">
          <p className="text-xs font-semibold text-[#64748B] mb-2">Published</p>
          <p className="text-2xl font-bold text-green-600">{videos.filter(v => v.status === 'published').length}</p>
        </div>
        <div className="bg-white rounded-xl border border-[#E2E5ED] p-4">
          <p className="text-xs font-semibold text-[#64748B] mb-2">Total Views</p>
          <p className="text-2xl font-bold text-[#0F172A]">{videos.reduce((sum, v) => sum + v.views, 0)}</p>
        </div>
        <div className="bg-white rounded-xl border border-[#E2E5ED] p-4">
          <p className="text-xs font-semibold text-[#64748B] mb-2">Total Duration</p>
          <p className="text-2xl font-bold text-[#0F172A]">{videos.reduce((sum, v) => sum + v.duration, 0)} min</p>
        </div>
      </div>
    </div>
  )
}
