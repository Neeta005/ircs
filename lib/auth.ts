import { UserSession, User } from './types'

const SESSION_TIMEOUT = 15 * 60 * 1000 // 15 minutes
const MOCK_OTP = '123456'

// JWT-like token generation (mock)
export function generateToken(userId: string, expiresIn: number = SESSION_TIMEOUT): string {
  const payload = {
    userId,
    iat: Date.now(),
    exp: Date.now() + expiresIn,
  }
  // In production, use proper JWT signing
  return Buffer.from(JSON.stringify(payload)).toString('base64')
}

export function verifyToken(token: string): { valid: boolean; userId?: string } {
  try {
    const payload = JSON.parse(Buffer.from(token, 'base64').toString())
    if (payload.exp < Date.now()) {
      return { valid: false }
    }
    return { valid: true, userId: payload.userId }
  } catch (error) {
    return { valid: false }
  }
}

// Session Management
export class SessionManager {
  private static sessions: Map<string, UserSession> = new Map()

  static createSession(user: User, deviceId: string): UserSession {
    const token = generateToken(user.id)
    const refreshToken = generateToken(user.id, SESSION_TIMEOUT * 2)

    const session: UserSession = {
      userId: user.id,
      token,
      refreshToken,
      expiresAt: Date.now() + SESSION_TIMEOUT,
      deviceId,
    }

    this.sessions.set(user.id, session)
    return session
  }

  static validateSession(userId: string, token: string): boolean {
    const session = this.sessions.get(userId)
    if (!session) return false

    if (session.token !== token) return false
    if (session.expiresAt < Date.now()) {
      this.sessions.delete(userId)
      return false
    }

    return true
  }

  static refreshSession(userId: string, refreshToken: string): UserSession | null {
    const session = this.sessions.get(userId)
    if (!session || session.refreshToken !== refreshToken) {
      return null
    }

    const newToken = generateToken(userId)
    const newRefreshToken = generateToken(userId, SESSION_TIMEOUT * 2)

    const updatedSession: UserSession = {
      ...session,
      token: newToken,
      refreshToken: newRefreshToken,
      expiresAt: Date.now() + SESSION_TIMEOUT,
    }

    this.sessions.set(userId, updatedSession)
    return updatedSession
  }

  static endSession(userId: string): void {
    this.sessions.delete(userId)
  }

  static isSessionExpired(userId: string): boolean {
    const session = this.sessions.get(userId)
    return !session || session.expiresAt < Date.now()
  }

  static getSessionExpiresIn(userId: string): number {
    const session = this.sessions.get(userId)
    if (!session) return 0
    return Math.max(0, session.expiresAt - Date.now())
  }
}

// OTP Management
export class OTPManager {
  private static otps: Map<string, { code: string; expiresAt: number; attempts: number }> = new Map()
  private static readonly OTP_EXPIRY = 10 * 60 * 1000 // 10 minutes
  private static readonly MAX_ATTEMPTS = 3

  static generateOTP(userId: string): string {
    // For demo purposes, always return the mock OTP
    // In production, generate a random 6-digit number
    const otp = MOCK_OTP

    this.otps.set(userId, {
      code: otp,
      expiresAt: Date.now() + this.OTP_EXPIRY,
      attempts: 0,
    })

    return otp
  }

  static verifyOTP(userId: string, otp: string): { valid: boolean; message: string } {
    const storedOtp = this.otps.get(userId)

    if (!storedOtp) {
      return { valid: false, message: 'OTP not generated or expired' }
    }

    if (storedOtp.expiresAt < Date.now()) {
      this.otps.delete(userId)
      return { valid: false, message: 'OTP expired' }
    }

    if (storedOtp.attempts >= this.MAX_ATTEMPTS) {
      this.otps.delete(userId)
      return { valid: false, message: 'Maximum attempts exceeded' }
    }

    if (storedOtp.code !== otp) {
      storedOtp.attempts++
      return { valid: false, message: `Invalid OTP. ${this.MAX_ATTEMPTS - storedOtp.attempts} attempts remaining` }
    }

    this.otps.delete(userId)
    return { valid: true, message: 'OTP verified successfully' }
  }

  static invalidateOTP(userId: string): void {
    this.otps.delete(userId)
  }

  static getAttemptsRemaining(userId: string): number {
    const storedOtp = this.otps.get(userId)
    if (!storedOtp) return this.MAX_ATTEMPTS
    return Math.max(0, this.MAX_ATTEMPTS - storedOtp.attempts)
  }
}

// Device Fingerprinting
export class DeviceFingerprint {
  static generateFingerprint(): string {
    const screenResolution = `${window.innerWidth}x${window.innerHeight}`
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone
    const language = navigator.language
    const userAgent = navigator.userAgent

    const fingerprintData = `${screenResolution}|${timezone}|${language}|${userAgent}`
    return btoa(fingerprintData) // Base64 encode
  }

  static getDeviceId(): string {
    let deviceId = localStorage.getItem('device_id')
    if (!deviceId) {
      deviceId = `device_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      localStorage.setItem('device_id', deviceId)
    }
    return deviceId
  }

  static getCurrentDeviceInfo() {
    return {
      deviceId: this.getDeviceId(),
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
      screenResolution: typeof window !== 'undefined' ? `${window.innerWidth}x${window.innerHeight}` : '',
      timezone: typeof Intl !== 'undefined' ? Intl.DateTimeFormat().resolvedOptions().timeZone : '',
      language: typeof navigator !== 'undefined' ? navigator.language : '',
      timestamp: new Date().toISOString(),
    }
  }
}
