import { apiClient } from '@/services/apiClient';

export interface Attendance {
  _id: string;
  studentId: {
    _id: string;
    fullName: string;
    admissionNumber: string;
  };
  classId: {
    _id: string;
    className: string;
  };
  sectionId: {
    _id: string;
    sectionName: string;
  };
  date: string;
  status: 'present' | 'absent' | 'late' | 'excused' | 'holiday';
  markedBy: {
    _id: string;
    fullName: string;
  };
  remarks?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AttendanceResponse {
  attendance: Attendance[];
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
}

export async function getAttendance(
  page: number = 1,
  limit: number = 10,
  date?: string,
  classId?: string,
  sectionId?: string,
  studentId?: string
): Promise<AttendanceResponse> {
  const response = await apiClient.get('/attendance', {
    params: { page, limit, date, classId, sectionId, studentId }
  });
  return response.data.data;
}

export async function getAttendanceRecord(id: string): Promise<Attendance> {
  const response = await apiClient.get(`/attendance/${id}`);
  return response.data.data;
}

export async function markStudentAttendance(data: {
  studentId: string;
  classId: string;
  sectionId: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'excused' | 'holiday';
  remarks?: string;
}): Promise<Attendance> {
  const response = await apiClient.post('/attendance', data);
  return response.data.data;
}

export async function updateAttendanceRecord(
  id: string,
  data: { status?: string; remarks?: string }
): Promise<Attendance> {
  const response = await apiClient.patch(`/attendance/${id}`, data);
  return response.data.data;
}