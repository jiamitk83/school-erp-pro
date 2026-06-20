import { NextFunction, Request, Response } from 'express';
import { Types } from 'mongoose';

function isObjectId(value: any): boolean {
  return typeof value === 'string' && Types.ObjectId.isValid(value);
}

export function validateMarkCreate(req: Request, res: Response, next: NextFunction) {
  const { examinationId, studentId, classId, sectionId, subjectId, marksObtained, maxMarks, remarks, status } = req.body || {};

  if (!isObjectId(examinationId) || !isObjectId(studentId) || !isObjectId(classId) || !isObjectId(subjectId)) {
    res.status(400).json({ success: false, message: 'examinationId, studentId, classId and subjectId are required' });
    return;
  }

  if (sectionId !== undefined && !isObjectId(sectionId)) {
    res.status(400).json({ success: false, message: 'sectionId must be a valid ObjectId' });
    return;
  }

  if (marksObtained === undefined || typeof marksObtained !== 'number' || Number.isNaN(marksObtained)) {
    res.status(400).json({ success: false, message: 'marksObtained is required and must be a number' });
    return;
  }

  if (maxMarks === undefined || typeof maxMarks !== 'number' || Number.isNaN(maxMarks) || maxMarks < 0) {
    res.status(400).json({ success: false, message: 'maxMarks is required and must be a number (>= 0)' });
    return;
  }

  if (marksObtained < 0) {
    res.status(400).json({ success: false, message: 'marksObtained must be >= 0' });
    return;
  }

  if (marksObtained > maxMarks) {
    res.status(400).json({ success: false, message: 'marksObtained cannot be greater than maxMarks' });
    return;
  }

  if (remarks !== undefined && (typeof remarks !== 'string' || remarks.trim().length > 500)) {
    res.status(400).json({ success: false, message: 'remarks must be a string with max length 500' });
    return;
  }

  if (status !== undefined && status !== 'active' && status !== 'inactive') {
    res.status(400).json({ success: false, message: 'status must be active or inactive' });
    return;
  }

  next();
}

export function validateMarkUpdate(req: Request, res: Response, next: NextFunction) {
  const body = req.body || {};
  const allowed = ['marksObtained', 'maxMarks', 'remarks', 'status'];

  for (const key of Object.keys(body)) {
    if (!allowed.includes(key)) {
      res.status(400).json({ success: false, message: `Invalid field: ${key}` });
      return;
    }
  }

  if (body.marksObtained !== undefined) {
    if (typeof body.marksObtained !== 'number' || Number.isNaN(body.marksObtained) || body.marksObtained < 0) {
      res.status(400).json({ success: false, message: 'marksObtained must be >= 0' });
      return;
    }
  }

  if (body.maxMarks !== undefined) {
    if (typeof body.maxMarks !== 'number' || Number.isNaN(body.maxMarks) || body.maxMarks < 0) {
      res.status(400).json({ success: false, message: 'maxMarks must be a number (>= 0)' });
      return;
    }
  }

  if (body.remarks !== undefined) {
    if (typeof body.remarks !== 'string' || body.remarks.trim().length > 500) {
      res.status(400).json({ success: false, message: 'remarks must be a string with max length 500' });
      return;
    }
  }

  if (body.status !== undefined && body.status !== 'active' && body.status !== 'inactive') {
    res.status(400).json({ success: false, message: 'status must be active or inactive' });
    return;
  }

  next();
}

export function validateBulkMarks(req: Request, res: Response, next: NextFunction) {
  const { items } = req.body || {};

  if (!Array.isArray(items) || items.length === 0) {
    res.status(400).json({ success: false, message: 'items must be a non-empty array' });
    return;
  }

  // Further validation per item happens in service/controller (optional)
  next();
}


