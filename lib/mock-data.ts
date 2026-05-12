import { User, Course, Question, UserProgress, Payment } from './types'

// Sample Questions for Assessments
export const SAMPLE_QUESTIONS: Question[] = [
  {
    id: 'q1',
    text: 'What is the most important action to take when someone is injured on the road?',
    options: ['Call emergency services', 'Move them immediately', 'Leave them alone', 'Take photos first'],
    correctAnswer: 0,
    explanation: 'Calling emergency services (ambulance/police) should be the first priority in any road accident.',
  },
  {
    id: 'q2',
    text: 'How should you position an unconscious person for first aid?',
    options: ['Recovery position on their side', 'Flat on their back', 'Sitting up', 'Standing position'],
    correctAnswer: 0,
    explanation: 'The recovery position helps maintain an open airway and allows fluids to drain from the mouth.',
  },
  {
    id: 'q3',
    text: 'What is the correct chest compression rate for CPR?',
    options: ['60-80 compressions/minute', '100-120 compressions/minute', '140-160 compressions/minute', 'As fast as possible'],
    correctAnswer: 1,
    explanation: 'Current guidelines recommend 100-120 chest compressions per minute for effective CPR.',
  },
  {
    id: 'q4',
    text: 'Which of these is NOT a sign of shock?',
    options: ['Pale, cold skin', 'Rapid pulse', 'Dilated pupils', 'Increased body temperature'],
    correctAnswer: 3,
    explanation: 'Shock victims typically have decreased body temperature, not increased. Other signs include pale, cold skin and rapid pulse.',
  },
  {
    id: 'q5',
    text: 'What should you do if someone is choking?',
    options: ['Perform Heimlich maneuver', 'Give them water', 'Leave them', 'Wait for symptoms to worsen'],
    correctAnswer: 0,
    explanation: 'The Heimlich maneuver (abdominal thrusts) is the recommended emergency response for choking.',
  },
  {
    id: 'q6',
    text: 'How long can the brain survive without oxygen?',
    options: ['3-5 minutes', '10-15 minutes', '20-30 minutes', '45-60 minutes'],
    correctAnswer: 0,
    explanation: 'Permanent brain damage can occur after 3-5 minutes without oxygen supply.',
  },
  {
    id: 'q7',
    text: 'What is the primary function of a tourniquet?',
    options: ['Stop severe bleeding in limbs', 'Reduce pain', 'Prevent infection', 'Improve circulation'],
    correctAnswer: 0,
    explanation: 'A tourniquet is applied above a wound to stop severe bleeding in arms and legs.',
  },
  {
    id: 'q8',
    text: 'Which position is safest when a vehicle is about to collide?',
    options: ['Brace yourself against dashboard', 'Try to jump out', 'Cover your head and face', 'Move to back seat'],
    correctAnswer: 2,
    explanation: 'Covering your head and face protects against impact injuries while staying in your seat.',
  },
  {
    id: 'q9',
    text: 'How should you handle a burn wound?',
    options: ['Apply ice directly', 'Cool with running water for 10-15 minutes', 'Apply oil or butter', 'Leave it uncovered'],
    correctAnswer: 1,
    explanation: 'Cool the burn with running water for 10-15 minutes to reduce tissue damage.',
  },
  {
    id: 'q10',
    text: 'What is the correct way to control severe bleeding?',
    options: ['Apply direct pressure with clean cloth', 'Pour water on it', 'Apply a tourniquet immediately', 'Leave it exposed to air'],
    correctAnswer: 0,
    explanation: 'Apply direct, sustained pressure with a clean cloth to control bleeding effectively.',
  },
]

// Training Courses
export const SAMPLE_COURSES: Course[] = [
  {
    id: 'course-001',
    name: 'Basic Road Safety & First Aid Training',
    description: 'Essential first aid and road safety certification for driving license applicants',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/BigBuckBunny.mp4',
    duration: 45,
    trainingCenter: 'AMBALA CITY',
    mode: 'online',
    assessmentQuestions: SAMPLE_QUESTIONS,
  },
  {
    id: 'course-002',
    name: 'Professional First Aid for Industries',
    description: 'Advanced first aid training for corporate and industrial settings',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/BigBuckBunny.mp4',
    duration: 60,
    trainingCenter: 'CHANDIGARH',
    mode: 'online',
    assessmentQuestions: SAMPLE_QUESTIONS,
  },
  {
    id: 'course-003',
    name: 'CPR & Resuscitation Masterclass',
    description: 'Comprehensive cardiopulmonary resuscitation techniques',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/BigBuckBunny.mp4',
    duration: 30,
    trainingCenter: 'GURGAON',
    mode: 'offline',
    assessmentQuestions: SAMPLE_QUESTIONS,
  },
  {
    id: 'course-004',
    name: 'School Safety & First Aid for Educators',
    description: 'First aid training tailored for school staff and educators',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/BigBuckBunny.mp4',
    duration: 40,
    trainingCenter: 'FARIDABAD',
    mode: 'online',
    assessmentQuestions: SAMPLE_QUESTIONS,
  },
  {
    id: 'course-005',
    name: 'Workplace Injury Management',
    description: 'Handling workplace injuries and emergency protocols',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/BigBuckBunny.mp4',
    duration: 50,
    trainingCenter: 'HISAR',
    mode: 'online',
    assessmentQuestions: SAMPLE_QUESTIONS,
  },
]

