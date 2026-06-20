import { useQuery } from '@tanstack/react-query';
import { getTeachers, getTeacher, type Teacher, type TeachersResponse } from '../services/teacherService';

export function useTeachers(page = 1, limit = 10, search?: string) {
  return useQuery({
    queryKey: ['teachers', page, limit, search],
    queryFn: () => getTeachers(page, limit, search),
  });
}

export function useTeacher(id: string) {
  return useQuery({
    queryKey: ['teacher', id],
    queryFn: () => getTeacher(id),
    enabled: !!id,
  });
}