import { apiClient } from '@/services/apiClient';

export interface Parent {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  alternatePhone?: string;
  address?: string;
  occupation?: string;
  linkedStudents?: Array<{
    _id: string;
    fullName: string;
    admissionNumber: string;
  }>;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

export interface ParentsResponse {
  parents: Parent[];
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
}

export async function getParents(
  page: number = 1,
  limit: number = 10,
  search?: string
): Promise<ParentsResponse> {
  const response = await apiClient.get('/parents', {
    params: { page, limit, search }
  });
  return response.data.data;
}

export async function getParent(id: string): Promise<Parent> {
  const response = await apiClient.get(`/parents/${id}`);
  return response.data.data;
}

export async function createParent(data: Partial<Parent>): Promise<Parent> {
  const response = await apiClient.post('/parents', data);
  return response.data.data;
}

export async function updateParent(id: string, data: Partial<Parent>): Promise<Parent> {
  const response = await apiClient.patch(`/parents/${id}`, data);
  return response.data.data;
}

export async function deleteParent(id: string): Promise<void> {
  await apiClient.delete(`/parents/${id}`);
}