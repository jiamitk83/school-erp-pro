import { Response } from 'express';
import { Types } from 'mongoose';
import { listMarks, createMark, updateMark, deleteMark, bulkUpsertMarks } from './mark.service';
import { AuthRequest } from '../../middleware/auth.middleware';


interface MarkDto {
  examinationId: string;
  studentId: string;
  classId: string;
  sectionId?: string;
  subjectId: string;
  marksObtained: number;
  maxMarks: number;
  remarks?: string;
  status?: 'active' | 'inactive';
}

interface MarkQuery {
  page?: string;
  limit?: string;
  search?: string;
  examinationId?: string;
  classId?: string;
  sectionId?: string;
  studentId?: string;
  subjectId?: string;
}

export async function createMarkEntry(req: AuthRequest, res: Response): Promise<void> {
  try {
    const markedBy = req.user?.userId;
    if (!markedBy) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }

    const dto = req.body as MarkDto;
    const doc = await createMark(dto, markedBy);
    res.status(201).json({ success: true, message: 'Mark entry created', data: doc });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

export async function getAllMarks(req: AuthRequest, res: Response): Promise<void> {
  try {
    const {
      page = '1',
      limit = '10',
      search,
      examinationId,
      classId,
      sectionId,
      studentId,
      subjectId
    }: MarkQuery = req.query as any;

    const result = await listMarks({
      page: parseInt(page),
      limit: parseInt(limit),
      search,
      examinationId,
      classId,
      sectionId,
      studentId,
      subjectId
    });

    res.json({ success: true, data: result });
  } catch {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

export async function updateMarkEntry(req: AuthRequest, res: Response): Promise<void> {
  try {
    const markedBy = req.user?.userId;
    if (!markedBy) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }

    const { id } = req.params;
    if (!Types.ObjectId.isValid(id)) {
      res.status(400).json({ success: false, message: 'Invalid mark id' });
      return;
    }

    const dto = req.body as Partial<MarkDto>;
    const doc = await updateMark(id, dto);

    if (!doc) {
      res.status(404).json({ success: false, message: 'Mark entry not found' });
      return;
    }

    res.json({ success: true, message: 'Mark updated', data: doc });
  } catch {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

export async function deleteMarkEntry(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const doc = await deleteMark(id);
    if (!doc) {
      res.status(404).json({ success: false, message: 'Mark entry not found' });
      return;
    }
    res.json({ success: true, message: 'Mark deleted' });
  } catch {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

export async function bulkCreateMarks(req: AuthRequest, res: Response): Promise<void> {
  try {
    const markedBy = req.user?.userId;
    if (!markedBy) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }

    const { items } = req.body as { items: MarkDto[] };
    await bulkUpsertMarks(items as any);
    res.status(201).json({ success: true, message: 'Marks bulk entry saved' });

  } catch {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

