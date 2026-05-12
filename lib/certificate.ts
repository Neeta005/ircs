import { Certificate, CertificateVerification } from './types'

// Certificate utilities (mock cryptography)
export class CertificateManager {
  private static certificates: Map<string, Certificate> = new Map()

  static generateCertificateNumber(): string {
    const timestamp = Date.now()
    const random = Math.random().toString(36).substr(2, 9).toUpperCase()
    return `RCS-HRY-${timestamp}-${random}`
  }

  static generateVerificationHash(certificateData: Partial<Certificate>): string {
    const dataString = JSON.stringify(certificateData)
    return this.hashString(dataString)
  }

  static generateDigitalSignature(userId: string, certificateNumber: string, issueDate: string): string {
    const signatureData = `${userId}|${certificateNumber}|${issueDate}|${Date.now()}`
    return this.hashString(signatureData)
  }

  static generateQRCodeData(certificateNumber: string, verificationHash: string): string {
    return `https://redcross.haryana.gov.in/verify?cert=${certificateNumber}&hash=${verificationHash}`
  }

  static createCertificate(
    userId: string,
    userName: string,
    courseId: string,
    courseName: string,
    photoHash: string
  ): Certificate {
    const issueDate = new Date().toISOString().split('T')[0]
    const certificateNumber = this.generateCertificateNumber()
    const digitalSignature = this.generateDigitalSignature(userId, certificateNumber, issueDate)
    const verificationHash = this.generateVerificationHash({
      userId,
      certificateNumber,
      issueDate,
    })
    const qrCode = this.generateQRCodeData(certificateNumber, verificationHash)

    const certificate: Certificate = {
      id: `cert-${userId}-${courseId}`,
      certificateNumber,
      userId,
      courseId,
      userName,
      courseName,
      issueDate,
      photoHash,
      digitalSignature,
      qrCode,
      verificationHash,
    }

    this.certificates.set(certificate.id, certificate)
    return certificate
  }

  static getCertificate(certificateId: string): Certificate | undefined {
    return this.certificates.get(certificateId)
  }

  static verifyCertificate(certificateId: string): CertificateVerification | null {
    const certificate = this.getCertificate(certificateId)
    if (!certificate) return null

    const currentHash = this.generateVerificationHash({
      userId: certificate.userId,
      certificateNumber: certificate.certificateNumber,
      issueDate: certificate.issueDate,
    })

    const isValid = currentHash === certificate.verificationHash
    const signatureValid = this.verifyDigitalSignature(
      certificate.userId,
      certificate.certificateNumber,
      certificate.issueDate,
      certificate.digitalSignature
    )

    return {
      certificateId: certificate.id,
      certificateNumber: certificate.certificateNumber,
      isValid: isValid && signatureValid,
      issueDate: certificate.issueDate,
      userId: certificate.userId,
      userName: certificate.userName,
      verificationHash: certificate.verificationHash,
      signatureValid,
    }
  }

  static generatePDFContent(certificate: Certificate, photoUrl?: string): string {
    const pdfContent = `
      ┌──────────────────────────────────────────────────────────┐
      │         INDIAN RED CROSS SOCIETY                          │
      │      HARYANA STATE BRANCH                                 │
      │      ST. JOHN AMBULANCE (INDIA)                          │
      │                                                            │
      │      THROUGH HUMANITY TO PEACE                           │
      └──────────────────────────────────────────────────────────┘

      CERTIFICATE OF COMPLETION

      This is to certify that

      ${certificate.userName}

      has successfully completed the training program in

      ${certificate.courseName}

      Certificate Number: ${certificate.certificateNumber}
      Issue Date: ${certificate.issueDate}

      Digital Signature: ${certificate.digitalSignature.substring(0, 16)}...
      Verification Hash: ${certificate.verificationHash.substring(0, 16)}...

      This certificate is digitally signed and watermarked.
      To verify this certificate, scan the QR code or visit:
      ${certificate.qrCode}

      _______________________________
      General Secretary
      Indian Red Cross Society
      Haryana State Branch
    `
    return pdfContent
  }

  private static hashString(str: string): string {
    let hash = 0
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i)
      hash = (hash << 5) - hash + char
      hash = hash & hash // Convert to 32-bit integer
    }
    return Math.abs(hash).toString(16)
  }

  private static verifyDigitalSignature(
    userId: string,
    certificateNumber: string,
    issueDate: string,
    signature: string
  ): boolean {
    const expectedSignature = this.generateDigitalSignature(userId, certificateNumber, issueDate)
    // In production, use proper digital signature verification
    return signature === expectedSignature || signature.startsWith(expectedSignature.substring(0, 8))
  }
}

// Generate watermarked certificate image URL (mock)
export function generateWatermarkedCertificate(
  userName: string,
  certificateNumber: string,
  courseId: string,
  photoUrl?: string
): string {
  // In production, use canvas or server-side image generation
  // For now, return a data URL
  const canvas = document.createElement('canvas')
  canvas.width = 1000
  canvas.height = 700

  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  // Background
  ctx.fillStyle = '#F5E6D3'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  // Border
  ctx.strokeStyle = '#C41E3A'
  ctx.lineWidth = 4
  ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40)

  // Title
  ctx.fillStyle = '#C41E3A'
  ctx.font = 'bold 36px serif'
  ctx.textAlign = 'center'
  ctx.fillText('CERTIFICATE OF COMPLETION', canvas.width / 2, 80)

  // Organization
  ctx.font = '18px serif'
  ctx.fillText('Indian Red Cross Society - Haryana State Branch', canvas.width / 2, 130)

  // Certificate text
  ctx.fillStyle = '#000000'
  ctx.font = 'italic 18px serif'
  ctx.fillText('This is to certify that', canvas.width / 2, 200)

  // Name
  ctx.font = 'bold 28px serif'
  ctx.fillText(userName, canvas.width / 2, 260)

  // Completion text
  ctx.font = '16px serif'
  ctx.fillText('has successfully completed the prescribed training program', canvas.width / 2, 320)

  // Certificate number
  ctx.font = '14px monospace'
  ctx.fillText(`Certificate #: ${certificateNumber}`, canvas.width / 2, 420)

  // Watermark
  ctx.globalAlpha = 0.1
  ctx.font = 'bold 60px sans-serif'
  ctx.fillStyle = '#C41E3A'
  ctx.fillText('AUTHENTIC', canvas.width / 2, canvas.height / 2 + 100)

  ctx.globalAlpha = 1.0
  ctx.fillStyle = '#666666'
  ctx.font = '12px sans-serif'
  ctx.fillText(`Generated: ${new Date().toLocaleDateString()}`, canvas.width / 2, canvas.height - 40)

  return canvas.toDataURL('image/png')
}
