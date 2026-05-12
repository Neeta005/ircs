// User Types
export interface User {
  id: string
  registrationNumber: string
  name: string
  email: string
  phone: string
  dob: string
  photo?: string // Base64 encoded
  state: 'registered' | 'payment_pending' | 'training' | 'assessed' | 'completed'
  createdAt: string
  updatedAt: string
}

export interface UserSession {
  userId: string
  token: string
  refreshToken: string
  expiresAt: number
  deviceId: string
}

// Training/Course Types
export interface Question {
  id: string
  text: string
  options: string[]
  correctAnswer: number
  explanation: string
}

export interface Course {
  id: string
  name: string
  description: string
  videoUrl: string
  duration: number // minutes
  trainingCenter: string
  mode: 'online' | 'offline'
  assessmentQuestions: Question[]
  prerequisites?: string[]
}

export interface UserProgress {
  userId: string
  courseId: string
  videosCompleted: boolean
  videoWatchTime: number
  videoCompletedAt?: string
  assessmentScore?: number
  assessmentCompletedAt?: string
  certificateId?: string
  completedAt?: string
  lastAccessedAt: string
}

export interface VideoProgress {
  userId: string
  courseId: string
  currentTime: number
  totalDuration: number
  watchPercentage: number
  segments: VideoSegment[]
  lastUpdated: string
}

export interface VideoSegment {
  startTime: number
  endTime: number
  watched: boolean
  timestamp: string
}

// Certificate Types
export interface Certificate {
  id: string
  certificateNumber: string
  userId: string
  courseId: string
  userName: string
  courseName: string
  issueDate: string
  expiryDate?: string
  photoHash: string
  digitalSignature: string
  qrCode: string
  verificationHash: string
  watermarkImageUrl?: string
}

export interface CertificateVerification {
  certificateId: string
  certificateNumber: string
  isValid: boolean
  issueDate: string
  userId: string
  userName: string
  verificationHash: string
  signatureValid: boolean
}

// Assessment Types
export interface AssessmentSession {
  id: string
  userId: string
  courseId: string
  startTime: number
  endTime?: number
  answers: Map<string, number> // questionId -> selectedOptionIndex
  tabSwitchCount: number
  webcamStatus: 'active' | 'inactive' | 'unavailable'
  warnings: AssessmentWarning[]
  score?: number
  passed?: boolean
  submittedAt?: string
}

export interface AssessmentWarning {
  type: 'tab-switch' | 'webcam-off' | 'suspicious-activity'
  timestamp: string
  details: string
}

// Payment Types
export interface Payment {
  id: string
  userId: string
  courseId: string
  amount: number
  currency: string
  method: 'upi' | 'card' | 'wallet' | 'bank'
  status: 'pending' | 'completed' | 'failed' | 'refunded'
  transactionId: string
  reference: string
  createdAt: string
  completedAt?: string
  metadata?: Record<string, any>
}

export interface PaymentReceipt {
  id: string
  paymentId: string
  userId: string
  courseId: string
  amount: number
  status: string
  timestamp: string
  reference: string
  auditTrail: string
}

// Audit Log Types
export interface AuditLog {
  id: string
  userId: string
  action: string
  resource: string
  resourceId: string
  status: 'success' | 'failure'
  timestamp: string
  ipAddress: string
  deviceId: string
  userAgent: string
  metadata?: Record<string, any>
  errorMessage?: string
}

// Registration Form Types
export interface RegistrationFormData {
  // Step 1: Personal Details
  fullName: string
  dob: string
  fatherName: string
  gender: string
  bloodGroup: string
  address: string
  city: string
  district: string
  state: string
  pinCode: string
  phone: string
  email: string
  educationQualification: string
  photo?: string // Base64

  // Step 2: Training Selection
  trainingProgramId: string
  trainingCenterId: string
  trainingMode: 'online' | 'offline'
  trainingDate?: string

  // Step 3: OTP & Verification
  otp?: string
  agreedToTerms: boolean
  agreedToPrivacy: boolean
}

// Login Form Types
export interface LoginFormData {
  registrationNumber: string
  password?: string
  dob?: string
  otp?: string
  securityCode?: string
}

// Device Fingerprint
export interface DeviceFingerprint {
  deviceId: string
  userAgent: string
  ipAddress: string
  screenResolution: string
  timezone: string
  language: string
  timestamp: string
}

// Response Types
export interface ApiResponse<T = any> {
  success: boolean
  message: string
  data?: T
  error?: string
  timestamp: string
}

export interface ErrorResponse {
  success: false
  message: string
  error: string
  code: string
  details?: Record<string, any>
  timestamp: string
}

// Pagination
export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}
