import { Examination } from '../../database/models';

export function examinationService() {
  return {};
}

export async function existsExaminationForClassExamDate(params: {
  classId: string;
  subjectId: string;
  academicYearId: string;
  scheduledDate: Date;
  sectionId?: string;
}): Promise<boolean> {
  const { classId, subjectId, academicYearId, scheduledDate, sectionId } = params;
  const query: any = { classId, subjectId, academicYearId, scheduledDate };
  if (sectionId) query.sectionId = sectionId;
  const doc = await Examination.findOne(query).select('_id');
  return !!doc;
}

