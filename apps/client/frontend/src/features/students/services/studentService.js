import { apiClient } from '@/services/apiClient';
export async function getStudents(page = 1, limit = 10, search, classId) {
    const response = await apiClient.get('/students', {
        params: { page, limit, search, classId }
    });
    return response.data.data;
}
export async function getStudent(id) {
    const response = await apiClient.get(`/students/${id}`);
    return response.data.data;
}
export async function createStudent(data) {
    const response = await apiClient.post('/students', data);
    return response.data.data;
}
export async function updateStudent(id, data) {
    const response = await apiClient.patch(`/students/${id}`, data);
    return response.data.data;
}
export async function deleteStudent(id) {
    await apiClient.delete(`/students/${id}`);
}
