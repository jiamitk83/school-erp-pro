import { apiClient } from '@/services/apiClient';

export interface Teacher {
  _id: string;
  fullName: string;
  employeeId: string;
  email: string;
  phone?: string;
  gender?: 'male' | 'female' | 'other';
  dateOfBirth?: string;
  qualification?: string;
  experience?: number;
  address?: string;
  subjectIds: Array<{ _id: string; subjectName: string }>;
  classIds: Array<{ _id: string; className: string }>;
  joiningDate?: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

export interface TeachersResponse {
  teachers: Teacher[];
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
}

export async function getTeachers(
  page: number = 1,
  limit: number = 10,
  search?: string,
  subjectId?: string
): Promise<TeachersResponse> {
  const response = await apiClient.get('/teachers', {
    params: { page, limit, search, subjectId }
  });
  return response.data.data;
}

export async function getTeacher(id: string): Promise<Teacher> {
  const response = await apiClient.get(`/teachers/${id}`);
  return response.data.data;
}

export async function createTeacher(data: Partial<Teacher>): Promise<Teacher> {
  const response = await apiClient.post('/teachers', data);
  return response.data.data;
}

export async function updateTeacher(id: string, data: Partial<Teacher>): Promise<Teacher> {
  const response = await apiClient.patch(`/teachers/${id}`, data);
  return response.data.data;
}

export async function deleteTeacher(id: string): Promise<void> {
  await apiClient.delete(`/teachers/${id}`);
}