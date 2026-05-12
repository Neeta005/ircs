import { ApiResponse, ErrorResponse } from './types'
import { AuditLogger } from './fraud-detection'

// API Service Layer with error handling and audit logging
export class APIService {
  private static readonly BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api'
  private static readonly REQUEST_TIMEOUT = 30000 // 30 seconds

  static async request<T>(
    endpoint: string,
    options: RequestInit = {},
    auditContext?: { userId: string; action: string; resource: string }
  ): Promise<ApiResponse<T>> {
    const url = `${this.BASE_URL}${endpoint}`

    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), this.REQUEST_TIMEOUT)

      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        const errorData: ErrorResponse = await response.json().catch(() => ({
          success: false,
          message: `HTTP ${response.status}`,
          error: 'Request failed',
          code: `HTTP_${response.status}`,
          timestamp: new Date().toISOString(),
        }))

        if (auditContext) {
          AuditLogger.log(
            auditContext.userId,
            auditContext.action,
            auditContext.resource,
            endpoint,
            'failure',
            { status: response.status },
            errorData.error
          )
        }

        throw new Error(errorData.message)
      }

      const data: ApiResponse<T> = await response.json()

      if (auditContext) {
        AuditLogger.log(auditContext.userId, auditContext.action, auditContext.resource, endpoint, 'success')
      }

      return data
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'

      if (auditContext) {
        AuditLogger.log(
          auditContext.userId,
          auditContext.action,
          auditContext.resource,
          endpoint,
          'failure',
          {},
          errorMessage
        )
      }

      return {
        success: false,
        message: 'Request failed',
        error: errorMessage,
        timestamp: new Date().toISOString(),
      }
    }
  }

  static async get<T>(endpoint: string, auditContext?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'GET' }, auditContext)
  }

  static async post<T>(endpoint: string, data?: any, auditContext?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'POST', body: JSON.stringify(data) }, auditContext)
  }

  static async put<T>(endpoint: string, data?: any, auditContext?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'PUT', body: JSON.stringify(data) }, auditContext)
  }

  static async delete<T>(endpoint: string, auditContext?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE' }, auditContext)
  }
}

// Auth API Service
export class AuthService {
  static async login(registrationNumber: string, password: string, userId: string) {
    return APIService.post('/auth/login', { registrationNumber, password }, {
      userId,
      action: 'LOGIN',
      resource: 'auth',
    })
  }

  static async loginWithOTP(registrationNumber: string, otp: string, userId: string) {
    return APIService.post('/auth/login-otp', { registrationNumber, otp }, {
      userId,
      action: 'LOGIN_OTP',
      resource: 'auth',
    })
  }

  static async requestOTP(registrationNumber: string, userId: string) {
    return APIService.post('/auth/request-otp', { registrationNumber }, {
      userId,
      action: 'REQUEST_OTP',
      resource: 'auth',
    })
  }

  static async refreshToken(token: string, userId: string) {
    return APIService.post('/auth/refresh', { token }, {
      userId,
      action: 'REFRESH_TOKEN',
      resource: 'auth',
    })
  }

  static async logout(userId: string) {
    return APIService.post('/auth/logout', {}, {
      userId,
      action: 'LOGOUT',
      resource: 'auth',
    })
  }
}

// User API Service
export class UserService {
  static async register(userData: any, userId: string) {
    return APIService.post('/users/register', userData, {
      userId,
      action: 'REGISTER',
      resource: 'user',
    })
  }

  static async getProfile(userId: string) {
    return APIService.get(`/users/${userId}/profile`, {
      userId,
      action: 'GET_PROFILE',
      resource: 'user',
    })
  }

  static async updateProfile(userId: string, data: any) {
    return APIService.put(`/users/${userId}/profile`, data, {
      userId,
      action: 'UPDATE_PROFILE',
      resource: 'user',
    })
  }
}

// Course API Service
export class CourseService {
  static async getCourses(userId: string) {
    return APIService.get('/courses', {
      userId,
      action: 'GET_COURSES',
      resource: 'course',
    })
  }

