import { Response } from 'express';
import { Types } from 'mongoose';
import { Examination } from '../../database/models';
import { AuthRequest } from '../../middleware/auth.middleware';

interface ExaminationDto {
  title: string;
  subjectId: string;
  academicYearId: string;
  classId: string;
  sectionId?: string;
  scheduledDate: string;
  status?: 'active' | 'inactive';
}

interface ExaminationQuery {
  page?: string;
  limit?: string;
  search?: string;
  academicYearId?: string;
  classId?: string;
  sectionId?: string;
  subjectId?: string;
}

export async function createExamination(req: AuthRequest, res: Response): Promise<void> {
  try {
    const markedBy = req.user?.userId;
    if (!markedBy) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }

    const {
      title,
      subjectId,
      academicYearId,
      classId,
      sectionId,
      scheduledDate,
      status
    }: ExaminationDto = req.body;

    const exam = await Examination.create({
      title,
      subjectId,
      academicYearId,
      classId,
      sectionId,
      scheduledDate,
      status: status ?? 'active',
      createdBy: markedBy
    });

    const populated = await exam.populate([
      { path: 'subjectId', select: 'subjectName subjectCode' },
      { path: 'academicYearId', select: 'yearName startDate endDate' },
      { path: 'classId', select: 'className classCode' },
      { path: 'sectionId', select: 'sectionName' },
      { path: 'createdBy', select: 'fullName' },
      { path: 'updatedBy', select: 'fullName' }
    ]);

    res.status(201).json({ success: true, message: 'Examination created', data: populated });
  } catch {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

export async function getAllExaminations(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { page = '1', limit = '10', search, academicYearId, classId, sectionId, subjectId }: ExaminationQuery = req.query;

    const query: any = {};
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } }
      ];
    }

    if (academicYearId) query.academicYearId = academicYearId;
    if (classId) query.classId = classId;
    if (sectionId) query.sectionId = sectionId;
    if (subjectId) query.subjectId = subjectId;

    const examinations = await Examination.find(query)
      .populate({ path: 'subjectId', select: 'subjectName subjectCode' })
      .populate({ path: 'academicYearId', select: 'yearName startDate endDate' })
      .populate({ path: 'classId', select: 'className classCode' })
      .populate({ path: 'sectionId', select: 'sectionName' })
      .skip((parseInt(page) - 1) * parseInt(limit))
      .limit(parseInt(limit))
      .sort({ scheduledDate: -1, createdAt: -1 });

    const total = await Examination.countDocuments(query);

    res.json({
      success: true,
      data: { examinations, pagination: { page: parseInt(page), limit: parseInt(limit), total } }
    });
  } catch {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

export async function getExaminationById(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    if (!Types.ObjectId.isValid(id)) {
      res.status(400).json({ success: false, message: 'Invalid examination id' });
      return;
    }

    const exam = await Examination.findById(id)
      .populate({ path: 'subjectId', select: 'subjectName subjectCode classId teacherId' })
      .populate({ path: 'academicYearId', select: 'yearName startDate endDate' })
      .populate({ path: 'classId', select: 'className classCode' })
      .populate({ path: 'sectionId', select: 'sectionName' })
      .populate({ path: 'createdBy', select: 'fullName' })
      .populate({ path: 'updatedBy', select: 'fullName' });

    if (!exam) {
      res.status(404).json({ success: false, message: 'Examination not found' });
      return;
    }

    res.json({ success: true, data: exam });
  } catch {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

export async function updateExamination(req: AuthRequest, res: Response): Promise<void> {
  try {
    const markedBy = req.user?.userId;
    if (!markedBy) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }

    const { id } = req.params;
    if (!Types.ObjectId.isValid(id)) {
      res.status(400).json({ success: false, message: 'Invalid examination id' });
      return;
    }

    const updateData = req.body as Partial<ExaminationDto>;

    const exam = await Examination.findByIdAndUpdate(
      id,
      {
        ...updateData,
        updatedBy: markedBy
      },
      { new: true }
    )
      .populate({ path: 'subjectId', select: 'subjectName subjectCode' })
      .populate({ path: 'academicYearId', select: 'yearName startDate endDate' })
      .populate({ path: 'classId', select: 'className classCode' })
      .populate({ path: 'sectionId', select: 'sectionName' })
      .populate({ path: 'createdBy', select: 'fullName' })
      .populate({ path: 'updatedBy', select: 'fullName' });

    if (!exam) {
      res.status(404).json({ success: false, message: 'Examination not found' });
      return;
    }

    res.json({ success: true, message: 'Examination updated', data: exam });
  } catch {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

export async function deleteExamination(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const exam = await Examination.findByIdAndDelete(id);
    if (!exam) {
      res.status(404).json({ success: false, message: 'Examination not found' });
      return;
    }
    res.json({ success: true, message: 'Examination deleted' });
  } catch {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

