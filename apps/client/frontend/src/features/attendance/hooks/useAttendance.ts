import { useQuery } from '@tanstack/react-query';
import { getAttendance, type Attendance, type AttendanceResponse } from '../services/attendanceService';

export function useAttendance(page = 1, limit = 10, date?: string) {
  return useQuery({
    queryKey: ['attendance', page, limit, date],
    queryFn: () => getAttendance(page, limit, date),
  });
}