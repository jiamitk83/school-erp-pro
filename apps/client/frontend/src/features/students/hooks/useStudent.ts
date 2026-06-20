import { useQuery } from '@tanstack/react-query';
import { getStudents, getStudent, type Student, type StudentsResponse } from '../services/studentService';

export function useStudents(page = 1, limit = 10, search?: string) {
  return useQuery({
    queryKey: ['students', page, limit, search],
    queryFn: () => getStudents(page, limit, search),
  });
}

export function useStudent(id: string) {
  return useQuery({
    queryKey: ['student', id],
    queryFn: () => getStudent(id),
    enabled: !!id,
  });
}