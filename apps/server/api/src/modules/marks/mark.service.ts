import { Mark } from '../../database/models';
import { Types } from 'mongoose';

export type MarkCreateDto = {
  examinationId: string;
  studentId: string;
  classId: string;
  sectionId?: string;
  subjectId: string;
  marksObtained: number;
  maxMarks: number;
  remarks?: string;
  status?: 'active' | 'inactive';
};

export type MarkBulkItemDto = {
  examinationId: string;
  studentId: string;
  classId: string;
  sectionId?: string;
  subjectId: string;
  marksObtained: number;
  maxMarks: number;
  remarks?: string;
  status?: 'active' | 'inactive';
};

export async function createMark(dto: MarkCreateDto, markedBy?: string) {
  const doc = await Mark.create({
    ...dto,
    status: dto.status ?? 'active'
  });

  return doc as any;

}

export async function updateMark(id: string, dto: Partial<MarkCreateDto>) {
  const doc = await Mark.findByIdAndUpdate(id, dto, { new: true });
  return doc;
}

export async function deleteMark(id: string) {
  const doc = await Mark.findByIdAndDelete(id);
  return doc;
}

export async function listMarks(params: {
  page?: number;
  limit?: number;
  search?: string;
  examinationId?: string;
  classId?: string;
  sectionId?: string;
  studentId?: string;
  subjectId?: string;
}) {
  const { page = 1, limit = 10, search, examinationId, classId, sectionId, studentId, subjectId } = params;

  const query: any = {};
  if (examinationId) query.examinationId = examinationId;
  if (classId) query.classId = classId;
  if (sectionId) query.sectionId = sectionId;
  if (studentId) query.studentId = studentId;
  if (subjectId) query.subjectId = subjectId;

  // search currently matches remarks only (optional)
  if (search) query.remarks = { $regex: search, $options: 'i' };

  const marksQuery = Mark.find(query)
    .populate({ path: 'examinationId', select: 'title scheduledDate' })
    .populate({ path: 'studentId', select: 'fullName admissionNumber classId sectionId' })
    .populate({ path: 'classId', select: 'className classCode' })
    .populate({ path: 'sectionId', select: 'sectionName' })
    .populate({ path: 'subjectId', select: 'subjectName subjectCode' })
    .skip((page - 1) * limit)
    .limit(limit)
    .sort({ createdAt: -1 });

  const [marks, total] = await Promise.all([
    marksQuery,
    Mark.countDocuments(query)
  ]);

  return { marks, pagination: { page, limit, total } };
}

export async function bulkUpsertMarks(items: MarkBulkItemDto[]) {
  // Upsert by unique key: examinationId+studentId+subjectId+classId+sectionId
  const ops = items.map((it) => {
    const filter: any = {
      examinationId: it.examinationId,
      studentId: it.studentId,
      subjectId: it.subjectId,
      classId: it.classId
    };
    if (it.sectionId) filter.sectionId = it.sectionId;
    else filter.sectionId = null;

    return Mark.findOneAndUpdate(
      filter,
      {
        $set: {
          sectionId: it.sectionId ?? null,
          marksObtained: it.marksObtained,
          maxMarks: it.maxMarks,
          remarks: it.remarks,
          status: it.status ?? 'active'
        }
      },
      { upsert: true, new: true }
    );
  });

  await Promise.all(ops);
  return { success: true };
}

