import { apiClient } from '@/services/apiClient';
export async function getTeachers(page = 1, limit = 10, search, subjectId) {
    const response = await apiClient.get('/teachers', {
        params: { page, limit, search, subjectId }
    });
    return response.data.data;
}
export async function getTeacher(id) {
    const response = await apiClient.get(`/teachers/${id}`);
    return response.data.data;
}
export async function createTeacher(data) {
    const response = await apiClient.post('/teachers', data);
    return response.data.data;
}
export async function updateTeacher(id, data) {
    const response = await apiClient.patch(`/teachers/${id}`, data);
    return response.data.data;
}
export async function deleteTeacher(id) {
    await apiClient.delete(`/teachers/${id}`);
}
