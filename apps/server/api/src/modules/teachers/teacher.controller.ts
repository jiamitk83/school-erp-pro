import { Request, Response } from 'express';
import { Teacher } from '../../database/models';

interface CreateTeacherDto {
  fullName: string;
  employeeId: string;
  email: string;
  mobileNumber: string;
  qualification: string;
  experience?: number;
  subjectIds?: string[];
  classIds?: string[];
  joiningDate: string;
  address?: string;
  status?: 'active' | 'inactive';
}

interface UpdateTeacherDto {
  fullName?: string;
  employeeId?: string;
  email?: string;
  mobileNumber?: string;
  qualification?: string;
  experience?: number;
  subjectIds?: string[];
  classIds?: string[];
  joiningDate?: string;
  address?: string;
  status?: 'active' | 'inactive';
}

interface TeacherQuery {
  page?: string;
  limit?: string;
  search?: string;
  subjectId?: string;
}

export async function createTeacher(req: Request, res: Response): Promise<void> {
  try {
    const {
      fullName,
      employeeId,
      email,
      mobileNumber,
      qualification,
      experience,
      subjectIds,
      classIds,
      joiningDate,
      address,
      status
    }: CreateTeacherDto = req.body;

    const existing = await Teacher.findOne({ $or: [{ employeeId }, { email }] });
    if (existing) {
      res.status(409).json({ success: false, message: 'Employee ID or Email already exists' });
      return;
    }

    const teacher = await Teacher.create({
      fullName,
      employeeId,
      email,
      mobileNumber,
      qualification,
      experience,
      subjectIds,
      classIds,
      joiningDate,
      address,
      status
    });

    const populatedTeacher = await teacher.populate(['subjectIds', 'classIds']);

    res.status(201).json({ success: true, message: 'Teacher created', data: populatedTeacher });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

export async function getAllTeachers(req: Request, res: Response): Promise<void> {
  try {
    const { page = '1', limit = '10', search, subjectId }: TeacherQuery = req.query;

    const query: any = {};

    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { employeeId: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    if (subjectId) {
      query.subjectIds = subjectId;
    }

    const teachers = await Teacher.find(query)
      .populate('subjectIds', 'subjectName')
      .populate('classIds', 'className')
      .skip((parseInt(page) - 1) * parseInt(limit))
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Teacher.countDocuments(query);

    res.json({
      success: true,
      data: { teachers, pagination: { page: parseInt(page), limit: parseInt(limit), total } }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

export async function getTeacherById(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const teacher = await Teacher.findById(id)
      .populate('subjectIds', 'subjectName')
      .populate('classIds', 'className');

    if (!teacher) {
      res.status(404).json({ success: false, message: 'Teacher not found' });
      return;
    }

    res.json({ success: true, data: teacher });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

export async function updateTeacher(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const updateData: UpdateTeacherDto = req.body;

    if (updateData.employeeId || updateData.email) {
      const existing = await Teacher.findOne({
        $or: [
          updateData.employeeId ? { employeeId: updateData.employeeId } : { _id: '' },
          updateData.email ? { email: updateData.email } : { _id: '' }
        ],
        _id: { $ne: id }
      });
      if (existing) {
        res.status(409).json({ success: false, message: 'Employee ID or Email already exists' });
        return;
      }
    }

    const teacher = await Teacher.findByIdAndUpdate(id, updateData, { new: true })
      .populate('subjectIds', 'subjectName')
      .populate('classIds', 'className');

    if (!teacher) {
      res.status(404).json({ success: false, message: 'Teacher not found' });
      return;
    }

    res.json({ success: true, message: 'Teacher updated', data: teacher });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

export async function deleteTeacher(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const teacher = await Teacher.findByIdAndDelete(id);

    if (!teacher) {
      res.status(404).json({ success: false, message: 'Teacher not found' });
      return;
    }

    res.json({ success: true, message: 'Teacher deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}