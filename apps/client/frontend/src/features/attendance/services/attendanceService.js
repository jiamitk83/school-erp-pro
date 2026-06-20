import { apiClient } from '@/services/apiClient';
export async function getAttendance(page = 1, limit = 10, date, classId, sectionId, studentId) {
    const response = await apiClient.get('/attendance', {
        params: { page, limit, date, classId, sectionId, studentId }
    });
    return response.data.data;
}
export async function getAttendanceRecord(id) {
    const response = await apiClient.get(`/attendance/${id}`);
    return response.data.data;
}
export async function markStudentAttendance(data) {
    const response = await apiClient.post('/attendance', data);
    return response.data.data;
}
export async function updateAttendanceRecord(id, data) {
    const response = await apiClient.patch(`/attendance/${id}`, data);
    return response.data.data;
}
