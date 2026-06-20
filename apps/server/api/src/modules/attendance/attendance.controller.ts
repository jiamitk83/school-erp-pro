import { Response } from 'express';
import { Attendance } from '../../database/models';
import { AuthRequest } from '../../middleware/auth.middleware';

interface MarkAttendanceDto {
  studentId: string;
  classId: string;
  sectionId: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'excused' | 'holiday';
  remarks?: string;
}

interface AttendanceQuery {
  page?: string;
  limit?: string;
  date?: string;
  classId?: string;
  sectionId?: string;
  studentId?: string;
}

export async function markAttendance(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { studentId, classId, sectionId, date, status, remarks }: MarkAttendanceDto = req.body;
    const markedBy = req.user?.userId;

    if (!markedBy) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }

    const existing = await Attendance.findOne({ studentId, date: new Date(date) });
    if (existing) {
      const updated = await Attendance.findByIdAndUpdate(
        existing._id,
        { status, remarks },
        { new: true }
      );
      res.json({ success: true, message: 'Attendance updated', data: updated });
      return;
    }

    const attendance = await Attendance.create({
      studentId,
      classId,
      sectionId,
      date,
      status,
      markedBy,
      remarks
    });

    res.status(201).json({ success: true, message: 'Attendance marked', data: attendance });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

export async function getAllAttendance(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { page = '1', limit = '10', date, classId, sectionId, studentId }: AttendanceQuery = req.query;

    const query: any = {};
    if (date) query.date = date;
    if (classId) query.classId = classId;
    if (sectionId) query.sectionId = sectionId;
    if (studentId) query.studentId = studentId;

    const attendance = await Attendance.find(query)
      .populate('studentId', 'fullName admissionNumber')
      .populate('classId', 'className')
      .populate('sectionId', 'sectionName')
      .populate('markedBy', 'fullName')
      .skip((parseInt(page) - 1) * parseInt(limit))
      .limit(parseInt(limit))
      .sort({ date: -1 });

    const total = await Attendance.countDocuments(query);

    res.json({
      success: true,
      data: { attendance, pagination: { page: parseInt(page), limit: parseInt(limit), total } }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

export async function getAttendanceById(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const attendance = await Attendance.findById(id)
      .populate('studentId', 'fullName admissionNumber')
      .populate('classId', 'className')
      .populate('sectionId', 'sectionName');

    if (!attendance) {
      res.status(404).json({ success: false, message: 'Attendance record not found' });
      return;
    }

    res.json({ success: true, data: attendance });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

export async function updateAttendance(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const { status, remarks } = req.body;

    const attendance = await Attendance.findByIdAndUpdate(
      id,
      { status, remarks },
      { new: true }
    );

    if (!attendance) {
      res.status(404).json({ success: false, message: 'Attendance record not found' });
      return;
    }

    res.json({ success: true, message: 'Attendance updated', data: attendance });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}