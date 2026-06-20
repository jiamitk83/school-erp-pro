import { Request, Response } from 'express';
import { Student } from '../../database/models';

interface CreateStudentDto {
  fullName: string;
  admissionNumber: string;
  classId: string;
  sectionId: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  parentName: string;
  parentContact: string;
  address?: string;
  status?: 'active' | 'inactive';
}

interface UpdateStudentDto {
  fullName?: string;
  admissionNumber?: string;
  classId?: string;
  sectionId?: string;
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other';
  parentName?: string;
  parentContact?: string;
  address?: string;
  status?: 'active' | 'inactive';
}

interface StudentQuery {
  page?: string;
  limit?: string;
  search?: string;
  classId?: string;
  sectionId?: string;
}

export async function createStudent(req: Request, res: Response): Promise<void> {
  try {
    const {
      fullName,
      admissionNumber,
      classId,
      sectionId,
      dateOfBirth,
      gender,
      parentName,
      parentContact,
      address,
      status
    }: CreateStudentDto = req.body;

    const existingStudent = await Student.findOne({ admissionNumber });
    if (existingStudent) {
      res.status(409).json({ success: false, message: 'Admission number already exists' });
      return;
    }

    const student = await Student.create({
      fullName,
      admissionNumber,
      classId,
      sectionId,
      dateOfBirth,
      gender,
      parentName,
      parentContact,
      address,
      status
    });

    res.status(201).json({ success: true, message: 'Student created', data: student });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

export async function getAllStudents(req: Request, res: Response): Promise<void> {
  try {
    const { page = '1', limit = '10', search, classId, sectionId }: StudentQuery = req.query;

    const query: any = {};

    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { admissionNumber: { $regex: search, $options: 'i' } }
      ];
    }

    if (classId) query.classId = classId;
    if (sectionId) query.sectionId = sectionId;

    const students = await Student.find(query)
      .populate('classId', 'className')
      .populate('sectionId', 'sectionName')
      .skip((parseInt(page) - 1) * parseInt(limit))
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Student.countDocuments(query);

    res.json({
      success: true,
      data: { students, pagination: { page: parseInt(page), limit: parseInt(limit), total } }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

export async function getStudentById(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const student = await Student.findById(id).populate('classId sectionId');

    if (!student) {
      res.status(404).json({ success: false, message: 'Student not found' });
      return;
    }

    res.json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

export async function updateStudent(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const updateData: UpdateStudentDto = req.body;

    if (updateData.admissionNumber) {
      const existing = await Student.findOne({ admissionNumber: updateData.admissionNumber, _id: { $ne: id } });
      if (existing) {
        res.status(409).json({ success: false, message: 'Admission number already exists' });
        return;
      }
    }

    const student = await Student.findByIdAndUpdate(id, updateData, { new: true }).populate('classId sectionId');

    if (!student) {
      res.status(404).json({ success: false, message: 'Student not found' });
      return;
    }

    res.json({ success: true, message: 'Student updated', data: student });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

export async function deleteStudent(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const student = await Student.findByIdAndDelete(id);

    if (!student) {
      res.status(404).json({ success: false, message: 'Student not found' });
      return;
    }

    res.json({ success: true, message: 'Student deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}