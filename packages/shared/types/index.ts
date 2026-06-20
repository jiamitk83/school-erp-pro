export interface User {
  _id: string;
  fullName: string;
  email: string;
  role: 'admin' | 'teacher' | 'student' | 'parent' | 'super_admin';
  status: 'active' | 'inactive' | 'suspended';
}

export interface Student {
  _id: string;
  fullName: string;
  admissionNumber: string;
  classId: string;
  sectionId: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  parentName: string;
  parentContact: string;
  address?: string;
  status: 'active' | 'inactive';
}

export interface Teacher {
  _id: string;
  fullName: string;
  employeeId: string;
  email: string;
  mobileNumber: string;
  qualification: string;
  experience: number;
  subjectIds: string[];
  classIds: string[];
  joiningDate: string;
  status: 'active' | 'inactive';
}

export interface Attendance {
  _id: string;
  studentId: string;
  classId: string;
  sectionId: string;
  date: Date;
  status: 'present' | 'absent' | 'late' | 'excused' | 'holiday';
  markedBy: string;
  remarks?: string;
}