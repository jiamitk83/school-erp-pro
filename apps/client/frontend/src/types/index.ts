export interface User {
  _id: string;
  email: string;
  fullName: string;
  role: 'super_admin' | 'admin' | 'teacher' | 'student' | 'parent';
  status: 'active' | 'inactive' | 'suspended';
}

export interface Student {
  _id: string;
  studentId: string;
  userId: string;
  firstName: string;
  lastName: string;
  classId: string;
  sectionId: string;
}

export interface Teacher {
  _id: string;
  teacherId: string;
  userId: string;
  firstName: string;
  lastName: string;
}

export interface Parent {
  _id: string;
  parentId: string;
  userId: string;
  firstName: string;
  lastName: string;
}

export interface Attendance {
  _id: string;
  studentId: string;
  date: string;
  status: 'present' | 'absent' | 'late';
}

export interface Examination {
  _id: string;
  examName: string;
  examType: string;
  startDate: string;
  endDate: string;
}

export interface Mark {
  _id: string;
  examId: string;
  studentId: string;
  subjectId: string;
  marksObtained: number;
}

export interface Fee {
  _id: string;
  feeName: string;
  feeType: string;
  amount: number;
}

export interface FeePayment {
  _id: string;
  studentId: string;
  feeId: string;
  amountPaid: number;
  paymentDate: string;
}