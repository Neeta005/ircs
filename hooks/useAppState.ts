'use client'

import { useState, useCallback } from 'react'
import { User, Course, UserProgress, Certificate, AuditLog } from '@/lib/types'
import { SessionManager, OTPManager, DeviceFingerprint } from '@/lib/auth'
import { CertificateManager } from '@/lib/certificate'
import { AuditLogger } from '@/lib/fraud-detection'
import { SAMPLE_USER, SAMPLE_PROGRESS, getCourseById, SAMPLE_COURSES } from '@/lib/mock-data'

export interface AppContextState {
  // Auth
  currentUser: User | null
  isAuthenticated: boolean
  isLoading: boolean
  userSession: any | null

  // Registration
  registrationData: any | null

  // Courses & Progress
  courses: Course[]
  userProgress: Map<string, UserProgress>
  selectedCourse: Course | null

  // Certificates
  certificates: Map<string, Certificate>

  // UI State
  currentPage: string
}

const initialState: AppContextState = {
  currentUser: null,
  isAuthenticated: false,
  isLoading: false,
  userSession: null,
  registrationData: null,
  courses: SAMPLE_COURSES,
  userProgress: new Map(),
  selectedCourse: null,
  certificates: new Map(),
  currentPage: 'home',
}

export function useAppState() {
  const [state, setState] = useState<AppContextState>(initialState)

  // Auth Actions
  const login = useCallback((registrationNumber: string, password: string) => {
    // Mock login
    if (registrationNumber === SAMPLE_USER.registrationNumber) {
      const deviceId = DeviceFingerprint.getDeviceId()
      const session = SessionManager.createSession(SAMPLE_USER, deviceId)

      AuditLogger.log(SAMPLE_USER.id, 'LOGIN', 'user', SAMPLE_USER.id, 'success', { method: 'password' })

      setState(prev => ({
        ...prev,
        currentUser: SAMPLE_USER,
        isAuthenticated: true,
        userSession: session,
        currentPage: 'dashboard',
      }))

      return { success: true }
    }

    AuditLogger.log(registrationNumber, 'LOGIN', 'user', registrationNumber, 'failure', { method: 'password' })
    return { success: false, error: 'Invalid credentials' }
  }, [])

  const loginWithOTP = useCallback((registrationNumber: string, otp: string) => {
    if (registrationNumber === SAMPLE_USER.registrationNumber) {
      const verification = OTPManager.verifyOTP(SAMPLE_USER.id, otp)
      if (verification.valid) {
        const deviceId = DeviceFingerprint.getDeviceId()
        const session = SessionManager.createSession(SAMPLE_USER, deviceId)

        AuditLogger.log(SAMPLE_USER.id, 'LOGIN', 'user', SAMPLE_USER.id, 'success', { method: 'otp' })

        setState(prev => ({
          ...prev,
          currentUser: SAMPLE_USER,
          isAuthenticated: true,
          userSession: session,
          currentPage: 'dashboard',
        }))

        return { success: true }
      }
    }

    AuditLogger.log(registrationNumber, 'LOGIN', 'user', registrationNumber, 'failure', { method: 'otp' })
    return { success: false, error: 'Invalid OTP' }
  }, [])

  const logout = useCallback(() => {
    if (state.currentUser) {
      SessionManager.endSession(state.currentUser.id)
      AuditLogger.log(state.currentUser.id, 'LOGOUT', 'user', state.currentUser.id, 'success')
    }

    setState(prev => ({
      ...prev,
      currentUser: null,
      isAuthenticated: false,
      userSession: null,
      currentPage: 'home',
    }))
  }, [state.currentUser])

  const requestOTP = useCallback((registrationNumber: string) => {
    if (registrationNumber === SAMPLE_USER.registrationNumber) {
      const otp = OTPManager.generateOTP(SAMPLE_USER.id)
      console.log(`[Demo] OTP generated: ${otp}`)

      AuditLogger.log(SAMPLE_USER.id, 'REQUEST_OTP', 'user', SAMPLE_USER.id, 'success')

      return { success: true, otp } // Return OTP in demo only
    }

    return { success: false, error: 'User not found' }
  }, [])

  // Registration
  const saveRegistrationData = useCallback((data: any) => {
    setState(prev => ({
      ...prev,
      registrationData: data,
    }))
  }, [])

  const completeRegistration = useCallback((data: any) => {
    // Create new user
    const newUser: User = {
      id: `user-${data.registrationNumber || Date.now()}`,
      registrationNumber: data.registrationNumber || '',
      name: data.fullName || '',
      email: data.email || '',
      phone: data.phone || '',
      dob: data.dob || '',
      state: 'payment_pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    AuditLogger.log(newUser.id, 'REGISTER', 'user', newUser.id, 'success', { registrationNumber: data.registrationNumber })

    setState(prev => ({
      ...prev,
      currentUser: newUser,
      registrationData: data,
      isAuthenticated: true,
    }))

    return newUser
  }, [])

  // Course Selection
  const selectCourse = useCallback((courseId: string) => {
    const course = getCourseById(courseId)
    if (course) {
      setState(prev => ({
        ...prev,
        selectedCourse: course,
      }))
      return course
    }
    return null
  }, [])

  // Progress Tracking
  const updateUserProgress = useCallback((courseId: string, progress: Partial<UserProgress>) => {
    setState(prev => {
      const key = courseId
      const existing = prev.userProgress.get(key) || SAMPLE_PROGRESS
      const updated = { ...existing, ...progress, lastAccessedAt: new Date().toISOString() }

      const newProgress = new Map(prev.userProgress)
      newProgress.set(key, updated)

      if (state.currentUser) {
        AuditLogger.log(state.currentUser.id, 'UPDATE_PROGRESS', 'course', courseId, 'success', { progress: updated })
      }

      return {
        ...prev,
        userProgress: newProgress,
      }
    })
  }, [state.currentUser])

  const markCourseComplete = useCallback((courseId: string) => {
    setState(prev => {
      const key = courseId
      const existing = prev.userProgress.get(key) || SAMPLE_PROGRESS

      const certificate = CertificateManager.createCertificate(
        state.currentUser?.id || '',
        state.currentUser?.name || '',
        courseId,
        state.selectedCourse?.name || '',
        'photo_hash_xxx'
      )

      const newProgress = new Map(prev.userProgress)
      newProgress.set(key, {
        ...existing,
        completedAt: new Date().toISOString(),
        certificateId: certificate.id,
      })

      const newCertificates = new Map(prev.certificates)
      newCertificates.set(certificate.id, certificate)

      if (state.currentUser) {
        AuditLogger.log(state.currentUser.id, 'COMPLETE_COURSE', 'course', courseId, 'success', { certificateId: certificate.id })
      }

      return {
        ...prev,
        userProgress: newProgress,
        certificates: newCertificates,
      }
    })
  }, [state.currentUser, state.selectedCourse])

  const getCertificate = useCallback((certificateId: string) => {
    return state.certificates.get(certificateId) || null
  }, [state.certificates])

  // Navigation
  const setCurrentPage = useCallback((page: string) => {
    setState(prev => ({
      ...prev,
      currentPage: page,
    }))
  }, [])

  return {
    state,
    // Auth
    login,
    loginWithOTP,
    logout,
    requestOTP,
    // Registration
    saveRegistrationData,
    completeRegistration,
    // Courses
    selectCourse,
    // Progress
    updateUserProgress,
    markCourseComplete,
    getCertificate,
    // Navigation
    setCurrentPage,
  }
}
