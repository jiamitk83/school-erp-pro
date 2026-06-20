import { z } from 'zod';

export const studentSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  admissionNumber: z.string().min(1, 'Admission number is required'),
  classId: z.string().min(1, 'Class is required'),
  sectionId: z.string().min(1, 'Section is required'),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  gender: z.enum(['male', 'female', 'other']),
  parentName: z.string().min(1, 'Parent name is required'),
  parentContact: z.string().min(1, 'Parent contact is required'),
  address: z.string().optional(),
  status: z.enum(['active', 'inactive']).default('active'),
});

export type StudentInput = z.infer<typeof studentSchema>;