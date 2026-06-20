import { NextFunction, Request, Response } from 'express';
import { Types } from 'mongoose';

function isObjectId(value: any): boolean {
  return typeof value === 'string' && Types.ObjectId.isValid(value);
}

export function validateExaminationCreate(req: Request, res: Response, next: NextFunction) {
  const { title, subjectId, academicYearId, classId, sectionId, scheduledDate, status } = req.body || {};

  if (!title || typeof title !== 'string' || title.trim().length < 2) {
    res.status(400).json({ success: false, message: 'title is required' });
    return;
  }

  if (!isObjectId(subjectId) || !isObjectId(academicYearId) || !isObjectId(classId)) {
    res.status(400).json({ success: false, message: 'subjectId, academicYearId and classId are required' });
    return;
  }

  if (sectionId !== undefined && !isObjectId(sectionId)) {
    res.status(400).json({ success: false, message: 'sectionId must be a valid ObjectId' });
    return;
  }

  if (!scheduledDate || isNaN(new Date(scheduledDate).getTime())) {
    res.status(400).json({ success: false, message: 'scheduledDate is required and must be a valid date' });
    return;
  }

  if (status !== undefined && status !== 'active' && status !== 'inactive') {
    res.status(400).json({ success: false, message: 'status must be active or inactive' });
    return;
  }

  next();
}

export function validateExaminationUpdate(req: Request, res: Response, next: NextFunction) {
  const body = req.body || {};
  const allowed = ['title', 'subjectId', 'academicYearId', 'classId', 'sectionId', 'scheduledDate', 'status'];
  for (const key of Object.keys(body)) {
    if (!allowed.includes(key)) {
      res.status(400).json({ success: false, message: `Invalid field: ${key}` });
      return;
    }
  }

  if (body.subjectId !== undefined && !isObjectId(body.subjectId)) {
    res.status(400).json({ success: false, message: 'subjectId must be a valid ObjectId' });
    return;
  }
  if (body.academicYearId !== undefined && !isObjectId(body.academicYearId)) {
    res.status(400).json({ success: false, message: 'academicYearId must be a valid ObjectId' });
    return;
  }
  if (body.classId !== undefined && !isObjectId(body.classId)) {
    res.status(400).json({ success: false, message: 'classId must be a valid ObjectId' });
    return;
  }
  if (body.sectionId !== undefined && !isObjectId(body.sectionId)) {
    res.status(400).json({ success: false, message: 'sectionId must be a valid ObjectId' });
    return;
  }

  if (body.scheduledDate !== undefined && isNaN(new Date(body.scheduledDate).getTime())) {
    res.status(400).json({ success: false, message: 'scheduledDate must be a valid date' });
    return;
  }

  if (body.status !== undefined && body.status !== 'active' && body.status !== 'inactive') {
    res.status(400).json({ success: false, message: 'status must be active or inactive' });
    return;
  }

  next();
}