// Sample User (Demo User)
export const SAMPLE_USER: User = {
  id: 'user-2002653033',
  registrationNumber: '2002653033',
  name: 'Prathmesh Suresh Khedekar',
  email: 'prathmesh@example.com',
  phone: '+91 9876543210',
  dob: '1995-06-15',
  state: 'training',
  createdAt: '2026-05-01T10:00:00Z',
  updatedAt: '2026-05-11T12:00:00Z',
}

// Sample User Progress
export const SAMPLE_PROGRESS: UserProgress = {
  userId: 'user-2002653033',
  courseId: 'course-001',
  videosCompleted: true,
  videoWatchTime: 2700, // 45 minutes
  videoCompletedAt: '2026-05-11T10:30:00Z',
  assessmentScore: 93,
  assessmentCompletedAt: '2026-05-11T11:00:00Z',
  certificateId: 'cert-2002653033-001',
  completedAt: '2026-05-11T11:30:00Z',
  lastAccessedAt: '2026-05-11T12:29:00Z',
}

// Sample Payment
export const SAMPLE_PAYMENT: Payment = {
  id: 'pay-001',
  userId: 'user-2002653033',
  courseId: 'course-001',
  amount: 300,
  currency: 'INR',
  method: 'upi',
  status: 'completed',
  transactionId: '1100026328561',
  reference: 'TXN20260511001',
  createdAt: '2026-05-11T09:00:00Z',
  completedAt: '2026-05-11T09:05:00Z',
}

// Training Centers
export const TRAINING_CENTERS = [
  { id: 'center-001', name: 'AMBALA CITY', district: 'Ambala' },
  { id: 'center-002', name: 'CHANDIGARH', district: 'Chandigarh' },
  { id: 'center-003', name: 'GURGAON', district: 'Gurgaon' },
  { id: 'center-004', name: 'FARIDABAD', district: 'Faridabad' },
  { id: 'center-005', name: 'HISAR', district: 'Hisar' },
  { id: 'center-006', name: 'ROHTAK', district: 'Rohtak' },
  { id: 'center-007', name: 'PANIPAT', district: 'Panipat' },
  { id: 'center-008', name: 'KARNAL', district: 'Karnal' },
]

// States
export const STATES = ['Haryana', 'Punjab', 'Himachal Pradesh', 'Uttar Pradesh', 'Delhi']

// Blood Groups
export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

// Gender Options
export const GENDER_OPTIONS = ['Male', 'Female', 'Other']

// Education Qualifications
export const QUALIFICATIONS = ['10th', '12th', 'Diploma', 'Bachelor', 'Master', 'Professional']

// Mock OTP
export const MOCK_OTP = '123456'

// Mock Credentials for Admin and Department
export const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'admin123',
  name: 'System Administrator',
}

export const DEPARTMENT_CREDENTIALS = {
  username: 'dept-haryana',
  password: 'dept123',
  name: 'Haryana Department Head',
}

// Helper function to get course by ID
export function getCourseById(courseId: string): Course | undefined {
  return SAMPLE_COURSES.find(course => course.id === courseId)
}

// Helper function to get all questions with random order
export function getRandomizedQuestions(courseId: string): Question[] {
  const course = getCourseById(courseId)
  if (!course) return []

  return [...course.assessmentQuestions].sort(() => Math.random() - 0.5)
}

// Helper function to randomize question options
export function randomizeQuestionOptions(questions: Question[]): Question[] {
  return questions.map(q => {
    const optionsWithIndices = q.options.map((opt, idx) => ({ opt, originalIdx: idx }))
    const shuffled = [...optionsWithIndices].sort(() => Math.random() - 0.5)

    // Find new index of correct answer
    const correctOptionText = q.options[q.correctAnswer]
    const newCorrectIndex = shuffled.findIndex(item => item.opt === correctOptionText)

    return {
      ...q,
      options: shuffled.map(item => item.opt),
      correctAnswer: newCorrectIndex,
    }
  })
}