  static async getCourse(courseId: string, userId: string) {
    return APIService.get(`/courses/${courseId}`, {
      userId,
      action: 'GET_COURSE',
      resource: 'course',
    })
  }

  static async getProgress(userId: string, courseId: string) {
    return APIService.get(`/courses/${courseId}/progress/${userId}`, {
      userId,
      action: 'GET_PROGRESS',
      resource: 'course',
    })
  }

  static async updateProgress(userId: string, courseId: string, progressData: any) {
    return APIService.put(`/courses/${courseId}/progress/${userId}`, progressData, {
      userId,
      action: 'UPDATE_PROGRESS',
      resource: 'course',
    })
  }
}

// Payment API Service
export class PaymentService {
  static async createPayment(userId: string, paymentData: any) {
    return APIService.post('/payments', paymentData, {
      userId,
      action: 'CREATE_PAYMENT',
      resource: 'payment',
    })
  }

  static async verifyPayment(userId: string, paymentId: string) {
    return APIService.get(`/payments/${paymentId}/verify`, {
      userId,
      action: 'VERIFY_PAYMENT',
      resource: 'payment',
    })
  }

  static async getPaymentHistory(userId: string) {
    return APIService.get(`/payments/user/${userId}`, {
      userId,
      action: 'GET_PAYMENT_HISTORY',
      resource: 'payment',
    })
  }

  static async refund(userId: string, paymentId: string, reason: string) {
    return APIService.post(`/payments/${paymentId}/refund`, { reason }, {
      userId,
      action: 'REFUND_PAYMENT',
      resource: 'payment',
    })
  }
}

// Certificate API Service
export class CertificateService {
  static async generateCertificate(userId: string, courseId: string) {
    return APIService.post('/certificates/generate', { userId, courseId }, {
      userId,
      action: 'GENERATE_CERTIFICATE',
      resource: 'certificate',
    })
  }

  static async getCertificate(userId: string, certificateId: string) {
    return APIService.get(`/certificates/${certificateId}`, {
      userId,
      action: 'GET_CERTIFICATE',
      resource: 'certificate',
    })
  }

  static async verifyCertificate(certificateNumber: string, userId: string) {
    return APIService.get(`/certificates/verify/${certificateNumber}`, {
      userId,
      action: 'VERIFY_CERTIFICATE',
      resource: 'certificate',
    })
  }

  static async downloadCertificate(userId: string, certificateId: string) {
    return APIService.get(`/certificates/${certificateId}/download`, {
      userId,
      action: 'DOWNLOAD_CERTIFICATE',
      resource: 'certificate',
    })
  }

  static async listUserCertificates(userId: string) {
    return APIService.get(`/certificates/user/${userId}`, {
      userId,
      action: 'LIST_CERTIFICATES',
      resource: 'certificate',
    })
  }
}

// Assessment API Service
export class AssessmentService {
  static async getAssessment(userId: string, courseId: string) {
    return APIService.get(`/assessments/course/${courseId}`, {
      userId,
      action: 'GET_ASSESSMENT',
      resource: 'assessment',
    })
  }

  static async submitAssessment(userId: string, courseId: string, answers: any, sessionData: any) {
    return APIService.post(`/assessments/submit`, { userId, courseId, answers, sessionData }, {
      userId,
      action: 'SUBMIT_ASSESSMENT',
      resource: 'assessment',
    })
  }

  static async getAssessmentResults(userId: string, courseId: string) {
    return APIService.get(`/assessments/course/${courseId}/results/${userId}`, {
      userId,
      action: 'GET_RESULTS',
      resource: 'assessment',
    })
  }
}

// Audit API Service
export class AuditService {
  static async getAuditLogs(userId: string) {
    return APIService.get(`/audit/user/${userId}`, {
      userId,
      action: 'GET_AUDIT_LOGS',
      resource: 'audit',
    })
  }

  static async getAllAuditLogs(userId: string) {
    return APIService.get('/audit/logs', {
      userId,
      action: 'GET_ALL_LOGS',
      resource: 'audit',
    })
  }
}
