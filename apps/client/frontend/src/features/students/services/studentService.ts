import { apiClient } from '@/services/apiClient';

export interface Student {
  _id: string;
  fullName: string;
  admissionNumber: string;
  classId: {
    _id: string;
    className: string;
  };
  sectionId: {
    _id: string;
    sectionName: string;
  };
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  parentName: string;
  parentContact: string;
  address?: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

export interface StudentsResponse {
  students: Student[];
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
}

export async function getStudents(
  page: number = 1,
  limit: number = 10,
  search?: string,
  classId?: string
): Promise<StudentsResponse> {
  const response = await apiClient.get('/students', {
    params: { page, limit, search, classId }
  });
  return response.data.data;
}

export async function getStudent(id: string): Promise<Student> {
  const response = await apiClient.get(`/students/${id}`);
  return response.data.data;
}

export async function createStudent(data: Partial<Student>): Promise<Student> {
  const response = await apiClient.post('/students', data);
  return response.data.data;
}

export async function updateStudent(id: string, data: Partial<Student>): Promise<Student> {
  const response = await apiClient.patch(`/students/${id}`, data);
  return response.data.data;
}

export async function deleteStudent(id: string): Promise<void> {
  await apiClient.delete(`/students/${id}`);
}