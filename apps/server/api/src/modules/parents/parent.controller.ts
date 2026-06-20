import { Request, Response } from 'express';
import { Parent } from '../../database/models';

interface CreateParentDto {
  fullName: string;
  email?: string;
  phone: string;
  alternatePhone?: string;
  address?: string;
  occupation?: string;
  schoolId: string;
}

interface UpdateParentDto {
  fullName?: string;
  email?: string;
  phone?: string;
  alternatePhone?: string;
  address?: string;
  occupation?: string;
  status?: 'active' | 'inactive';
}

interface ParentQuery {
  page?: string;
  limit?: string;
  search?: string;
  schoolId?: string;
}

export async function createParent(req: Request, res: Response): Promise<void> {
  try {
    const {
      fullName,
      email,
      phone,
      alternatePhone,
      address,
      occupation,
      schoolId
    }: CreateParentDto = req.body;

    const parent = await Parent.create({
      schoolId,
      fullName,
      email,
      phone,
      alternatePhone,
      address,
      occupation
    });

    res.status(201).json({ success: true, message: 'Parent created', data: parent });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

export async function getAllParents(req: Request, res: Response): Promise<void> {
  try {
    const { page = '1', limit = '10', search, schoolId }: ParentQuery = req.query;

    const query: any = {};

    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } }
      ];
    }

    if (schoolId) query.schoolId = schoolId;

    const parents = await Parent.find(query)
      .populate('linkedStudents', 'fullName admissionNumber')
      .skip((parseInt(page) - 1) * parseInt(limit))
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Parent.countDocuments(query);

    res.json({
      success: true,
      data: { parents, pagination: { page: parseInt(page), limit: parseInt(limit), total } }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

export async function getParentById(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const parent = await Parent.findById(id).populate('linkedStudents');

    if (!parent) {
      res.status(404).json({ success: false, message: 'Parent not found' });
      return;
    }

    res.json({ success: true, data: parent });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

export async function updateParent(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const updateData: UpdateParentDto = req.body;

    const parent = await Parent.findByIdAndUpdate(id, updateData, { new: true });

    if (!parent) {
      res.status(404).json({ success: false, message: 'Parent not found' });
      return;
    }

    res.json({ success: true, message: 'Parent updated', data: parent });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

export async function deleteParent(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const parent = await Parent.findByIdAndDelete(id);

    if (!parent) {
      res.status(404).json({ success: false, message: 'Parent not found' });
      return;
    }

    res.json({ success: true, message: 'Parent deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}