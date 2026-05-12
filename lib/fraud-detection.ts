import { AssessmentWarning, AssessmentSession, AuditLog } from './types'

export class FraudDetection {
  private static tabSwitchAlerts: Map<string, number> = new Map()
  private static suspiciousActivities: Map<string, number> = new Map()

  // Tab/Window Visibility Detection
  static detectTabSwitch(sessionId: string): boolean {
    if (typeof document === 'undefined') return false

    const isHidden =
      document.hidden ||
      (document as any).webkitHidden ||
      (document as any).mozHidden ||
      (document as any).msHidden

    if (isHidden) {
      const currentCount = this.tabSwitchAlerts.get(sessionId) || 0
      this.tabSwitchAlerts.set(sessionId, currentCount + 1)
      return true
    }

    return false
  }

  // Webcam Detection
  static async detectWebcam(): Promise<'active' | 'inactive' | 'unavailable'> {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        return 'unavailable'
      }

      // Try to get available devices
      const devices = await navigator.mediaDevices.enumerateDevices()
      const hasCamera = devices.some(device => device.kind === 'videoinput')

      return hasCamera ? 'active' : 'inactive'
    } catch (error) {
      return 'unavailable'
    }
  }

  // IP-based Activity Detection
  static trackIPActivity(userId: string, ipAddress: string): boolean {
    const key = `${userId}-${ipAddress}`
    const count = this.suspiciousActivities.get(key) || 0

    if (count > 5) {
      return true // Suspicious
    }

    this.suspiciousActivities.set(key, count + 1)
    return false
  }

  // Unusual behavior detection
  static detectUnusualBehavior(sessionData: Partial<AssessmentSession>): AssessmentWarning[] {
    const warnings: AssessmentWarning[] = []

    if (sessionData.tabSwitchCount && sessionData.tabSwitchCount > 2) {
      warnings.push({
        type: 'tab-switch',
        timestamp: new Date().toISOString(),
        details: `Multiple tab switches detected: ${sessionData.tabSwitchCount}`,
      })
    }

    if (sessionData.webcamStatus === 'inactive' || sessionData.webcamStatus === 'unavailable') {
      warnings.push({
        type: 'webcam-off',
        timestamp: new Date().toISOString(),
        details: 'Webcam is not active during assessment',
      })
    }

    return warnings
  }

  // Reset counters
  static resetSessionFraudDetection(sessionId: string): void {
    this.tabSwitchAlerts.delete(sessionId)
  }

  // Get fraud score (0-100)
  static calculateFraudScore(warnings: AssessmentWarning[]): number {
    let score = 0

    warnings.forEach(warning => {
      switch (warning.type) {
        case 'tab-switch':
          score += 25
          break
        case 'webcam-off':
          score += 15
          break
        case 'suspicious-activity':
          score += 35
          break
      }
    })

    return Math.min(100, score)
  }

  // Check if assessment should be flagged for review
  static shouldFlagAssessmentForReview(fraudScore: number, warningCount: number): boolean {
    return fraudScore >= 50 || warningCount >= 3
  }
}

// Audit Logging System
export class AuditLogger {
  private static logs: AuditLog[] = []
  private static readonly MAX_LOGS = 10000

  static log(
    userId: string,
    action: string,
    resource: string,
    resourceId: string,
    status: 'success' | 'failure',
    metadata?: Record<string, any>,
    errorMessage?: string
  ): AuditLog {
    const deviceInfo = this.getDeviceInfo()

    const auditLog: AuditLog = {
      id: `log_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId,
      action,
      resource,
      resourceId,
      status,
      timestamp: new Date().toISOString(),
      ipAddress: deviceInfo.ipAddress,
      deviceId: deviceInfo.deviceId,
      userAgent: deviceInfo.userAgent,
      metadata,
      errorMessage,
    }

    this.logs.push(auditLog)

    // Keep logs manageable in memory
    if (this.logs.length > this.MAX_LOGS) {
      this.logs = this.logs.slice(-this.MAX_LOGS)
    }

    console.log('[Audit]', auditLog)
    return auditLog
  }

  static getLogsForUser(userId: string, limit: number = 100): AuditLog[] {
    return this.logs
      .filter(log => log.userId === userId)
      .slice(-limit)
      .reverse()
  }

  static getLogsForResource(resource: string, resourceId: string): AuditLog[] {
    return this.logs
      .filter(log => log.resource === resource && log.resourceId === resourceId)
      .reverse()
  }

  static getFailedAttempts(userId: string, action: string, timeWindowMs: number = 3600000): number {
    const cutoffTime = Date.now() - timeWindowMs
    return this.logs.filter(
      log =>
        log.userId === userId &&
        log.action === action &&
        log.status === 'failure' &&
        new Date(log.timestamp).getTime() > cutoffTime
    ).length
  }

  static getAllLogs(): AuditLog[] {
    return [...this.logs].reverse()
  }

  private static getDeviceInfo() {
    return {
      deviceId: typeof localStorage !== 'undefined' ? localStorage.getItem('device_id') || 'unknown' : 'unknown',
      ipAddress: '192.168.1.1', // Mock IP in demo
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
    }
  }
}

// Biometric Data Handler (Mock)
export class BiometricHandler {
  static async captureFaceBiometric(): Promise<string | null> {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        console.warn('Camera access not available')
        return null
      }

      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      const video = document.createElement('video')
      video.srcObject = stream

      // Wait for video to load
      await new Promise(resolve => {
        video.onloadedmetadata = resolve
      })

      // Capture frame
      const canvas = document.createElement('canvas')
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight

      const ctx = canvas.getContext('2d')
      if (!ctx) return null

      ctx.drawImage(video, 0, 0)

      // Stop the stream
      stream.getTracks().forEach(track => track.stop())

      return canvas.toDataURL('image/jpeg')
    } catch (error) {
      console.error('Biometric capture failed:', error)
      return null
    }
  }

  static generateBiometricHash(photoData: string): string {
    // In production, use proper hashing or send to biometric verification service
    let hash = 0
    for (let i = 0; i < photoData.length; i++) {
      const char = photoData.charCodeAt(i)
      hash = (hash << 5) - hash + char
      hash = hash & hash
    }
    return Math.abs(hash).toString(16).padStart(16, '0')
  }

  static verifyBiometricMatch(photoHash1: string, photoHash2: string): boolean {
    // In production, use ML-based face recognition API
    // For demo, return true if hashes are identical
    return photoHash1 === photoHash2
  }
}

// Payment Fraud Detection
export class PaymentFraudDetection {
  private static paymentAttempts: Map<string, Array<{ timestamp: number; amount: number }>> = new Map()

  static trackPaymentAttempt(userId: string, amount: number): boolean {
    const key = userId
    const attempts = this.paymentAttempts.get(key) || []

    // Check for too many attempts in short time
    const recentAttempts = attempts.filter(a => Date.now() - a.timestamp < 3600000) // Last hour
    if (recentAttempts.length > 5) {
      return true // Suspicious
    }

    // Check for unusual amounts
    if (amount > 10000) {
      return true // Flag high amounts
    }

    attempts.push({ timestamp: Date.now(), amount })
    this.paymentAttempts.set(key, attempts)

    return false
  }

  static isPaymentApproved(
    userId: string,
    amount: number,
    paymentMethod: string
  ): { approved: boolean; reason?: string } {
    const isSuspicious = this.trackPaymentAttempt(userId, amount)

    if (isSuspicious) {
      return { approved: false, reason: 'Payment flagged for manual review' }
    }

    return { approved: true }
  }
}
