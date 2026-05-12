// Form Validation Utilities

export interface ValidationError {
  field: string
  message: string
}

export class FormValidator {
  static validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  static validatePhone(phone: string): boolean {
    const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/
    return phoneRegex.test(phone)
  }

  static validateDOB(dob: string): { valid: boolean; age?: number } {
    try {
      const date = new Date(dob)
      if (isNaN(date.getTime())) {
        return { valid: false }
      }

      const today = new Date()
      let age = today.getFullYear() - date.getFullYear()
      const monthDiff = today.getMonth() - date.getMonth()

      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < date.getDate())) {
        age--
      }

      if (age < 18 || age > 100) {
        return { valid: false }
      }

      return { valid: true, age }
    } catch (error) {
      return { valid: false }
    }
  }

  static validatePinCode(pinCode: string): boolean {
    const pinCodeRegex = /^[0-9]{6}$/
    return pinCodeRegex.test(pinCode)
  }

  static validateRegistrationNumber(regNumber: string): boolean {
    // Format: 10 digits
    const regRegex = /^[0-9]{10}$/
    return regRegex.test(regNumber)
  }

  static validatePassword(password: string): { valid: boolean; errors: string[] } {
    const errors: string[] = []

    if (password.length < 8) {
      errors.push('Password must be at least 8 characters long')
    }

    if (!/[A-Z]/.test(password)) {
      errors.push('Password must contain at least one uppercase letter')
    }

    if (!/[a-z]/.test(password)) {
      errors.push('Password must contain at least one lowercase letter')
    }

    if (!/[0-9]/.test(password)) {
      errors.push('Password must contain at least one number')
    }

    if (!/[!@#$%^&*]/.test(password)) {
      errors.push('Password must contain at least one special character (!@#$%^&*)')
    }

    return { valid: errors.length === 0, errors }
  }

  static validateOTP(otp: string): boolean {
    const otpRegex = /^[0-9]{6}$/
    return otpRegex.test(otp)
  }

  static validateName(name: string): boolean {
    return name.trim().length >= 2 && name.trim().length <= 100
  }

  static validateAddress(address: string): boolean {
    return address.trim().length >= 5 && address.trim().length <= 500
  }

  static validateRegistrationForm(data: any): ValidationError[] {
    const errors: ValidationError[] = []

    // Full Name
    if (!data.fullName || !this.validateName(data.fullName)) {
      errors.push({ field: 'fullName', message: 'Valid full name is required' })
    }

    // Father's Name
    if (!data.fatherName || !this.validateName(data.fatherName)) {
      errors.push({ field: 'fatherName', message: 'Valid father/guardian name is required' })
    }

    // Date of Birth
    const dobValidation = this.validateDOB(data.dob)
    if (!dobValidation.valid) {
      errors.push({ field: 'dob', message: 'Must be between 18-100 years old' })
    }

    // Gender
    if (!data.gender) {
      errors.push({ field: 'gender', message: 'Gender is required' })
    }

    // Blood Group
    if (!data.bloodGroup) {
      errors.push({ field: 'bloodGroup', message: 'Blood group is required' })
    }

    // Address
    if (!data.address || !this.validateAddress(data.address)) {
      errors.push({ field: 'address', message: 'Valid address is required' })
    }

    // City
    if (!data.city || data.city.trim().length === 0) {
      errors.push({ field: 'city', message: 'City is required' })
    }

    // District
    if (!data.district || data.district.trim().length === 0) {
      errors.push({ field: 'district', message: 'District is required' })
    }

    // State
    if (!data.state || data.state.trim().length === 0) {
      errors.push({ field: 'state', message: 'State is required' })
    }

    // Pin Code
    if (!data.pinCode || !this.validatePinCode(data.pinCode)) {
      errors.push({ field: 'pinCode', message: 'Valid 6-digit pin code is required' })
    }

    // Phone
    if (!data.phone || !this.validatePhone(data.phone)) {
      errors.push({ field: 'phone', message: 'Valid phone number is required' })
    }

    // Email
    if (!data.email || !this.validateEmail(data.email)) {
      errors.push({ field: 'email', message: 'Valid email address is required' })
    }

    // Education
    if (!data.educationQualification) {
      errors.push({ field: 'educationQualification', message: 'Education qualification is required' })
    }

    // Photo
    if (!data.photo) {
      errors.push({ field: 'photo', message: 'Photo/biometric capture is required' })
    }

    return errors
  }

  static validateLoginForm(data: any): ValidationError[] {
    const errors: ValidationError[] = []

    if (!data.registrationNumber || !this.validateRegistrationNumber(data.registrationNumber)) {
      errors.push({ field: 'registrationNumber', message: 'Valid registration number is required' })
    }

    if (!data.dob || !this.validateDOB(data.dob).valid) {
      errors.push({ field: 'dob', message: 'Valid date of birth is required' })
    }

    return errors
  }

  static validatePaymentForm(data: any): ValidationError[] {
    const errors: ValidationError[] = []

    if (!data.paymentMethod) {
      errors.push({ field: 'paymentMethod', message: 'Payment method is required' })
    }

    if (data.paymentMethod === 'card') {
      if (!data.cardNumber || !/^[0-9]{16}$/.test(data.cardNumber.replace(/\s/g, ''))) {
        errors.push({ field: 'cardNumber', message: 'Valid 16-digit card number is required' })
      }

      if (!data.cardName || data.cardName.trim().length === 0) {
        errors.push({ field: 'cardName', message: 'Cardholder name is required' })
      }

      if (!data.cardExpiry || !/^(0[1-9]|1[0-2])\/[0-9]{2}$/.test(data.cardExpiry)) {
        errors.push({ field: 'cardExpiry', message: 'Valid expiry date (MM/YY) is required' })
      }

      if (!data.cardCVV || !/^[0-9]{3,4}$/.test(data.cardCVV)) {
        errors.push({ field: 'cardCVV', message: 'Valid CVV is required' })
      }
    }

    return errors
  }
}

// Sanitization Utilities
export class InputSanitizer {
  static sanitizeText(text: string): string {
    return text.trim().replace(/[<>]/g, '')
  }

  static sanitizeEmail(email: string): string {
    return email.toLowerCase().trim()
  }

  static sanitizePhone(phone: string): string {
    return phone.replace(/[^\d+\-\s()]/g, '')
  }

  static sanitizeNumber(num: string | number): number {
    return parseInt(String(num).replace(/[^\d]/g, ''), 10)
  }
}
